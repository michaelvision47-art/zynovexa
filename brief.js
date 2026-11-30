const form = document.querySelector("#brief");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const details = fields.get("details").trim();
  if (!details) {
    const input = form.elements.details;
    input.setCustomValidity("Enter a short description of your project.");
    input.reportValidity();
    return;
  }

  const brief = [
    "Zynovexa Technologies | Project brief",
    "",
    "Name: " + fields.get("name").trim(),
    "Work email: " + fields.get("email").trim(),
    "Service: " + fields.get("service"),
    "",
    "Project details",
    details
  ].join("\n");
  const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "zynovexa-project-brief.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector("#brief-status").textContent = "Your brief is ready in your downloads.";
});

form.elements.details.addEventListener("input", () => {
  form.elements.details.setCustomValidity("");
});

