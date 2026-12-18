const yearElements = document.querySelectorAll("[data-current-year]");
yearElements.forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const requiredFields = ["name", "email", "message"];
    const hasMissingField = requiredFields.some((field) => {
      return !String(formData.get(field) || "").trim();
    });

    if (hasMissingField) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    const email = contactForm.elements.email;
    if (!email.validity.valid) {
      alert("กรุณากรอกอีเมลให้ถูกต้อง");
      email.focus();
      return;
    }

    alert("ส่งข้อความเสร็จสิ้น");
    contactForm.reset();
  });
}
