document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((c) => {
    c.style.borderRadius = "12px";
    c.style.boxShadow = "0 6px 18px rgba(0,0,0,.08)";
  });

  const main = document.getElementById("main") || document.querySelector("main");

  const yearEl = document.getElementById("year");
  if (yearEl) {
    const now = new Date();
    yearEl.textContent = String(now.getFullYear());

    let dateEl = document.getElementById("today-date");
    if (!dateEl) {
      dateEl = document.createElement("span");
      dateEl.id = "today-date";
      dateEl.style.marginLeft = "10px";
      dateEl.style.opacity = "0.85";
      yearEl.parentElement && yearEl.parentElement.append(dateEl);
    }
    dateEl.textContent = `(${now.toLocaleDateString("uk-UA")})`;
  }

  if (main) {
    const wrap = document.createElement("div");
    wrap.style.marginTop = "14px";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Показати більше";

    const hidden = document.createElement("div");
    hidden.style.display = "none";
    hidden.style.marginTop = "10px";
    hidden.style.padding = "12px";
    hidden.style.border = "1px solid rgba(0,0,0,.12)";
    hidden.style.borderRadius = "10px";
    hidden.innerHTML =
      "<strong>Додатково:</strong> CargoFlow використовує прозорі етапи доставки та онлайн-відстеження.";

    btn.addEventListener("click", () => {
      const isHidden = hidden.style.display === "none";
      hidden.style.display = isHidden ? "block" : "none";
      btn.textContent = isHidden ? "Приховати" : "Показати більше";
    });

    wrap.append(btn, hidden);
    main.append(wrap);
  }

const style = document.createElement("style");
style.textContent = `
  body { transition: background-color .2s ease, color .2s ease; }

  .dark-theme {
    background-color: #121212;
    color: #f2f2f2;
  }

  .dark-theme p,
  .dark-theme span,
  .dark-theme h1,
  .dark-theme h2,
  .dark-theme h3,
  .dark-theme h4,
  .dark-theme h5,
  .dark-theme h6,
  .dark-theme li,
  .dark-theme label {
    color: #f2f2f2 !important;
  }

  .dark-theme a { color: #9fc3ff !important; }

  .dark-theme main,
  .dark-theme section,
  .dark-theme .section,
  .dark-theme .container,
  .dark-theme .hero,
  .dark-theme .hero-section,
  .dark-theme .content,
  .dark-theme .panel {
    background-color: #121212 !important;
    color: #f2f2f2 !important;
  }

  .dark-theme .card,
  .dark-theme .status,
  .dark-theme .quote-result,
  .dark-theme .form-grid,
  .dark-theme .form-card {
    background-color: #1a1a1a !important;
    color: #f2f2f2 !important;
    border-color: rgba(255,255,255,.15) !important;
  }

  .dark-theme input,
  .dark-theme textarea,
  .dark-theme select {
    background-color: #1e1e1e !important;
    color: #f2f2f2 !important;
    border-color: rgba(255,255,255,.25) !important;
  }

  .dark-theme .site-header,
  .dark-theme .site-footer {
    background-color: #0f0f0f !important;
    color: #f2f2f2 !important;
  }

  .dark-theme button {
    background-color: transparent;
    color: #f2f2f2;
    border-color: rgba(255,255,255,.25);
  }

  #themeBtn {
    background: #000 !important;
    color: #fff !important;
    border: 1px solid #000 !important;
  }

  .dark-theme #themeBtn {
    background: #f2f2f2 !important;
    color: #121212 !important;
    border: 1px solid #f2f2f2 !important;
  }
`;
document.head.append(style);


  const headerWrap = document.querySelector(".nav-wrap");
  if (headerWrap) {
    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.textContent = "Змінити тему";

    themeBtn.style.marginLeft = "12px";
    themeBtn.style.padding = "8px 12px";
    themeBtn.style.borderRadius = "10px";
    themeBtn.style.border = "1px solid #000";
    themeBtn.style.background = "#000";
    themeBtn.style.color = "#fff";
    themeBtn.style.cursor = "pointer";

    headerWrap.append(themeBtn);

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") document.body.classList.add("dark-theme");

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-theme") ? "dark" : "light"
      );
    });
  }

  const navLinks = document.querySelectorAll(".nav a");
  navLinks.forEach((a) => {
    a.addEventListener("mouseenter", () => {
      a.dataset.prevColor = a.style.color || "";
      a.style.color = "#d12b2b";
      a.style.textDecoration = "underline";
    });
    a.addEventListener("mouseleave", () => {
      a.style.color = a.dataset.prevColor || "";
      a.style.textDecoration = "";
    });
  });

  let fontSize = parseInt(getComputedStyle(document.body).fontSize, 10) || 16;

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") fontSize += 1;
    if (e.key === "ArrowDown") fontSize = Math.max(12, fontSize - 1);
    document.body.style.fontSize = fontSize + "px";
  });

  setupFormsValidation();
  setupTrackingStatus();
});

function setupFormsValidation() {
  const forms = document.querySelectorAll("form.form-grid");
  forms.forEach((form) => {
    const msg = document.createElement("div");
    msg.style.margin = "12px 0";
    msg.style.padding = "10px 12px";
    msg.style.border = "1px solid rgba(0,0,0,.12)";
    msg.style.borderRadius = "10px";
    msg.style.display = "none";
    form.prepend(msg);

    form.addEventListener("input", (e) => {
      clearFieldError(e.target);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      msg.style.display = "none";
      msg.textContent = "";

      const name = form.querySelector("[name='name']");
      const email = form.querySelector("[name='email']");
      const text =
        form.querySelector("[name='message']") ||
        form.querySelector("[name='notes']");

      let ok = true;

      if (name && name.value.trim().length < 3) {
        ok = false;
        setFieldError(name, "Мінімум 3 символи");
      }

      if (email) {
        const v = email.value.trim();
        const valid = v.includes("@") && v.includes(".") && v.indexOf("@") < v.lastIndexOf(".");
        if (!valid) {
          ok = false;
          setFieldError(email, "Некоректний email");
        }
      }

      if (text && text.value.trim().length > 0 && text.value.trim().length < 10) {
        ok = false;
        setFieldError(text, "Мінімум 10 символів");
      }

      if (!ok) {
        msg.style.display = "block";
        msg.textContent = "Помилка валідації";
        return;
      }

      console.log(Object.fromEntries(new FormData(form).entries()));
      msg.style.display = "block";
      msg.textContent = "Форма успішно надіслана!";
      form.reset();
    });
  });
}

function setFieldError(field, text) {
  if (!field) return;
  field.style.border = "2px solid #d12b2b";

  let err = field.nextElementSibling;
  if (!err || err.dataset.error !== "true") {
    err = document.createElement("div");
    err.dataset.error = "true";
    err.style.color = "#d12b2b";
    err.style.fontSize = "12px";
    err.style.marginTop = "4px";
    field.after(err);
  }
  err.textContent = text;
}

function clearFieldError(field) {
  if (!field) return;
  field.style.border = "";
  const err = field.nextElementSibling;
  if (err && err.dataset.error === "true") err.remove();
}

function setupTrackingStatus() {
  const form = document.querySelector("form[aria-label='Форма відстеження']");
  const status = document.querySelector(".status p");
  const input = form?.querySelector("input[name='id']");
  if (!form || !status || !input) return;

  const saved = localStorage.getItem("lastTrackingId");
  if (saved) input.value = saved;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = input.value.trim();
    localStorage.setItem("lastTrackingId", id);

    const states = ["Прийнято", "В дорозі", "На складі", "Курʼєр доставляє", "Доставлено"];
    status.textContent = `Номер: ${id}. Статус: ${states[Math.abs(hashCode(id)) % states.length]}`;
  });
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return h;
}
