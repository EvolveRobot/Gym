const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const classRow = document.querySelector("[data-class-row]");
const form = document.querySelector("[data-trial-form]");
const formNote = document.querySelector("[data-form-note]");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
});

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  document.body.classList.toggle("nav-open", nav.classList.contains("open"));
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    nav.classList.remove("open");
    document.body.classList.remove("nav-open");
  }
});

document.querySelector("[data-scroll-left]").addEventListener("click", () => {
  classRow.scrollBy({ left: -360, behavior: "smooth" });
});

document.querySelector("[data-scroll-right]").addEventListener("click", () => {
  classRow.scrollBy({ left: 360, behavior: "smooth" });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    document.querySelectorAll("[data-category]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });

    classRow.scrollTo({ left: 0, behavior: "smooth" });
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const phone = String(data.phone || "").replace(/\D/g, "");

  formNote.className = "form-note";

  if (!data.name || phone.length !== 10 || !data.location || !data.goal || !data.time) {
    formNote.textContent = "Please enter your name, 10-digit phone, location, goal, and preferred time.";
    formNote.classList.add("error");
    return;
  }

  formNote.textContent = `Trial request received for ${data.location}. Opening WhatsApp confirmation.`;
  formNote.classList.add("success");

  const message = encodeURIComponent(
    `Hi Evolve Fitness Center, I want to book a free trial.\nName: ${data.name}\nPhone: ${phone}\nLocation: ${data.location}\nGoal: ${data.goal}\nPreferred time: ${data.time}`
  );

  window.setTimeout(() => {
    window.open(`https://wa.me/919840000000?text=${message}`, "_blank", "noopener,noreferrer");
  }, 500);
});
