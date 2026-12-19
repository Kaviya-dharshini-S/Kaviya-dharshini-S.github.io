const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
const certificateModal = document.getElementById("certificateModal");
const certificateModalImage = document.getElementById("certificateModalImage");
const certificateModalTitle = document.getElementById("certificateModalTitle");
const certificateOriginal = document.getElementById("certificateOpenOriginal");
let lastCertificateTrigger = null;

function openCertificatePreview(link) {
  const imagePath = link.dataset.certificateImage;
  const title = link.dataset.certificateTitle || "Certificate preview";
  lastCertificateTrigger = link;
  certificateModalImage.src = imagePath;
  certificateModalImage.alt = title;
  certificateModalTitle.textContent = title;
  certificateOriginal.href = imagePath;
  certificateModal.classList.add("is-open");
  certificateModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("certificate-modal-open");
  certificateModal.querySelector(".certificate-modal-close").focus();
}

function closeCertificatePreview() {
  if (!certificateModal.classList.contains("is-open")) return;
  certificateModal.classList.remove("is-open");
  certificateModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("certificate-modal-open");
  certificateModalImage.src = "";
  lastCertificateTrigger?.focus();
}

document.querySelectorAll(".certificate-image-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openCertificatePreview(link);
  });
});
certificateModal?.querySelectorAll("[data-close-certificate]").forEach(control => {
  control.addEventListener("click", closeCertificatePreview);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCertificatePreview();
});
