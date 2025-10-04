Here’s a **ready-to-use README.md** tailored for your Talrn assessment project with your name/email and Gmail OTP integration instructions:

```markdown
# Talrn Assessment - React Project

**Candidate:** Sudham Navyasri  
**Email:** sudhamnavyasri8@gmail.com  

---

## Project Overview

This project is a **replication of Talrn.com homepage** and `/join` registration flow using **React.js** and **Tailwind CSS**.  
It includes:

- Responsive **Home page**.
- `/join` page with:
  - Client-side validation.
  - Email OTP verification.
  - Registration success flow.
- Serverless-like backend handlers using **Node.js**:
  - `api/send-otp.js` – sends OTP via Gmail SMTP (Nodemailer).
  - `api/verify-otp.js` – verifies OTP with in-memory store.

This project is meant for assessment purposes and demonstrates **React + email OTP integration**.

---

## Project Structure

```

talrn-assessment-react/
│ package.json
│ tailwind.config.js
│ index.css
│ .env.example
│
├── src/
│   ├── index.jsx
│   ├── App.jsx
│   ├── pages/
│   │    ├── Home.jsx
│   │    └── Join.jsx
│   └── components/
│        ├── Header.jsx
│        └── OtpModal.jsx
│
└── api/
├── send-otp.js
└── verify-otp.js

````

---

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/navya1708-sri/talrn-assessment-react.git
cd talrn-assessment-react
````

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file with your Gmail App Password:

```
GMAIL_APP_PASSWORD=your_generated_app_password_here
```

> **Note:** For Gmail, you must create an **App Password**:
>
> 1. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
> 2. Select “Mail” & “Other (Custom)”
> 3. Copy the 16-character password into `.env`

### 4. Run Locally

```bash
npm run dev
```

Visit `http://localhost:5173` to see the project.

### 5. Push to GitHub

```bash
git add .
git commit -m "Initial commit - Talrn scaffold with Tailwind + OTP"
git push origin main
```

---

## How It Works

1. **Join Flow**

   * User enters name, email, and phone.
   * OTP is sent to the email via Gmail SMTP.
   * User enters OTP in modal.
   * On correct OTP, user is redirected to success page.

2. **Email Sending**

   * Handled by `api/send-otp.js` using **Nodemailer** and Gmail.
   * OTP stored in-memory for 5 minutes.
   * Verification is handled by `api/verify-otp.js`.

---

## Notes

* The in-memory OTP store is **for demo purposes only**. For production, use a database or Redis.
* Ensure **Gmail App Password** is used; normal Gmail password will not work.
* Tailwind CSS is pre-configured and included.

---

## Contact

**Candidate:** Sudham Navyasri
**Email:** [sudhamnavyasri8@gmail.com](mailto:sudhamnavyasri8@gmail.com)

```

---


