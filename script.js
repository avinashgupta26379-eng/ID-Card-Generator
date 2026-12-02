// Form fields -> Preview elements
const fields = [
  ["org", "pOrg"],
  ["name", "pName"],
  ["role", "pRole"],
  ["idno", "pId"],
  ["blood", "pBlood"],
  ["phone", "pPhone"],
  ["address", "pAddress"],
];

function formatDate(value) {
  if (!value) return "-";
  const [y, m, d] = value.split("-");
  return d + "-" + m + "-" + y; // dd-mm-yyyy
}

function updatePreview() {
  fields.forEach(([inputId, outId]) => {
    const value = document.getElementById(inputId).value.trim();
    document.getElementById(outId).textContent = value || "-";
  });

  document.getElementById("pDob").textContent =
    formatDate(document.getElementById("dob").value);
  document.getElementById("pValid").textContent =
    formatDate(document.getElementById("valid").value);

  document.documentElement.style.setProperty(
    "--theme",
    document.getElementById("color").value
  );
}

// Har input change par preview update
document.querySelectorAll("input, select, textarea").forEach((el) => {
  el.addEventListener("input", updatePreview);
});

// Photo upload
document.getElementById("photo").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const img = document.getElementById("pPhoto");
    img.style.backgroundImage = "url(" + reader.result + ")";
    img.hidden = false;
    document.getElementById("pPlaceholder").hidden = true;
  };
  reader.readAsDataURL(file);
});

// Download as PNG
document.getElementById("download").addEventListener("click", () => {
  if (typeof html2canvas === "undefined") {
    alert("html2canvas load nahi hua. Internet check karo ya adblock band karke page refresh karo.");
    return;
  }
  const card = document.getElementById("card");
  html2canvas(card, { scale: 3, backgroundColor: null }).then((canvas) => {
    const link = document.createElement("a");
    const name = document.getElementById("name").value.trim() || "id-card";
    link.download = name.replace(/\s+/g, "-").toLowerCase() + "-id-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

// Print
document.getElementById("print").addEventListener("click", () => window.print());

// Pehli baar load hone par preview bharo
updatePreview();