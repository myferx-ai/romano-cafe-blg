// Basic client-side validation for the booking form.
const form = document.getElementById("booking-form");
const statusLine = document.getElementById("form-status");

const fields = {
  name: {
    el: document.getElementById("name"),
    message: "Введите имя.",
  },
  phone: {
    el: document.getElementById("phone"),
    message: "Введите номер телефона.",
  },
  date: {
    el: document.getElementById("date"),
    message: "Выберите дату.",
  },
  time: {
    el: document.getElementById("time"),
    message: "Выберите время.",
  },
};

// Staggered reveals on scroll, with motion preference support.
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = Array.from(document.querySelectorAll(".reveal"));

function clearFieldError(field) {
  const wrapper = field.el.closest(".field") || field.el;
  wrapper.classList.remove("is-error");
  const error = wrapper.querySelector(".field__error");
  if (error) {
    error.textContent = "";
  }
}

function setFieldError(field, message) {
  const wrapper = field.el.closest(".field") || field.el;
  wrapper.classList.add("is-error");
  const error = wrapper.querySelector(".field__error");
  if (error) {
    error.textContent = message;
  }
}

function normalizePhone(value) {
  return value.replace(/\D/g, "");
}

function validateForm() {
  let valid = true;

  Object.values(fields).forEach((field) => clearFieldError(field));
  statusLine.textContent = "";

  if (!fields.name.el.value.trim()) {
    setFieldError(fields.name, fields.name.message);
    valid = false;
  }

  const phoneDigits = normalizePhone(fields.phone.el.value);
  if (!phoneDigits) {
    setFieldError(fields.phone, fields.phone.message);
    valid = false;
  } else if (phoneDigits.length < 10) {
    setFieldError(fields.phone, "Введите корректный номер.");
    valid = false;
  }

  if (!fields.date.el.value) {
    setFieldError(fields.date, fields.date.message);
    valid = false;
  }

  if (!fields.time.el.value) {
    setFieldError(fields.time, fields.time.message);
    valid = false;
  }

  return valid;
}

function applyStaggerDelay(elements) {
  const groups = {};
  elements.forEach((element) => {
    const key = element.dataset.stagger || "default";
    groups[key] = groups[key] || [];
    groups[key].push(element);
  });

  Object.values(groups).forEach((group) => {
    group.forEach((element, index) => {
      element.style.setProperty("--delay", `${index * 0.08}s`);
    });
  });
}

function setupReveal() {
  if (prefersReduced) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  applyStaggerDelay(revealElements);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      statusLine.textContent = "Проверьте поля формы.";
      return;
    }

    statusLine.textContent = "Заявка сформирована. Отправка на email будет подключена позже.";
    form.reset();
  });
}

setupReveal();
