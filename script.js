// ===== NÚT XEM CV =====
const btnViewCV = document.querySelector(".btn");

btnViewCV.addEventListener("click", () => {
  document.querySelector("#about").scrollIntoView({
    behavior: "smooth",
  });
});

// ===== ACTIVE MENU KHI SCROLL =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ===== FORM LIÊN HỆ =====
const formInputs = document.querySelectorAll(
  "#contact input, #contact textarea",
);
const sendBtn = document.querySelector("#contact .btn");

sendBtn.addEventListener("click", () => {
  let isValid = true;

  formInputs.forEach((input) => {
    if (input.value.trim() === "") {
      isValid = false;
      input.style.borderColor = "red";
    } else {
      input.style.borderColor = "#93c5fd";
    }
  });

  if (isValid) {
    alert("✅ Gửi tin nhắn thành công!");
    formInputs.forEach((input) => (input.value = ""));
  } else {
    alert("⚠️ Vui lòng nhập đầy đủ thông tin!");
  }
});
