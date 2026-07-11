# 🚀 QuickGPT - AI-Powered Chat Application

<div align="center">
  <img src="https://via.placeholder.com/1200x400/6C63FF/FFFFFF?text=QuickGPT+AI+Chat" alt="QuickGPT Banner" width="100%"/>
  
  [![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-6-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Gemini](https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
  
  <p>A full-stack AI chat application with text and image generation capabilities, featuring a credit system, user authentication, and community gallery.</p>
</div>

---

## ✨ Features

### 🤖 AI-Powered Chat
- **Real-time text conversations** with Google's Gemini AI
- **Image generation** from text prompts
- **Markdown support** for formatted responses
- **Typing indicators** and smooth animations

### 💰 Credit System
- **Free credits** on sign up (20 credits)
- **1 credit per text message** - Simple and transparent
- **5 credits per image generation** - Premium feature
- **Stripe integration** for purchasing more credits
- **Real-time credit updates** in UI

### 🎨 User Experience
- **Dark/Light theme** toggle with system preference detection
- **Responsive design** - Works on all devices
- **Chat history** with search functionality
- **Community gallery** for sharing AI-generated images

### 🔐 Security
- **JWT authentication** with secure token storage
- **Password hashing** with bcrypt
- **Protected routes** and API endpoints
- **Environment variables** for sensitive data

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI Framework |
| **Vite** | 7.2.4 | Build Tool |
| **Tailwind CSS** | 4.3.0 | Styling |
| **React Router** | 7.15.0 | Navigation |
| **Axios** | 1.16.1 | HTTP Client |
| **React Markdown** | 10.1.0 | Markdown Rendering |
| **Moment.js** | 2.30.1 | Date Formatting |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 20+ | Runtime |
| **Express** | 5.2.1 | Web Framework |
| **MongoDB** | 6+ | Database |
| **Mongoose** | 9.6.2 | ODM |
| **JWT** | 9.0.3 | Authentication |
| **Google Gemini AI** | 0.24.1 | AI Integration |
| **Stripe** | 22.1.1 | Payment Processing |
| **ImageKit** | 6.0.0 | Image Hosting |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v20 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/quickgpt.git
cd quickgpt

2. Install dependencies
# Backend
cd server
npm install

# Frontend
cd ../client
npm install

3. Set up environment variables
Create server/.env:
env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/quickgpt
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_gemini_api_key_here
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

Create client/.env:
env
VITE_SERVER_URL=http://localhost:3000

4. Start the application
# Terminal 1 - Backend
cd server
npm run server

# Terminal 2 - Frontend
cd client
npm run dev

5. Access the app
Frontend: http://localhost:5173
Backend: http://localhost:3000

6. API Endpoints

Authentication
Method	Endpoint	        Description
POST	/api/user/register	Register new user
POST	/api/user/login	    Login user
GET	    /api/user/data	    Get user data

Chat
Method	Endpoint	        Description
GET	    /api/chat/create	Create new chat
GET.    /api/chat/get	    Get all user chats
POST	/api/chat/delete	Delete a chat

Messages
Method	Endpoint	        Description
POST	/api/message/text	Send text message (1 credit)
POST	/api/message/image	Generate image (5 credits)

Credits
Method	Endpoint	         Description
GET	    /api/credit/plan	 Get available plans
POST	/api/credit/purchase Purchase credits

7. Key Features Explained
💬 Chat System
Real-time messaging with AI responses
Context-aware conversations with history
Markdown rendering for rich responses
Image generation with optional community publishing
👤 User Management

Secure registration with email validation
JWT-based authentication with automatic token refresh
Profile management with credit tracking
Logout functionality with session cleanup
💰 Credit System

Free credits on sign up (20 credits)
Transaction history for purchases
Stripe integration for secure payments
Real-time credit updates in UI

8. Troubleshooting

Common Issues
1. "API key not valid"
bash
# Create a new API key from Google AI Studio
# Make sure it starts with AIzaSy...
# Update your .env file

2. "Quota exceeded"
bash
# Wait 1-2 minutes for quota reset
# Or create a new project for fresh quota
# Or upgrade to paid tier

3. MongoDB connection error
bash
# Make sure MongoDB is running
# Check your connection string
# Verify network connectivity

4. Port already in use
bash
# Kill process on port 3000
kill -9 $(lsof -t -i:3000)
# Or change PORT in .env

9. Project Structure
text
quickgpt/
├── client/                 # React frontend
│   ├── src/
│   │   ├── assets/         # Images and icons
│   │   ├── components/     # React components
│   │   │   ├── ChatBox.jsx
│   │   │   ├── Message.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── context/        # React context
│   │   │   └── AppContext.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Community.jsx
│   │   │   ├── Credits.jsx
│   │   │   ├── Loading.jsx
│   │   │   └── Login.jsx
│   │   ├── App.jsx         # Main app
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── configs/            # Config files
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Custom middlewares
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── server.js           # Entry point
│   └── package.json
├── .gitignore
└── README.md

10. 🤝 Contributing
Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request

11. 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

👨‍💻 Author

Laksh Sorathiya
GitHub: sorathiyalaksh37-lang
LinkedIn: Laksh Sorathiya
Email: sorathiyalaksh37@gmail.com

⭐ Show Your Support
If you found this project helpful, please give it a ⭐ on GitHub!

🙏 Acknowledgments
Google Gemini AI for the AI capabilities
Stripe for payment processing
MongoDB for database
Tailwind CSS for styling