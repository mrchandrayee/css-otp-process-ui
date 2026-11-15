const phoneScreen = document.getElementById("phoneScreen");
const otpScreen = document.getElementById("otpScreen");
const successScreen = document.getElementById("successScreen");
const phoneInput = document.getElementById("phone");
const countrySelect = document.getElementById("country");
const phoneError = document.getElementById("phoneError");
const otpError = document.getElementById("otpError");
const otpFields = [...document.querySelectorAll("#otpInputs input")];
const sendBtn = document.getElementById("sendBtn");
const verifyBtn = document.getElementById("verifyBtn");
const resendBtn = document.getElementById("resendBtn");
const countdown = document.getElementById("countdown");
const maskedPhone = document.getElementById("maskedPhone");

const DEMO_OTP = "123456";
let timerId = null;
let secondsLeft = 60;
let verifiedPhone = "";

function showScreen(screen) {
  [phoneScreen, otpScreen, successScreen].forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  stopTimer();
  secondsLeft = 60;
  countdown.textContent = formatTime(secondsLeft);
  resendBtn.disabled = true;
  timerId = setInterval(() => {
    secondsLeft -= 1;
    countdown.textContent = formatTime(Math.max(secondsLeft, 0));
    if (secondsLeft <= 0) {
      stopTimer();
      resendBtn.disabled = false;
      otpError.textContent = "Code expired. Please resend OTP.";
    }
  }, 1000);
}

function clearOtp() {
  otpFields.forEach(field => {
    field.value = "";
    field.classList.remove("filled");
  });
  otpError.textContent = "";
}

function sendOTP() {
  const phone = phoneInput.value.replace(/\D/g, "");
  if (phone.length !== 10) {
    phoneError.textContent = "Please enter a valid 10-digit mobile number.";
    phoneInput.focus();
    return;
  }
  phoneError.textContent = "";
  verifiedPhone = `${countrySelect.value} ${phone}`;
  maskedPhone.textContent = `${countrySelect.value} ${phone.slice(0, 2)}••••••${phone.slice(-2)}`;
  clearOtp();
  showScreen(otpScreen);
  startTimer();
  otpFields[0].focus();
}

function verifyOTP() {
  const code = otpFields.map(field => field.value).join("");
  if (secondsLeft <= 0) {
    otpError.textContent = "OTP expired. Please request a new code.";
    return;
  }
  if (code.length !== 6) {
    otpError.textContent = "Please enter all 6 digits.";
    otpFields.find(field => !field.value)?.focus();
    return;
  }
  if (code !== DEMO_OTP) {
    otpError.textContent = "Invalid OTP. Please try again.";
    otpFields.forEach(field => field.classList.remove("filled"));
    otpFields[5].focus();
    return;
  }
  stopTimer();
  showScreen(successScreen);
}

phoneInput.addEventListener("input", () => {
  phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
  phoneError.textContent = "";
});
sendBtn.addEventListener("click", sendOTP);
phoneInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendOTP();
});

otpFields.forEach((field, index) => {
  field.addEventListener("input", () => {
    field.value = field.value.replace(/\D/g, "").slice(-1);
    field.classList.toggle("filled", Boolean(field.value));
    otpError.textContent = "";
    if (field.value && index < otpFields.length - 1) otpFields[index + 1].focus();
    if (otpFields.every(item => item.value)) verifyBtn.focus();
  });
  field.addEventListener("keydown", event => {
    if (event.key === "Backspace" && !field.value && index > 0) otpFields[index - 1].focus();
    if (event.key === "ArrowLeft" && index > 0) otpFields[index - 1].focus();
    if (event.key === "ArrowRight" && index < otpFields.length - 1) otpFields[index + 1].focus();
    if (event.key === "Enter") verifyOTP();
  });
  field.addEventListener("paste", event => {
    event.preventDefault();
    const pasted = (event.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
    pasted.split("").forEach((digit, i) => {
      otpFields[i].value = digit;
      otpFields[i].classList.toggle("filled", Boolean(digit));
    });
    (otpFields.find(item => !item.value) || otpFields[5]).focus();
  });
});

verifyBtn.addEventListener("click", verifyOTP);
resendBtn.addEventListener("click", () => {
  clearOtp();
  startTimer();
  otpFields[0].focus();
});
document.getElementById("changeNumber").addEventListener("click", () => {
  stopTimer();
  clearOtp();
  showScreen(phoneScreen);
  phoneInput.focus();
});
document.getElementById("continueBtn").addEventListener("click", () => {
  stopTimer();
  phoneInput.value = "";
  phoneError.textContent = "";
  clearOtp();
  showScreen(phoneScreen);
});
