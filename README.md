# RegeFresh

RegeFresh — MERN Carbon Credits Platform 🌍

RegeFresh is a full-stack sustainable web application empowering African farmers through carbon credit trading, NFT rewards, and tokenized sustainability incentives.
Built with the MERN stack (MongoDB, Express.js, React, Node.js) and integrated with blockchain (Solidity, Web3.js) and Postman APIs.

🚀 Features
🌱 For Farmers

Earn carbon credits for sustainable farming practices.

Redeem RegeTokens (ERC20) or NFT rewards (ERC721).

View and manage their activities from a personal dashboard.

💰 Token Rewards & Blockchain

Mint, hold, and transfer RegeTokens on the blockchain.

Mint unique NFTs as proof of green activity.

Web3.js integration with MetaMask wallet connection.

🧠 Chatbot & AI Integration

Smart Hugging Face chatbot for sustainability guidance.

Accessible 24/7 for user help and education.

🧭 Interactive Dashboard

Track environmental impact and carbon savings.

Realtime data visualization using Recharts.

🧩 Accessibility & Inclusivity

Full disability-friendly UI/UX.

Screen-reader support and contrast toggle.

Multilingual support (English, Swahili, French).

🛠️ Admin Tools

Farmer verification system.

Token management and NFT registry.

🧩 Tech Stack
Layer	Technology
Frontend	React + Vite + Tailwind CSS
Backend	Node.js + Express
Database	MongoDB Atlas
Blockchain	Solidity, Web3.js
Auth	JWT + bcrypt
API Testing	Postman
AI	Hugging Face Inference API
📁 Project Structure
RegeFresh/
├── backend/
│   ├── routes/
│   ├── models/
│   ├── utils/
│   └── server.js
├── contracts/
│   ├── CarbonToken.sol
│   └── FarmerNFT.sol
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── index.jsx
├── .env (local)
└── README.md

⚙️ Setup Instructions
1️⃣ Backend Setup
cd backend
npm install
npm run dev


Create .env file:

MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
WEB3_PROVIDER=https://sepolia.infura.io/v3/your_api_key

2️⃣ Frontend Setup
cd frontend
npm install
npm run dev

3️⃣ Blockchain

Deploy contracts using Hardhat or Remix IDE.

4️⃣ Test API with Postman

Import /backend/routes/*.js endpoints into Postman and test routes like:

POST /api/auth/signup
POST /api/credits/add
GET /api/credits/all

💡 Accessibility Checklist

 Keyboard navigation support

 Alt text for all images

 Color contrast compliant

 ARIA roles included

📜 License

MIT License © 2025 RegeFresh Team

🌍 Vision

Empowering African farmers to earn, grow, and thrive sustainably — one carbon credit at a time.
