/* 1. Dark / Light mode */
const body = document.body,
  themeBtn = document.getElementById("themeBtn");

function setTheme(d) {
  body.classList.toggle("dark", d);
  if (themeBtn) {
    themeBtn.textContent = d ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", String(d));
  }
  localStorage.setItem("theme", d ? "dark" : "light");
}
setTheme(localStorage.getItem("theme") === "dark");
if (themeBtn)
  themeBtn.onclick = () => setTheme(!body.classList.contains("dark"));

/* 2. Responsive navigation menu */
const nav = document.getElementById("nav"),
  menuBtn = document.getElementById("menuBtn");
if (nav && menuBtn) {
  const setMenuOpen = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.textContent = open ? "Close" : "Menu";
    menuBtn.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.onclick = () => setMenuOpen(!nav.classList.contains("open"));
  nav
    .querySelectorAll("a")
    .forEach((link) =>
      link.addEventListener("click", () => setMenuOpen(false))
    );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });
}

/* 3. Image slider */
const slider = document.getElementById("slider");
if (slider) {
  const slides = slider.querySelectorAll(".slide"),
    dots = document.getElementById("dots");
  let i = 0,
    timer;
  slides.forEach((_, n) => {
    const d = document.createElement("span");
    d.className = "dot";
    d.onclick = () => show(n);
    dots.appendChild(d);
  });

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("show", k === i));
    dots.childNodes.forEach((d, k) => d.classList.toggle("on", k === i));
    clearInterval(timer);
    timer = setInterval(() => show(i + 1), 4000);
  }
  document.getElementById("next").onclick = () => show(i + 1);
  document.getElementById("prev").onclick = () => show(i - 1);
  show(0);
}

/* 4. Gallery preview (lightbox) */
const lb = document.getElementById("lightbox");
if (lb) {
  const lbImg = document.getElementById("lbImg");
  const openPreview = (img) => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lb.classList.remove("hidden");
  };
  document.querySelectorAll(".gimg").forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `View ${img.alt} larger`);
    img.onclick = () => openPreview(img);
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPreview(img);
      }
    });
  });
  lb.onclick = (e) => {
    if (e.target !== document.getElementById("lbImg"))
      lb.classList.add("hidden");
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.classList.add("hidden");
  });
}

/* 5. Search (products page, supports ?q= from home page) */
const box = document.getElementById("searchBox");
if (box) {
  const cards = document.querySelectorAll("#productGrid .card"),
    none = document.getElementById("noResult");

  function filter() {
    const q = box.value.toLowerCase().trim();
    let c = 0;
    cards.forEach((card) => {
      const m = card.dataset.name.toLowerCase().includes(q);
      card.classList.toggle("hidden", !m);
      if (m) c++;
    });
    none.classList.toggle("hidden", c > 0);
  }
  box.addEventListener("input", filter);
  box.value = new URLSearchParams(location.search).get("q") || "";
  filter();
}

/* 6. Form validation */
const rules = {
  required: (v) => (v.trim() ? "" : "This field is required."),
  email: (v) =>
    !v.trim()
      ? "Email is required."
      : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? ""
        : "Enter a valid email address.",
  mobile: (v) =>
    !v.trim()
      ? "Mobile number is required."
      : /^[6-9]\d{9}$/.test(v)
        ? ""
        : "Enter a valid 10-digit mobile number.",
  password: (v) =>
    !v
      ? "Password is required."
      : /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(v)
        ? ""
        : "Min 6 characters with letters and numbers.",
  confirm: (v, f) =>
    !v
      ? "Please confirm your password."
      : v === f.elements.password.value
        ? ""
        : "Passwords do not match."
};
document.querySelectorAll(".form").forEach((form) => {
  const check = (inp) => {
    const msg = rules[inp.dataset.rule](inp.value, form);
    inp.parentElement.classList.toggle("bad", !!msg);
    inp.nextElementSibling.textContent = msg;
    return !msg;
  };
  form
    .querySelectorAll("[data-rule]")
    .forEach((inp) => inp.addEventListener("blur", () => check(inp)));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [...form.querySelectorAll("[data-rule]")]
        .map(check)
        .every(Boolean),
      out = form.querySelector(".ok");
    out.classList.toggle("hidden", !ok);
    if (ok) {
      out.textContent =
        form.id === "loginForm"
          ? "Login successful."
          : form.id === "registerForm"
            ? "Registration successful."
            : "Message sent. We will contact you soon.";
      form.reset();
    }
  });
});
