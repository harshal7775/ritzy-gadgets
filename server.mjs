import http from "node:http";
import {createReadStream, existsSync, mkdirSync, statSync, realpathSync} from "node:fs";
import {dirname, extname, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";
import {randomUUID} from "node:crypto";
import {DatabaseSync} from "node:sqlite";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4187);
const data = resolve(process.env.RITZY_DATA_DIR || resolve(root,".local"));
const types = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"application/javascript; charset=utf-8", ".json":"application/json",
  ".webp":"image/webp", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".svg":"image/svg+xml", ".avif":"image/avif", ".woff2":"font/woff2"
};
let db;
function database() {
  if (!db) {
    mkdirSync(data,{recursive:true});
    db=new DatabaseSync(resolve(data,"enquiries.sqlite"));
    db.exec("CREATE TABLE IF NOT EXISTS enquiries (token TEXT PRIMARY KEY, reference TEXT NOT NULL UNIQUE, type TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
  }
  return db;
}
function reply(res,status,body) {
  res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});
  res.end(JSON.stringify(body));
}
async function save(req,res) {
  if(!req.headers["content-type"]?.startsWith("application/json")) return reply(res,415,{error:"Use JSON."});
  const bytes=[];
  let size=0;
  for await (const chunk of req) {
    size+=chunk.length;
    if (size>48_000) return reply(res,413,{error:"Please shorten the request."});
    bytes.push(chunk);
  }
  let fields;
  try {fields=JSON.parse(Buffer.concat(bytes).toString("utf8"));} catch {return reply(res,400,{error:"Invalid request."});}
  if (!fields || typeof fields!=="object") return reply(res,400,{error:"Missing request."});
  const {token,type}=fields;
  const name=typeof fields.name==="string"?fields.name.trim():"";
  const email=typeof fields.email==="string"?fields.email.trim():"";
  const message=typeof fields.message==="string"?fields.message.trim():"";
  if (typeof token!=="string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(token) ||
      !["order","personalize","prebook"].includes(type) || !name || name.length>160 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || !message || message.length>24000) {
    return reply(res,422,{error:"Check your name, email and request details."});
  }
  const store=database();
  const old=store.prepare("SELECT * FROM enquiries WHERE token=?").get(token);
  if(old) {
    if(old.type!==type||old.email!==email||old.name!==name||old.message!==message) return reply(res,409,{error:"Start a new request for changed details."});
    return reply(res,200,{reference:old.reference});
  }
  const reference="RG-"+randomUUID().slice(0,13).replace("-","").toUpperCase();
  store.prepare("INSERT INTO enquiries (token,reference,type,name,email,message) VALUES (?,?,?,?,?,?)").run(token,reference,type,name,email,message);
  reply(res,201,{reference});
}
export async function handleRequest(req,res){
  res.setHeader("X-Content-Type-Options","nosniff");
  try {
    const host=req.headers.host||"";
    if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host))return reply(res,403,{error:"Use the local store address."});
    const url=new URL(req.url,"http://"+host);
    if(url.pathname==="/api/status" && req.method==="GET"){
      const number=(process.env.RITZY_WHATSAPP_NUMBER||"").replace(/^\+/,"");
      return reply(res,200,{requests:true,whatsappNumber:/^\d{8,15}$/.test(number)?number:""});
    }
    if(url.pathname==="/api/requests" && req.method==="POST"){
      if(req.headers.origin && req.headers.origin!==url.origin)return reply(res,403,{error:"Open the form on this store."});
      return await save(req,res);
    }
    if(req.method!=="GET" && req.method!=="HEAD")return reply(res,405,{error:"Method unavailable."});
    const path=url.pathname==="/orza-ring"?"/orza-ring.html":decodeURIComponent(url.pathname);
    if(!/^\/(?:[\w-]+\.(?:html|css|js|json)|assets\/[\w ./()-]+)?$/.test(path) || path.includes(".."))return reply(res,404,{error:"Page unavailable."});
    const file=resolve(root,"."+ (path==="/"?"/index.html":path));
    if(!types[extname(file)]||!existsSync(file)||!realpathSync(file).startsWith(root+sep)||!statSync(file).isFile())return reply(res,404,{error:"Page unavailable."});
    res.writeHead(200,{"Content-Type":types[extname(file)],"Content-Length":statSync(file).size});
    if(req.method==="HEAD")res.end();else createReadStream(file).on("error",()=>res.destroy()).pipe(res);
  } catch {if(!res.headersSent)reply(res,500,{error:"The request could not be completed. Your draft can still be shared."});else res.destroy();}
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const server=http.createServer(handleRequest);
  server.listen(port,"127.0.0.1",()=>console.log("Ritzy Gadgets: http://127.0.0.1:"+server.address().port));
}
