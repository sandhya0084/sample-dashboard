# 📚 Learning Dashboard

A full-stack learning management platform with a modern dashboard, course management, and comprehensive learning tracking features.

## 🎯 Features

### Frontend
- ✅ **React + Vite** - Fast development experience
- 📊 **Learning Analytics** - Pie charts and learning curve visualization
- 📚 **Course Management** - Browse, explore, and enroll in courses
- 💡 **Tips & Tricks** - Curated learning resources
- 🔔 **Notifications** - Real-time alerts and updates
- ⭐ **Favorites** - Save and manage favorite courses
- 🎨 **Modern UI** - Responsive design with smooth animations

### Backend
- ✅ **Express.js** - REST API server
- 🔐 **Authentication** - JWT-based login/signup
- 📦 **Prisma ORM** - Database management with SQLite
- 🔒 **Security** - CORS, rate limiting, validation

## 📁 Project Structure

```
sample dashboard/
├── backend/
│   ├── src/
│   │   ├── app.js          # Express app setup
│   │   ├── server.js       # Server entry point
│   │   ├── prisma.js       # Prisma client
│   │   └── routes/
│   │       ├── auth.routes.js
│   │       └── Dashboard.routes.js
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── migrations/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── style/
│   │   └── App.jsx
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/sample-dashboard.git
cd sample-dashboard
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install recharts
npm install
```

### Running the Application

**Terminal 1 - Backend (Port 4000)**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (Port 5173)**
```bash
cd frontend
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔐 Default Credentials

Create an account through the Signup page, or use the Login page with any valid credentials.

## 📊 Dashboard Features

### Learning Progress
- Visual pie chart showing completed, in-progress, and to-do tasks
- Weekly learning curve tracking

### Course Management
- Browse 8+ courses with progress tracking
- Enroll in new courses
- Track completion percentage

### Navigation
- 🏠 **Home** - Main dashboard with statistics
- 🔍 **Explore** - Discover new courses
- 📚 **Tips & Tricks** - Learning tips and resources
- 🔔 **Alerts** - Notifications and announcements
- ⭐ **Favorites** - Your saved courses

## 🛠 Tech Stack

### Frontend
- React 18
- Vite 7
- Recharts (data visualization)
- React Router v6
- Axios (API calls)

### Backend
- Express.js 4
- Prisma 5
- SQLite
- JWT Authentication
- bcrypt (password hashing)

## 📝 Available Scripts

### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm run migrate  # Run database migrations
npm run seed     # Seed database with initial data
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🔧 Environment Variables

### Backend (.env)
```
PORT=4000
DATABASE_URL="file:./dev.db"
JWT_SECRET=your_jwt_secret_key
```

### Frontend
- API base URL configured in `src/api/api.js`

## 📚 API Endpoints

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login user

### Dashboard
- `GET /dashboard/courses` - Fetch all courses
- `GET /dashboard/stats` - Get user statistics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created with ❤️ by Developer

---

**Happy Learning! 🎓**
