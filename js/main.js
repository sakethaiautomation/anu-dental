const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
  });
});

const form = document.querySelector("#appointment-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const day = String(data.get("day") || "").trim();
  const treatment = String(data.get("treatment") || "").trim();
  const note = String(data.get("note") || "").trim();

  if (!name || !phone) {
    status.textContent = "Add your name and phone so the clinic can reach you.";
    return;
  }

  const body = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Preferred day: ${day || "Not specified"}`,
    `Treatment: ${treatment}`,
    `Note: ${note || "None"}`,
    "",
    "Sent from the Anu Dental Care website."
  ].join("\n");

  const mailto = `mailto:anudentalcare@gmail.com?subject=${encodeURIComponent("Appointment request — Anu Dental Care, RTC X Roads")}&body=${encodeURIComponent(body)}`;
  status.textContent = "Your email app should open with this request. Send it from there, or call +91 90009 71111.";
  window.location.href = mailto;
});
