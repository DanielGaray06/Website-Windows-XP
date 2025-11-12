# 🌐 Portfolio Website

A modern personal portfolio website built using HTML, CSS, and JavaScript, powered by a Node.js + Express backend that handles contact form submissions via Nodemailer.
This project demonstrates a clean full-stack structure and secure email sending through environment variables.

## 🚀 Features

🎨 Responsive and minimalist portfolio layout.

📨 Functional contact form integrated with Nodemailer (Gmail SMTP).

🔒 Secure configuration using .env environment variables.

🌍 Backend built with Express.js (ES Modules).

⚙️ Easily deployable on any Node.js-compatible host.

## 🧠 Technologies Used
**Area	Stack**
  Frontend	HTML, CSS, JavaScript
  Backend	Node.js, Express.js
  Email Service	Nodemailer (Gmail SMTP)
  Environment	dotenv
  Version Control	Git & GitHub
  License

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

1. Clone the repository
   
  ```bash
  git clone https://github.com/DanielGaray06/Website-Windiws-XP.git
  cd Website-Windiws-XP/server
  ```
  

2. Install dependencies

  ```bash
  npm install
  ```


3. Create a .env file in the server directory

  ```bash
  Example:
  
  # Gmail credentials (App Password)
  EMAIL_USER=your_email@gmail.com
  EMAIL_PASS=your_16_char_app_password
  
  # Destination email (where messages will arrive)
  EMAIL_DESTINO=your_email@gmail.com
  
  # Server port
  PORT=3000
  ```

4. Run the server

  ```bash
  node server.js
  ```
  You should see:
  ✅ Server running at http://localhost:3000
 

5. Test the contact form

  ```bash
  Open your browser and go to:
  👉 http://localhost:3000
  
  Fill out the contact form and send a message.
  
  Check your inbox — the configured destination email should receive the message.
  ```

This project is licensed under the MIT License – feel free to use and modify it for your own portfolio.
