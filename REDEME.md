
# 🚀 Lead Management System

A full-stack **Lead Management Module** built with **React + Tailwind CSS (Frontend)** and **Node.js + Express + MongoDB (Backend)**.  
This project was created as part of a developer evaluation task, but it’s designed to feel like a **real production-ready application**.

---

## 🎥 Demo

[![Watch Demo](Thmbnail.png)](https://drive.google.com/file/d/1kTJhjB2VMAjKh4F69HDQnLvJW8A0P-7N/view?usp=sharing)

*(Click the image above to watch the full demo video on Google Drive)*  
## ✨ Features

- **Home Page**
  - About the company with clean, modern styling.
  - Contact CTA section at the bottom.

- **Contact Page**
  - Lead Capture Form with **live validation** for name, email, and phone.
  - User-friendly error messages (on-the-go validation).
  - Toast notifications for success/error.

- **Lead Dashboard**
  - Displays all captured leads in a clean list view.
  - **Search functionality** (filter by name/email).
  - **Edit & Delete** leads with real-time updates.
  - **Export to Excel** option to download leads data.
  - Mobile responsive with a **hamburger menu** for navigation.

---

## 🛠 Tech Stack

### Frontend
- React (with React Router for routing)
- Tailwind CSS (responsive, utility-first styling)
- Axios (API requests)
- React Hot Toast (notifications)

### Backend
- Node.js + Express
- MongoDB Atlas (with Mongoose ORM)
- REST API design (CRUD endpoints)

---

## 📂 Project Structure



root/
├── client/ # Frontend (React + Tailwind)
│ ├── src/
│ │ ├── components/ # Navbar, LeadForm, LeadList, Footer
│ │ ├── pages/ # Home, Contact, Dashboard
│ │ ├── services/ # api.js (Axios instance)
│ │ └── App.jsx # Routing setup
│ └── package.json
│
└── server/ # Backend (Express + MongoDB)
├── config/ # Database connection
├── controllers/ # Lead controller (CRUD logic)
├── models/ # Lead schema (Mongoose)
├── routes/ # API routes
├── server.js # Entry point
└── package.json


---

## ⚙️ Setup & Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/SyedAbdulKareem2003/Lead_Management_CivilGuruji.git
   cd Lead_Management_CivilGuruji


Backend setup

cd server
npm install
cp .env.example .env 
 MONGO_URL=mongodb+srv://lead_user:MyStrongPass123@leadmanagementproject.y6ziaoi.mongodb.net/?retryWrites=true&w=majority&appName=LeadManagementProject
npm run dev


Server runs on http://localhost:5000
.

Frontend setup

cd client
npm install
npm start


App runs on http://localhost:3000
.

📤 Exporting Leads

From the Lead Dashboard, you can export all leads into an Excel (.xlsx) file with one click.

📱 Responsiveness

Fully responsive across devices (mobile, tablet, desktop).

Navbar collapses into a hamburger menu on smaller screens.

🧑‍💻 Developer Notes

Clean code with separation of concerns (controllers, routes, models).

Validation on both frontend (live form validation) and backend (Mongoose schema).

Extra features (Search, Export to Excel, Toasts) for enhanced UX.

📝 License

This project is for demonstration and evaluation purposes.
Feel free to fork and adapt it for learning.


---