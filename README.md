# PESTO – Real-Time Chat Application

PESTO is a real-time messaging web application that allows registered users to communicate with each other through an interactive chat interface. It is built using the MERN stack technologies along with Socket.io for real-time communication.

## 🌐 Live Application

- **Frontend:** https://anjana-venugopal.github.io/Real-Time-Chat/
- **Backend:** https://pesto-backend.onrender.com
- **GitHub Repository:** https://github.com/Anjana-venugopal/Real-Time-Chat

## ✨ Features

- **User Authentication:** Register and log in securely.
- **Real-Time Messaging:** Send and receive messages instantly.
- **User Search:** Search for other registered users.
- **Private Chat:** Communicate with individual users.
- **Message History:** Retrieve previous conversations.
- **Typing Indicator:** See when another user is typing.
- **Online/Offline Status:** View users' availability.
- **Last Seen:** Display the last active time of users.
- **Responsive Interface:** User-friendly chat interface.
- **Dark Mode:** Switch between light and dark themes.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Socket.io Client

### Backend
- Node.js
- Express.js
- Socket.io
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Helmet
- Express Rate Limit

### Deployment
- GitHub Pages – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Cloud database

## 📁 Project Structure

```text
Real-Time-Chat/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/Anjana-venugopal/Real-Time-Chat.git
```

Navigate into the project:

```bash
cd Real-Time-Chat
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the application:

`http://localhost:5173`

## 🚀 Deployment

### Frontend – GitHub Pages

The frontend is deployed using GitHub Pages.

To deploy updates:

```bash
cd frontend
npm run deploy
```

### Backend – Render

The backend is hosted on Render.

Deployment configuration:

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |

Configure the required environment variables in the Render dashboard:

- `MONGODB_URI`
- `JWT_SECRET`
- `FRONTEND_URL`
- `NODE_ENV=production`

### Database – MongoDB Atlas

MongoDB Atlas is used to store user accounts and chat messages.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Helmet provides HTTP security headers.
- Express Rate Limit helps protect API endpoints.
- Environment variables are used for sensitive configuration.

**Note:** End-to-end encryption (E2EE) is not currently implemented. Messages should not be described as end-to-end encrypted.

## 🔮 Future Enhancements

- End-to-end encryption for private and group conversations.
- Group chat functionality.
- Image and file sharing.
- Voice and video calling.
- Message editing and deletion.
- Push notifications.
## For testing 
email: lily@gmail.com
password: 123456789
## 👩‍
