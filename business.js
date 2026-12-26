const form = document.getElementById("rfq-form");
const review = document.getElementById("rfq-review");
const labels = {
  company:"Company", contact:"Contact", email:"Email", phone:"Phone",
  gstin:"GSTIN", quantity:"Quantity", items:"Products or bundles",
  customization:"Customization", cities:"Delivery cities", pincode:"Primary pincode",
  deadline:"Requested deadline", budget:"Budget (INR)", request:"Request type"
};
form.addEventListener("submit",event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const lines = Object.entries(labels).map(([key,label]) => label+": "+(String(values.get(key)||"").trim() || "To be discussed"));
  const message = ["Business & Bulk quote request",...lines,
    "Consent: Contact permitted for this request.",
    "Pricing, availability and delivery require confirmation."].join("\n");
  document.getElementById("rfq-draft").textContent = message;
  document.getElementById("rfq-email").href = "mailto:connect@ritzygadgets.com?subject="+encodeURIComponent("Business & Bulk quote request")+"&body="+encodeURIComponent(message);
  document.getElementById("rfq-feedback").textContent = "";
  form.hidden = true;
  review.hidden = false;
  document.getElementById("rfq-review-title").focus();
});
document.getElementById("rfq-edit").addEventListener("click",() => {
  review.hidden = true;
  form.hidden = false;
  form.elements.company.focus();
});
document.getElementById("rfq-copy").addEventListener("click",async() => {
  const status = document.getElementById("rfq-feedback");
  try {
    await navigator.clipboard.writeText(document.getElementById("rfq-draft").textContent);
    status.textContent = "Request copied. Share it with Ritzy to request a quote.";
  } catch {
    status.textContent = "Select and copy the request above, or open an email draft.";
  }
});

