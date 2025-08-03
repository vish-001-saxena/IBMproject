 Shopoholics - MERN E-Commerce Web Application

This is a full-stack E-Commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Vite and Tailwind CSS for a fast and modern frontend. The website allows users to browse and purchase products like furniture, groceries, beauty items, and daily essentials through an interactive and responsive interface.

 Features

User Authentication (Register / Login)

 Add to Cart and Checkout functionality

 Product Cards with images and details

 Beautiful, responsive UI using Tailwind CSS

 Real-time updates (cart, products, user session)

Clean and modular file structure

Frontend & backend fully connected with API calls

📁 Project Structure

/server              --> Node.js + Express backend
  |-- /models
  |-- /routes
  |-- /controllers
  |-- /middleware

/client              --> Main React frontend (Vite + Tailwind)
/client/server       --> Additional frontend or sub-feature (React)

Note: /client/server/ is a frontend folder, not backend.

💻 Tech Stack

Frontend: React.js, Vite, Tailwind CSS, React Router

Backend: Node.js, Express.js

Database: MongoDB (with Mongoose)

Icons: Lucide-React

Styling: Tailwind CSS

Utilities: React-Hot-Toast, dotenv, cookie-parser

🛠️ Setup Instructions

1. Clone the Repository

git clone https://github.com/vish-001-saxena/IBMproject.git
cd IBMproject

2. Install Dependencies

Backend:

cd server
npm install

Frontend:

cd ../client
npm install

3. Create .env Files

In /server/.env:

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173

In /client/.env:

VITE_SERVER_URL=http://localhost:5000

4. Run the App

Start Backend:

cd server
npm run dev

Start Frontend:

cd ../client
npm run dev


 Notes

The UI has been enhanced with better color coordination, spacing, and button styling.
Supports mobile and desktop views.


