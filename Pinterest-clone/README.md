📌 Pinterest Clone – Pinfinity

Pinfinity is a full-featured Pinterest clone built using React and Firebase, designed to let users explore, create, and share pins in an interactive and visually appealing way. It replicates the core features of Pinterest with added functionalities like authentication, profile management, landing page, chat, and notifications.


✨ Features

🔐 User Authentication – Sign up, log in, and log out using Firebase Auth.

🖥️ Landing Page – Welcoming page with an introduction before login/signup.

🏠 Infinite Image Feed – Fetches images dynamically from the Unsplash API with infinite scroll.

🔔 Notifications – Real-time updates for user activity.

🔄 Refresh Button – Load new random pins instantly.


➕ Create Pin – Upload your own images with a description (stored in Firebase Storage).

👤 Profile Page – View your uploaded pins and saved pins under My Saves.


📌 Save Pins – Save pins directly to My Saves without affecting other users.

⬇️ Download Support – Download images directly from the pin detail view.

🔗 Share Pins – Copy or share links to images with one click.

💬 Chat Feature – Share pins with other users via in-app chat.

🌗 Light/Dark Mode – Toggle between light and dark UI themes.

🧭 Top Bar Navigation – Emoji/icon-based navigation with sections: Home, Search, Chat, Notifications, Create, Profile.

🔒 Protected Routes – Only logged-in users can access the feed, profile, chat, and notifications.


🛠️ Tech Stack

Frontend: React, CSS, HTML

Backend & Storage: Firebase Auth, Firebase Storage, Firestore

API: Unsplash API (for random image feed)

Routing: React Router DOM


📷 Screens / Flow

Landing Page → Intro before login/signup.

Login/Signup Page → Authenticate users (no TopBar visible).

Home Feed → Infinite scroll of random images from Unsplash API.

Pin Details Page → Full pin view with description, Save, Download, and Share options.

Profile Page → Shows uploaded pins and My Saves.

Create Pin Page → Upload a new pin to your profile.

Notifications Page → Get real-time notifications.

Chat Page → Share pins with other users in real-time.


🚀 How to Run Locally

Clone the repository

git clone https://github.com/username/pinfinity.git


Go into the project folder

cd pinfinity


Install dependencies

npm install


Start the development server

npm run dev npm 
