const form = document.querySelector("#personal-form");
const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector("#toggle-password");
const colorInput = document.querySelector("#favorite-color");
const colorValue = document.querySelector("#color-value");
const colorSwatch = document.querySelector("#color-swatch");
const pictureInput = document.querySelector("#profile-picture");
const picturePreview = document.querySelector("#picture-preview");
const previewPlaceholder = document.querySelector("#preview-placeholder");
const fileName = document.querySelector("#file-name");
const aboutInput = document.querySelector("#about-yourself");
const aboutCount = document.querySelector("#about-count");
const dateOfBirth = document.querySelector("#date-of-birth");
const formMessage = document.querySelector("#form-message");
const summary = document.querySelector("#summary");
const summaryList = document.querySelector("#summary-list");
const summaryName = document.querySelector("#summary-name");
const summaryEmail = document.querySelector("#summary-email");
const summaryPicture = document.querySelector("#summary-picture");

let pictureDataUrl = "";

dateOfBirth.max = new Date().toISOString().split("T")[0];

function updateColor() {
  colorValue.textContent = colorInput.value;
  colorSwatch.style.backgroundColor = colorInput.value;
}

function clearPicture() {
  pictureDataUrl = "";
  picturePreview.removeAttribute("src");
  picturePreview.hidden = true;
  previewPlaceholder.hidden = false;
  fileName.textContent = "No image selected.";
  summaryPicture.removeAttribute("src");
  summaryPicture.hidden = true;
}

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Show" : "Hide";
  togglePassword.setAttribute("aria-pressed", String(!showing));
  passwordInput.focus();
});

colorInput.addEventListener("input", updateColor);

pictureInput.addEventListener("change", () => {
  const [file] = pictureInput.files;
  if (!file) {
    clearPicture();
    return;
  }
  if (!file.type.startsWith("image/")) {
    formMessage.textContent = "Please choose an image file for the profile picture.";
    formMessage.className = "form-message error";
    pictureInput.value = "";
    clearPicture();
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    pictureDataUrl = String(reader.result);
    picturePreview.src = pictureDataUrl;
    picturePreview.hidden = false;
    previewPlaceholder.hidden = true;
    fileName.textContent = file.name;
  });
  reader.readAsDataURL(file);
});

aboutInput.addEventListener("input", () => {
  aboutCount.textContent = String(aboutInput.value.length);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.className = "form-message";

  if (!form.checkValidity()) {
    form.reportValidity();
    formMessage.textContent = "Please complete the highlighted fields correctly and try again.";
    formMessage.classList.add("error");
    summary.hidden = true;
    return;
  }

  const data = new FormData(form);
  const hobbies = data.getAll("hobbies");
  const rows = [
    ["Age", data.get("age")],
    ["Date of Birth", data.get("dateOfBirth")],
    ["Gender", data.get("gender")],
    ["Hobbies", hobbies.length ? hobbies.join(", ") : "None selected"],
    ["Country", data.get("country")],
    ["Favorite Color", data.get("favoriteColor")],
    ["Profile Picture", pictureInput.files[0]?.name || "No picture selected"],
    ["Password", "Set securely (not shown)"],
    ["About Yourself", data.get("aboutYourself") || "Not provided"]
  ];

  summaryName.textContent = data.get("fullName");
  summaryEmail.textContent = data.get("email");
  summaryList.replaceChildren(...rows.map(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    return row;
  }));

  if (pictureDataUrl) {
    summaryPicture.src = pictureDataUrl;
    summaryPicture.hidden = false;
  } else {
    summaryPicture.hidden = true;
  }

  summary.hidden = false;
  formMessage.textContent = "Form submitted successfully. Your summary is ready below.";
  formMessage.classList.add("success");
  summary.scrollIntoView({ behavior: "smooth", block: "start" });
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    passwordInput.type = "password";
    togglePassword.textContent = "Show";
    togglePassword.setAttribute("aria-pressed", "false");
    updateColor();
    clearPicture();
    aboutCount.textContent = "0";
    formMessage.textContent = "Form cleared.";
    formMessage.className = "form-message";
    summary.hidden = true;
  }, 0);
});

updateColor();
