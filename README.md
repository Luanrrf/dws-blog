# 🚀 Project Setup and Execution Guide

This project was developed as part of a technical assessment. Below you’ll find all the information needed to install and run it locally.

---

## 🧩 Tech Stack

- **Node.js:** v20.12.1 (recommended)  
- **Package Manager:** npm  
- **Framework / Library:** React

---

## ⚙️ Prerequisites

- Ensure you have **Node.js v20.12.1** or a compatible version installed.  
- npm installed globally.

---

## ⚙️ Installation

**Install dependencies:**
   ```bash
   npm i
   ```

---

## ▶️ Running the Project

To start the application in development mode, run:

```bash
npm run start
```

Once the process finishes, you can access the app at the URL shown in your terminal (commonly `http://localhost:3000`).

---

## 📝 Available Scripts

Script | Description

`start` Starts the development server

`sass` Watches and compiles Sass from src/styles/sass to src/styles/css

`sass:react` Watches and compiles all Sass files in src to CSS

`build` Builds the app for production

`test` Runs the test suite

---

## 🧠 Notes

- Make sure you are using **Node.js v20.12.1** or a compatible version to avoid compatibility issues.
- The project follows best practices for code organization, naming conventions, and component reusability.  

---

## 📁 Project Structure (Example)

```
project-root/
 ├── public/
 └── src/
      ├── api/
      ├── pages/
      ├── react/
      │    ├── components/
      │    └── hooks/
      └── styles/
           ├── sass/
           └── css/
      └── tests/
```

---

## 🧪 Testing

You can run them with:

```bash
npm test
```

---

## 🌐 Lighthouse Audit

The Lighthouse report was run on the local version of the project. While Performance cannot be accurately measured locally, the other three categories achieved perfect scores:

Accessibility: 100%

Best Practices: 100%

SEO: 100%

![Lighthouse Screenshot](./lighthouse.png)

## 🧑‍💻 Author

Developed by **Luan Ribeiro**  
Full Stack Developer
