# CSS OTP Process UI — Complete Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-otp-process-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the uploaded 15.1-second screen recording (540 × 960, 30 fps).

## Screens visible in the recording

### 1. Secure Login
- Lock icon and `Secure Login` heading.
- Instruction: `Enter your mobile number to receive a one-time verification code.`
- `Mobile Number` label.
- Country selector with `+91` and `+1`.
- Phone input: `id="phone"`, class `phone`, placeholder `Enter mobile number`, max length 10.
- `Send OTP →` button.
- Progress track and gradient progress bar.

### 2. Verify OTP
- Envelope icon and `Verify OTP` heading.
- Six separate digit boxes.
- Message indicating the 6-digit code was sent to the mobile number.
- `Code expires in 01:00` countdown.
- `Verify OTP ✓` button.
- `Didn't receive the code? Resend OTP`.
- `← Change mobile number`.
- Gradient progress indicator.

### 3. Verified
- Green circular check icon.
- `Verified!` heading.
- `Your mobile number has been successfully verified.`
- `Continue →` button.

## Readable source snippet observed in the video

The video visibly shows this part of the original HTML structure (line breaks/indentation normalized):

```html
<div id="phoneScreen">
  <div class="otp-icon">🔐</div>
  <h1>Secure Login</h1>
  <p class="subtitle">
    Enter your mobile number to receive a
    one-time verification code.
  </p>
  <div class="phone-box">
    <label>Mobile Number</label>
    <div class="phone-input">
      <select class="country">
        <option>+91</option>
        <option>+1</option>
      </select>
      <input type="tel" id="phone" class="phone"
        placeholder="Enter mobile number" maxlength="10">
    </div>
  </div>
  <button class="btn" onclick="sendOTP()">Send OTP →</button>
  <div class="progress">
    <div class="progress-bar"></div>
  </div>
</div>
```

The full original source is not completely visible in the recording. The rest of the project is a reconstruction matching the visible design and flow.

## Functionality

- 10-digit phone number validation.
- Country code selection.
- Switch from phone screen to OTP screen.
- Six individual numeric OTP fields.
- Auto-advance, backspace and arrow-key navigation.
- Paste a complete six-digit OTP.
- 60-second countdown.
- Resend OTP after expiry.
- Change mobile number to return to first screen.
- Success screen after correct demo OTP.
- Continue button resets the demo flow.

## Demo OTP

`123456`

Any other six-digit code shows an invalid OTP message.

## Project structure

- `index.html` — three-screen OTP flow.
- `style.css` — dark gradient glass UI, input styles, buttons, progress indicators and responsive layout.
- `script.js` — validation, OTP input handling, timer, resend, screen transitions.
- `README.md` — this guide.

## Run locally

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` using Live Server, or directly in a modern browser.
4. Enter any 10-digit phone number.
5. Use `123456` as the demo OTP.

No npm packages or build tools are required.

## Production note

This is a frontend-only demo. It does not send SMS messages or verify OTPs with a server. For production, connect a trusted SMS OTP provider and validate codes securely on your backend. Never rely on a client-side fixed OTP.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
