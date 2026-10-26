# 🐶 PawPal

> **We Care Like You Do** — a warm, responsive website for a dog care business offering walking, overnight sitting, and grooming.
> 

## PawPal Home Page
<img width="1470" height="956" alt="Screenshot 2026-10-24 at 10 58 45 AM" src="https://github.com/user-attachments/assets/48acafae-ea5e-4bdb-b421-77b7d08d2a1d" />

---

## 📑 Table of Contents

- About the Project
- Features
- Screenshots
- Tech Stack
- Project Structure
- Getting Started
- Available Scripts
- Contributing
- License

---

## 🐾 About the Project

PawPal started with a simple mission: to treat every dog as if they were our own. This website presents the PawPal Care services, explains why pet owners can trust the team, and lets visitors get in touch to book a sitter.

---

## ✨ Features

- 🏠 **Home page** with a hero banner, a "Book a Sitter" call to action, and highlights of why to choose PawPal
- 🐕 **Services page** with photo cards and clear pricing
- 💛 **About page** sharing the story behind PawPal
- ✉️ **Contact form** for pet owner name, dog's name, service needed, and a message
- 🎉 **Interactive touch:** "Miss your dog? Click the puppy to pet him!"
- 🧭 Client-side routing with a shared Navbar and Footer
- 📱 Responsive layout with a warm brown, peach, and cream theme

---

## 📸 Screenshots

### 🏠 Home

Hero banner, trust highlights (Trusted Sitters, Daily Photo Updates, Vet On Call), and the interactive puppy section.

<img width="700" height="500" alt="Screenshot 2026-10-24 at 10 58 45 AM" src="https://github.com/user-attachments/assets/35f551fd-40c8-441d-9da6-5b04bc8922ef" />

### 🐕 Services

| Service | Description | Price |
| --- | --- | --- |
| Dog Walking | 30 or 60 minute walks in local parks | $20/walk |
| Overnight Sitting | We stay at your home for comfort | $60/night |
| Basic Grooming | Baths, brushing, and nail trims | $40/session |

<img width="2940" height="1912" alt=" our" src="https://github.com/user-attachments/assets/ded7c49c-6c02-49d2-858d-95c8bb5ca6b0" />


### 💛 About
<img width="2940" height="1912" alt="about" src="https://github.com/user-attachments/assets/7fdaf385-071a-4406-99dc-2ac5b16dac03" />





### ✉️ Contact
<img width="2940" height="1912" alt="contact" src="https://github.com/user-attachments/assets/14bda107-2bfd-46d4-ab73-f12f3e255b17" />



---

## 🛠 Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 7 |
| Routing | React Router DOM 7 |
| Linting | ESLint 9 |
| Language | JavaScript (JSX) |

---

## 📁 Project Structure

```
Pawlspals/
├── public/                # Static assets
├── screenshots/           # Images used in this README
├── src/
│   ├── assets/            # Images and other assets
│   ├── components/        # Reusable components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/             # Route pages
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── App.jsx            # Root component and routes
│   ├── App.css            # Global styles
│   ├── index.css
│   └── main.jsx           # Application entry point
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
    
    ```bash
    git clone <https://github.com/><your-username>/<your-repo-name>.git
    ```
    
2. **Go into the project folder**
    
    ```bash
    cd Pawlspals
    ```
    
3. **Install dependencies**
    
    ```bash
    npm install
    ```
    
4. **Start the development server**
    
    ```bash
    npm run dev
    ```
    
5. **Open the app** at http://localhost:5173

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with HMR |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check code quality |

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

Made with 🦴 and React · ⭐ Star this repo if you like it!
