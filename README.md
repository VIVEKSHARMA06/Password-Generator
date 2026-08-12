# 🔐 Password Generator

A simple and responsive password generator built with **React**, **Vite**, and **Tailwind CSS**.

The application allows users to generate customizable passwords by selecting the desired length and choosing whether to include numbers and special characters. Generated passwords can also be copied instantly to the clipboard.

## 🚀 Live Demo

🔗 **Live Demo:** Add your deployed link here

---

## ✨ Features

- 🔢 Customize password length
- 🔢 Include or exclude numbers
- 🔣 Include or exclude special characters
- 📋 One-click copy to clipboard
- ⚡ Automatically regenerate passwords when settings change
- 📱 Responsive design
- 🎨 Clean and modern user interface
- ⚛️ Built using React Hooks

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| ⚛️ React | Frontend library |
| ⚡ Vite | Development and build tool |
| 🟨 JavaScript | Application logic |
| 🎨 Tailwind CSS | Styling |
| 📋 Clipboard API | Copy generated passwords |

---

## ⚛️ React Concepts Used

This project demonstrates several core React concepts:

- `useState` — Managing password length, options, and generated password
- `useEffect` — Regenerating the password when settings change
- `useCallback` — Memoizing password generation and clipboard functions
- `useRef` — Accessing the password input element
- Controlled inputs and event handling
- Component-based architecture

---

## 📂 Project Structure

```text
Password_generator/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
