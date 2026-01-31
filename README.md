# 🌟 Lumina - AI-Powered Wellness Companion

**Your all-in-one mental wellness, fitness tracking, habit building, and productivity companion.**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19.x-61DAFB.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF.svg)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Ready-FFCA28.svg)](https://firebase.google.com/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8.svg)](https://web.dev/progressive-web-apps/)

---

## ✨ Features

### 🧠 Mental Wellness
- **Mood Tracking** - Log daily moods with emoji-based interface
- **Journal** - Guided journal prompts and free writing
- **Meditation Timer** - Guided sessions with soothing sounds
- **Breathing Exercises** - Box breathing, 4-7-8, and more
- **Affirmations** - Daily positive affirmations by category

### 💪 Fitness & Health
- **Step Tracking** - Daily step goals and progress
- **Activity Logging** - Log workouts, runs, yoga, etc.
- **Nutrition Tracking** - Log meals, water intake, macros
- **Sleep Tracking** - Monitor sleep quality and patterns
- **Calorie Counter** - Track daily calorie consumption

### 📈 Productivity
- **Habit Tracker** - Build positive habits with streaks
- **Task Management** - Todo lists with priorities
- **Goal Setting** - Set and track long-term goals
- **Pomodoro Timer** - Focused work sessions

### 📊 Smart Analytics
- **Wellness Score** - Real-time comprehensive score (0-100)
- **Trend Analysis** - Visualize patterns over time
- **Predictions** - AI-powered milestone predictions
- **Smart Recommendations** - Personalized suggestions

### ☁️ Cloud Features
- **Firebase Authentication** - Email, Google sign-in
- **Cloud Sync** - Sync data across devices
- **Offline Support** - Works without internet
- **Data Export/Import** - Backup your data

### 📱 PWA Features
- **Install on any device** - Add to home screen
- **Works offline** - Full functionality without internet
- **Push notifications** - Reminders and updates
- **Background sync** - Auto-sync when online

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/lumina-wellness.git

# Navigate to project
cd lumina-wellness/MindLiftWeb

# Install dependencies
npm install

# Start development server
npm run dev
```

### Firebase Setup (Optional - for cloud features)

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/)

2. Enable Authentication:
   - Go to **Authentication > Sign-in method**
   - Enable **Email/Password**
   - Enable **Google** sign-in

3. Enable Firestore:
   - Go to **Firestore Database**
   - Click **Create database**
   - Start in **test mode** for development

4. Get your config:
   - Go to **Project Settings > General > Your apps**
   - Click **Add app** > **Web**
   - Copy the configuration

5. Create `.env` file:
```bash
cp .env.example .env
# Edit .env with your Firebase config
```

---

## 🏗️ Project Structure

```
MindLiftWeb/
├── public/
│   ├── manifest.json     # PWA manifest
│   ├── sw.js             # Service worker
│   ├── offline.html      # Offline fallback
│   ├── robots.txt        # SEO robots
│   ├── sitemap.xml       # SEO sitemap
│   └── icons/            # PWA icons
├── src/
│   ├── App.jsx           # Main application
│   ├── main.jsx          # Entry point
│   ├── index.css         # Global styles
│   └── firebase/         # Firebase services
│       ├── config.js     # Firebase config
│       ├── authService.js # Authentication
│       ├── dbService.js  # Database operations
│       └── index.js      # Exports
├── index.html            # HTML template (SEO optimized)
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
└── .env.example          # Environment template
```

---

## 📱 Mobile Responsiveness

Lumina is fully responsive and works on all devices:

- **320px+** - Small phones
- **375px+** - Standard phones
- **425px+** - Large phones
- **768px+** - Tablets
- **1024px+** - Desktops

---

## 🔒 Privacy & Security

- **Local-first** - Data stored locally by default
- **Optional cloud** - Firebase sync is opt-in
- **No tracking** - We don't sell your data
- **Export anytime** - Download all your data as JSON
- **Delete anytime** - Remove all data instantly

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| Vite 7 | Build Tool |
| Firebase | Auth & Database |
| Lucide React | Icons |
| CSS-in-JS | Styling |
| Service Worker | Offline & PWA |

---

## 📈 Analytics & Scoring

### Wellness Score Algorithm
The wellness score (0-100) is calculated from:
- Mood entries (20%)
- Sleep quality (20%)
- Fitness activity (20%)
- Habit completion (15%)
- Hydration (10%)
- Task completion (10%)
- Consistency (5%)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Built with [React](https://reactjs.org/) and [Vite](https://vitejs.dev/)
- Cloud services by [Firebase](https://firebase.google.com/)

---

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Email: support@lumina-wellness.app

---

Made with ❤️ for your wellness journey.
