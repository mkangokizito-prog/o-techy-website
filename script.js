function hasMinWithVowel(str) {
  const s = (str || "").trim();
  return s.length >= 4 && /[aeiou]/i.test(s);
}

function validatePhone(phone) {
  const s = (phone || "").trim();
  return /^\d{10}$/.test(s) && (s.startsWith("088") || s.startsWith("099") || s.startsWith("08") || s.startsWith("09"));
}

document.getElementById("otechyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const errors = {
    name: document.getElementById("nameError"),
    surname: document.getElementById("surnameError"),
    age: document.getElementById("ageError"),
    sex: document.getElementById("sexError"),
    marital: document.getElementById("maritalError"),
    phone: document.getElementById("phoneError"),
    service: document.getElementById("serviceError"),
  };
  Object.values(errors).forEach(el => el.textContent = "");
  document.getElementById("successMsg").style.display = "none";

  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const age = document.getElementById("age").value;
  const sex = document.getElementById("sex").value;
  const marital = document.getElementById("marital").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;

  let valid = true;

  // Name
  if (!hasMinWithVowel(name)) {
    errors.name.textContent = "Please enter a valid name (≥4 chars with a vowel).";
    valid = false;
  }

  // Surname
  if (!hasMinWithVowel(surname)) {
    errors.surname.textContent = "Please enter a valid surname (≥4 chars with a vowel).";
    valid = false;
  }

  // Age
  const ageNum = Number(age);
  if (!Number.isFinite(ageNum) || ageNum < 6 || ageNum > 80) {
    errors.age.textContent = "Age must be between 6 and 80.";
    valid = false;
  }

  // Sex
  if (!sex) {
    errors.sex.textContent = "Please select sex.";
    valid = false;
  }

  // Marital status
  if (!marital) {
    errors.marital.textContent = "Please select marital status.";
    valid = false;
  }

  // Phone
  if (!validatePhone(phone)) {
    errors.phone.textContent = "Enter a valid 10-digit phone number starting with 08, 088, 09, or 099.";
    valid = false;
  }

  // Service
  if (!service) {
    errors.service.textContent = "Please select a service.";
    valid = false;
  }

  if (valid) {
    document.getElementById("successMsg").textContent = "Thank you! We’ll contact you soon.";
    document.getElementById("successMsg").style.display = "inline";
    // ✅ Send to Formspree
    this.submit();
  }
});
