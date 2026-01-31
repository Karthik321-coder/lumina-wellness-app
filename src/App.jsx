import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { 
  Sparkles, ChevronRight, Heart, Star, Home, User, RefreshCw, 
  Sun, Moon, Target, Award, Calendar, Clock, Bell, BookOpen, 
  Headphones, PenTool, Play, Share2, Volume2, Wind, X, Check, 
  Trash2, Search, Compass, Bookmark, LogOut, Mail, Crown, 
  Brain, Pause, Timer, Trophy, ArrowRight, ChevronDown, 
  Settings, Flame, Eye, EyeOff, Lock, TrendingUp, Zap,
  MessageCircle, Gift, Camera, Quote, Smile, Coffee, Leaf,
  AlertCircle, Save, Activity, Battery, Wifi, Smartphone,
  Watch, MapPin, Navigation, Footprints, Mountain, Bike,
  Dumbbell, Apple, Droplet, Pizza, Utensils, Scale,
  Thermometer, HeartPulse, Pill, Stethoscope, Syringe,
  BedDouble, CloudRain, Umbrella, CloudSun, Music, Radio,
  Mic, Video, Image, FileText, Download, Upload, Link,
  Hash, AtSign, DollarSign, CreditCard, ShoppingCart,
  Package, Truck, MapPinned, Globe, Languages, BookMarked,
  GraduationCap, Briefcase, Users, UserPlus, MessageSquare,
  Phone, Voicemail, Slack, Twitter, Instagram, Facebook,
  Youtube, Linkedin, Github, Code, Terminal, Cpu, HardDrive,
  Wifi as WifiIcon, Signal, Bluetooth, Usb, BatteryCharging,
  Lightbulb, Sunrise, Sunset, CloudSnow, Waves, Tornado,
  TreePine, Flower2, Bug, Fish, Bird, Dog, Cat,
  Candy, IceCream, Cherry,
  Carrot, Egg, Sandwich, CupSoda, Beer, Wine, CircleDot,
  Crosshair, Focus, Maximize, Minimize, Copy, Scissors,
  Layers, Grid, List, AlignLeft, Bold, Italic, Underline,
  Filter, Sliders, BarChart3, PieChart, LineChart, TrendingDown,
  ArrowUp, ArrowDown, ArrowLeft, ArrowRight as ArrowRightIcon,
  RotateCw, RotateCcw, ZoomIn, ZoomOut, Move, Shuffle,
  Repeat, SkipBack, SkipForward, FastForward, Rewind, Plus,
  Cloud, CloudOff, Loader2
} from 'lucide-react';

// Firebase imports
import { authService, subscribeToAuthChanges } from './firebase';
import { dbService } from './firebase';

// ==================== CONSTANTS ====================
const STORAGE_KEYS = {
  USER: 'lumina_user',
  SETTINGS: 'lumina_settings',
  JOURNAL: 'lumina_journal',
  FAVORITES: 'lumina_favorites',
  MOOD_HISTORY: 'lumina_moods',
  PROGRESS: 'lumina_progress',
  CHALLENGES: 'lumina_challenges',
  LAST_VISIT: 'lumina_last_visit',
  FITNESS: 'lumina_fitness',
  NUTRITION: 'lumina_nutrition',
  SLEEP: 'lumina_sleep',
  WATER: 'lumina_water',
  HABITS: 'lumina_habits',
  GOALS: 'lumina_goals',
  FINANCE: 'lumina_finance',
  TASKS: 'lumina_tasks',
  NOTES: 'lumina_notes',
  CONTACTS: 'lumina_contacts',
  WEATHER: 'lumina_weather',
  LOCATION: 'lumina_location',
  SCREEN_TIME: 'lumina_screen_time',
  ANALYTICS: 'lumina_analytics_data',
  MEDICATIONS: 'lumina_medications',
  APPOINTMENTS: 'lumina_appointments',
  SOCIAL: 'lumina_social',
  LEARNING: 'lumina_learning',
  MUSIC_HISTORY: 'lumina_music',
  READING_LIST: 'lumina_reading',
  PHOTOS: 'lumina_photos',
  PERMISSIONS: 'lumina_permissions',
};

// AI API Configuration
const AI_CONFIG = {
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4-turbo',
  enabled: true, // AI is now always enabled with advanced local intelligence
  capabilities: [
    'deep_analysis',
    'predictions',
    'recommendations',
    'pattern_recognition',
    'goal_optimization',
    'health_monitoring',
    'productivity_coaching',
    'emotional_intelligence',
    'habit_formation',
    'personalization'
  ]
};

// ==================== CONTENT DATA ====================
const affirmationsData = {
  confidence: [
    "I am confident and capable of achieving my goals.",
    "I believe in myself and my abilities completely.",
    "I am worthy of success, love, and happiness.",
    "My confidence grows stronger with each passing day.",
    "I trust myself to make the right decisions.",
    "I am brave, bold, and beautifully unique.",
    "I radiate confidence in everything I do.",
    "I am enough exactly as I am right now.",
    "My self-belief is unshakeable and strong.",
    "I embrace challenges as opportunities to grow."
  ],
  gratitude: [
    "I am grateful for this beautiful new day.",
    "I appreciate the abundance flowing into my life.",
    "I am thankful for the love that surrounds me.",
    "Every day brings new blessings to appreciate.",
    "I find joy and wonder in the little things.",
    "I am grateful for my incredible journey.",
    "Thank you universe for this moment of peace.",
    "I appreciate my body and all it does for me.",
    "Gratitude fills my heart and soul completely.",
    "I am blessed beyond measure in countless ways."
  ],
  success: [
    "Success flows to me naturally and effortlessly.",
    "I am attracting abundance into every area of my life.",
    "Every step I take leads me closer to success.",
    "I am destined for greatness and achievement.",
    "My potential is absolutely limitless.",
    "I transform obstacles into stepping stones.",
    "I am a powerful magnet for positive outcomes.",
    "Prosperity and success are my natural state.",
    "I create my own luck through action and belief.",
    "Victory and achievement are written in my stars."
  ],
  peace: [
    "I am at peace with myself and the entire world.",
    "Calm flows through me like a gentle river.",
    "I release all tension and embrace deep serenity.",
    "My mind is quiet and my heart is full of peace.",
    "I choose peace and tranquility over worry.",
    "Inner tranquility is my natural state of being.",
    "I breathe in peace and exhale all stress.",
    "I am centered, grounded, and completely at ease.",
    "Stillness and calm are always available to me.",
    "I am a peaceful presence in this chaotic world."
  ],
  love: [
    "I am worthy of deep, meaningful, lasting love.",
    "Love flows freely from my open heart.",
    "I attract loving, supportive relationships easily.",
    "I am open to giving and receiving infinite love.",
    "My heart overflows with compassion for all.",
    "I love myself unconditionally and completely.",
    "I radiate warmth, kindness, and genuine care.",
    "Love guides all my thoughts and actions today.",
    "I am a beacon of love in this world.",
    "My capacity for love is boundless and infinite."
  ],
  health: [
    "My body is healthy, strong, and full of vitality.",
    "I nourish my body with love, care, and respect.",
    "Every cell in my body radiates perfect health.",
    "I am grateful for my incredible physical well-being.",
    "I listen to my body's wisdom with attention.",
    "Health, energy, and vitality flow through me.",
    "I make choices that support my total wellness.",
    "My mind and body exist in perfect harmony.",
    "I am getting healthier and stronger every day.",
    "Vibrant health is my birthright and reality."
  ],
  abundance: [
    "I am a magnet for wealth and prosperity.",
    "Money flows to me easily and abundantly.",
    "I deserve financial freedom and security.",
    "Abundance surrounds me in every direction.",
    "I am open to receiving unlimited prosperity.",
    "Wealth constantly flows into my life.",
    "I release all blocks to receiving abundance.",
    "Financial success comes naturally to me.",
    "I am worthy of all the wealth I desire.",
    "The universe provides for all my needs generously."
  ],
  motivation: [
    "I am unstoppable in pursuing my dreams.",
    "My determination knows no boundaries.",
    "I wake up motivated and ready to conquer.",
    "Nothing can stop me from achieving my goals.",
    "I am driven by passion and purpose.",
    "Every day I take action toward my dreams.",
    "My motivation comes from deep within my soul.",
    "I am committed to my personal excellence.",
    "Challenges only make me stronger and wiser.",
    "I am the architect of my own destiny."
  ]
};

const quotesData = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "motivation" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "wisdom" },
  { text: "Be the change you wish to see in the world.", author: "Mahatma Gandhi", category: "inspiration" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "dreams" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "hope" },
  { text: "The mind is everything. What you think you become.", author: "Buddha", category: "mindfulness" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "happiness" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "motivation" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "wisdom" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "dreams" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "resilience" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "life" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "happiness" },
  { text: "Get busy living or get busy dying.", author: "Stephen King", category: "motivation" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West", category: "life" },
  { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison", category: "persistence" },
  { text: "If you want to live a happy life, tie it to a goal, not to people or things.", author: "Albert Einstein", category: "wisdom" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs", category: "authenticity" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "action" },
  { text: "If life were predictable it would cease to be life, and be without flavor.", author: "Eleanor Roosevelt", category: "life" }
];

const breathingExercises = [
  { id: 1, name: "4-7-8 Relaxation", inhale: 4, hold: 7, exhale: 8, description: "Perfect for sleep and deep anxiety relief", color: "#8b5cf6" },
  { id: 2, name: "Box Breathing", inhale: 4, hold: 4, exhale: 4, holdAfter: 4, description: "Navy SEAL technique for focus", color: "#06b6d4" },
  { id: 3, name: "Energizing Breath", inhale: 3, hold: 0, exhale: 3, description: "Quick energy and alertness boost", color: "#f59e0b" },
  { id: 4, name: "Calm Wave", inhale: 5, hold: 2, exhale: 7, description: "Deep relaxation technique", color: "#22c55e" },
  { id: 5, name: "Morning Awakening", inhale: 4, hold: 4, exhale: 4, description: "Start your day refreshed", color: "#ec4899" },
  { id: 6, name: "Stress Buster", inhale: 6, hold: 3, exhale: 9, description: "Immediate stress relief", color: "#ef4444" }
];

const meditationSessions = [
  { id: 1, name: "Morning Mindfulness", duration: 5, category: "morning", description: "Start your day with crystal clarity", icon: "🌅" },
  { id: 2, name: "Stress Relief", duration: 10, category: "stress", description: "Release tension and find calm", icon: "🧘" },
  { id: 3, name: "Deep Sleep", duration: 15, category: "sleep", description: "Drift into peaceful slumber", icon: "🌙" },
  { id: 4, name: "Focus Boost", duration: 7, category: "focus", description: "Sharpen your concentration", icon: "🎯" },
  { id: 5, name: "Self-Love", duration: 12, category: "love", description: "Cultivate deep self-compassion", icon: "💖" },
  { id: 6, name: "Gratitude Journey", duration: 8, category: "gratitude", description: "Appreciate life's blessings", icon: "🙏" },
  { id: 7, name: "Anxiety Relief", duration: 10, category: "anxiety", description: "Calm anxious thoughts", icon: "🌊" },
  { id: 8, name: "Body Scan", duration: 15, category: "body", description: "Full body relaxation", icon: "✨" },
  { id: 9, name: "Loving Kindness", duration: 12, category: "compassion", description: "Spread love to all beings", icon: "💝" },
  { id: 10, name: "Visualization", duration: 10, category: "manifest", description: "Manifest your dreams", icon: "🌟" }
];

const journalPrompts = [
  "What are three things you're deeply grateful for today?",
  "Describe a moment that made you genuinely smile recently.",
  "What challenge did you overcome, and what wisdom did you gain?",
  "Write about someone who profoundly inspires you and why.",
  "What does your perfect, ideal day look like in detail?",
  "List five unique things you genuinely love about yourself.",
  "What are your top three meaningful goals for this month?",
  "Describe a place where you feel completely at peace.",
  "What would you courageously do if you knew you couldn't fail?",
  "Write a heartfelt letter of forgiveness to yourself.",
  "What limiting belief are you ready to release today?",
  "Describe the person you are becoming in vivid detail.",
  "What does success truly mean to you personally?",
  "What childhood dream still lives in your heart?",
  "How can you show yourself more love and kindness today?"
];

const moodOptions = [
  { emoji: "😊", label: "Happy", color: "#22c55e", description: "Feeling joyful and content" },
  { emoji: "😌", label: "Calm", color: "#06b6d4", description: "Peaceful and relaxed" },
  { emoji: "🥰", label: "Loved", color: "#ec4899", description: "Feeling appreciated" },
  { emoji: "💪", label: "Motivated", color: "#8b5cf6", description: "Ready to conquer" },
  { emoji: "😔", label: "Sad", color: "#6366f1", description: "Feeling down" },
  { emoji: "😤", label: "Frustrated", color: "#ef4444", description: "Things aren't going well" },
  { emoji: "😰", label: "Anxious", color: "#f59e0b", description: "Worried or stressed" },
  { emoji: "😴", label: "Tired", color: "#64748b", description: "Low energy" },
  { emoji: "🤔", label: "Thoughtful", color: "#0ea5e9", description: "Reflective mood" },
  { emoji: "😍", label: "Excited", color: "#f472b6", description: "Can't wait!" }
];

const challenges = [
  { id: 1, name: "7-Day Gratitude", days: 7, description: "Write 3 gratitudes daily", icon: "🙏", reward: 50 },
  { id: 2, name: "Meditation Master", days: 21, description: "Meditate 10 mins daily", icon: "🧘", reward: 200 },
  { id: 3, name: "Positivity Pledge", days: 14, description: "No complaints for 2 weeks", icon: "✨", reward: 100 },
  { id: 4, name: "Self-Care Sprint", days: 7, description: "One self-care act daily", icon: "💆", reward: 50 },
  { id: 5, name: "Mindful Month", days: 30, description: "3 mindful pauses daily", icon: "🌸", reward: 300 },
  { id: 6, name: "Journal Journey", days: 14, description: "Write daily reflections", icon: "📝", reward: 100 },
  { id: 7, name: "Breathing Basics", days: 7, description: "Practice breathing exercises", icon: "🌬️", reward: 50 },
  { id: 8, name: "Affirmation Ace", days: 30, description: "Read affirmations daily", icon: "💫", reward: 250 }
];

const initialAchievements = [
  { id: 1, name: "First Step", description: "Complete your first session", icon: "🌱", xp: 10, unlocked: false },
  { id: 2, name: "Week Warrior", description: "7-day streak", icon: "🔥", xp: 50, unlocked: false },
  { id: 3, name: "Mindful Master", description: "Complete 50 meditations", icon: "🧘", xp: 200, unlocked: false },
  { id: 4, name: "Journal Guru", description: "Write 30 entries", icon: "📝", xp: 150, unlocked: false },
  { id: 5, name: "Breath Expert", description: "100 breathing sessions", icon: "💨", xp: 100, unlocked: false },
  { id: 6, name: "Quote Collector", description: "Save 25 quotes", icon: "💎", xp: 75, unlocked: false },
  { id: 7, name: "Mood Tracker", description: "Track mood for 30 days", icon: "📊", xp: 150, unlocked: false },
  { id: 8, name: "Champion", description: "Complete 5 challenges", icon: "🏆", xp: 300, unlocked: false },
  { id: 9, name: "Early Bird", description: "Morning session 7 days", icon: "🌅", xp: 100, unlocked: false },
  { id: 10, name: "Night Owl", description: "Evening session 7 days", icon: "🌙", xp: 100, unlocked: false },
  { id: 11, name: "Social Butterfly", description: "Share 10 affirmations", icon: "🦋", xp: 50, unlocked: false },
  { id: 12, name: "Zen Master", description: "Reach level 10", icon: "☯️", xp: 500, unlocked: false }
];

const dailyTips = [
  "Start your morning with 3 deep breaths before checking your phone.",
  "Drink a glass of water as soon as you wake up.",
  "Take a 5-minute walk to clear your mind.",
  "Practice the 5-4-3-2-1 grounding technique when stressed.",
  "Write down one thing you're looking forward to today.",
  "Send a kind message to someone you appreciate.",
  "Take a break from screens every 90 minutes.",
  "End your day by listing 3 wins, no matter how small.",
  "Try the 2-minute rule: if it takes less than 2 minutes, do it now.",
  "Practice box breathing when you feel overwhelmed."
];

// Permission types for app features
const PERMISSIONS = {
  NOTIFICATIONS: { id: 'notifications', name: 'Notifications', icon: <Bell size={20} />, description: 'Daily reminders and motivational alerts' },
  LOCATION: { id: 'location', name: 'Location', icon: <MapPin size={20} />, description: 'Track walks, runs, and outdoor activities' },
  CAMERA: { id: 'camera', name: 'Camera', icon: <Camera size={20} />, description: 'Take progress photos and scan documents' },
  MICROPHONE: { id: 'microphone', name: 'Microphone', icon: <Mic size={20} />, description: 'Voice journaling and meditation guidance' },
  MOTION: { id: 'motion', name: 'Motion & Fitness', icon: <Activity size={20} />, description: 'Track steps, calories, and activities' },
  STORAGE: { id: 'storage', name: 'Storage', icon: <HardDrive size={20} />, description: 'Save photos, notes, and backup data' },
  CONTACTS: { id: 'contacts', name: 'Contacts', icon: <Users size={20} />, description: 'Connect with accountability partners' },
  CALENDAR: { id: 'calendar', name: 'Calendar', icon: <Calendar size={20} />, description: 'Schedule habits and appointments' },
  SCREEN_TIME: { id: 'screenTime', name: 'Screen Time', icon: <Smartphone size={20} />, description: 'Monitor and optimize device usage' },
  HEALTH: { id: 'health', name: 'Health Data', icon: <HeartPulse size={20} />, description: 'Sync heart rate, sleep, and vital signs' },
  BLUETOOTH: { id: 'bluetooth', name: 'Bluetooth', icon: <Bluetooth size={20} />, description: 'Connect fitness devices and wearables' },
  BACKGROUND: { id: 'background', name: 'Background Refresh', icon: <RotateCw size={20} />, description: 'Keep data synced automatically' },
};

// Fitness activity types
const FITNESS_ACTIVITIES = [
  { id: 'walk', name: 'Walking', icon: <Footprints size={20} />, caloriesPerMin: 4, color: '#22c55e' },
  { id: 'run', name: 'Running', icon: <Zap size={20} />, caloriesPerMin: 10, color: '#ef4444' },
  { id: 'bike', name: 'Cycling', icon: <Bike size={20} />, caloriesPerMin: 8, color: '#06b6d4' },
  { id: 'gym', name: 'Gym Workout', icon: <Dumbbell size={20} />, caloriesPerMin: 7, color: '#8b5cf6' },
  { id: 'yoga', name: 'Yoga', icon: <Mountain size={20} />, caloriesPerMin: 3, color: '#ec4899' },
  { id: 'swim', name: 'Swimming', icon: <Waves size={20} />, caloriesPerMin: 9, color: '#0ea5e9' },
  { id: 'hike', name: 'Hiking', icon: <Mountain size={20} />, caloriesPerMin: 6, color: '#84cc16' },
  { id: 'dance', name: 'Dancing', icon: <Music size={20} />, caloriesPerMin: 5, color: '#f59e0b' },
];

// Nutrition tracking
const MEAL_TYPES = [
  { id: 'breakfast', name: 'Breakfast', icon: <Coffee size={20} />, time: '7:00 AM' },
  { id: 'lunch', name: 'Lunch', icon: <Utensils size={20} />, time: '12:00 PM' },
  { id: 'dinner', name: 'Dinner', icon: <Pizza size={20} />, time: '7:00 PM' },
  { id: 'snack', name: 'Snack', icon: <Candy size={20} />, time: 'Anytime' },
];

// Habit categories
const HABIT_CATEGORIES = [
  { id: 'health', name: 'Health & Fitness', icon: <Activity size={20} />, color: '#22c55e' },
  { id: 'mindfulness', name: 'Mindfulness', icon: <Brain size={20} />, color: '#8b5cf6' },
  { id: 'productivity', name: 'Productivity', icon: <Target size={20} />, color: '#06b6d4' },
  { id: 'learning', name: 'Learning', icon: <GraduationCap size={20} />, color: '#f59e0b' },
  { id: 'social', name: 'Social', icon: <Users size={20} />, color: '#ec4899' },
  { id: 'finance', name: 'Finance', icon: <DollarSign size={20} />, color: '#84cc16' },
  { id: 'creative', name: 'Creative', icon: <Lightbulb size={20} />, color: '#f97316' },
  { id: 'selfcare', name: 'Self Care', icon: <Sparkles size={20} />, color: '#a855f7' },
];

// Task priorities
const TASK_PRIORITIES = [
  { id: 'urgent', name: 'Urgent', color: '#ef4444' },
  { id: 'high', name: 'High', color: '#f59e0b' },
  { id: 'medium', name: 'Medium', color: '#06b6d4' },
  { id: 'low', name: 'Low', color: '#22c55e' },
];

// Learning resources
const LEARNING_CATEGORIES = [
  { id: 'courses', name: 'Online Courses', icon: <GraduationCap size={20} /> },
  { id: 'books', name: 'Books', icon: <BookMarked size={20} /> },
  { id: 'podcasts', name: 'Podcasts', icon: <Radio size={20} /> },
  { id: 'videos', name: 'Videos', icon: <Video size={20} /> },
  { id: 'articles', name: 'Articles', icon: <FileText size={20} /> },
];

// ==================== UTILITY FUNCTIONS ====================
const getFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from storage:`, error);
    return defaultValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const getRandomItem = (array) => array[Math.floor(Math.random() * array.length)];

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const isSameDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return d1.toDateString() === d2.toDateString();
};

const calculateStreak = (lastVisit, currentStreak) => {
  if (!lastVisit) return 1;
  const last = new Date(lastVisit);
  const now = new Date();
  const diffTime = now - last;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return currentStreak;
  if (diffDays === 1) return currentStreak + 1;
  return 1;
};

// AI Helper Functions
// ==================== ADVANCED ANALYTICS SYSTEM ====================
const calculateWellnessScore = (userContext) => {
  const { moodHistory, fitnessData, sleepData, nutritionData, tasks, habits, goals, medications, user, events } = userContext;
  
  const scores = {
    mental: 0,
    physical: 0,
    productivity: 0,
    health: 0,
    consistency: 0,
    total: 0,
    breakdown: {}
  };
  
  // MENTAL WELLNESS (25 points) - Enhanced scoring
  let mentalBreakdown = { mood: 0, consistency: 0, improvement: 0 };
  if (moodHistory?.length > 0) {
    // Average mood score (15 points)
    const recentMoods = moodHistory.slice(0, 7);
    const avgMood = recentMoods.reduce((acc, m) => acc + m.value, 0) / recentMoods.length;
    mentalBreakdown.mood = (avgMood / 5) * 15;
    
    // Mood consistency - less variance is better (5 points)
    if (recentMoods.length >= 3) {
      const variance = recentMoods.reduce((acc, m) => acc + Math.pow(m.value - avgMood, 2), 0) / recentMoods.length;
      const consistency = Math.max(0, 1 - (variance / 2)); // Normalize variance
      mentalBreakdown.consistency = consistency * 5;
    }
    
    // Mood improvement trend (5 points)
    if (moodHistory.length >= 7) {
      const recent3 = recentMoods.slice(0, 3).reduce((acc, m) => acc + m.value, 0) / 3;
      const older3 = recentMoods.slice(4, 7).reduce((acc, m) => acc + m.value, 0) / 3;
      const improvement = (recent3 - older3) / 5; // -1 to 1 range
      mentalBreakdown.improvement = Math.max(0, improvement) * 5;
    }
    
    scores.mental = mentalBreakdown.mood + mentalBreakdown.consistency + mentalBreakdown.improvement;
  }
  scores.breakdown.mental = mentalBreakdown;
  
  // PHYSICAL FITNESS (25 points) - Comprehensive scoring
  let physicalBreakdown = { steps: 0, activities: 0, calories: 0, diversity: 0 };
  if (fitnessData) {
    // Daily steps (10 points) - Progressive scoring
    const steps = fitnessData.todaySteps || 0;
    const dailySteps = steps;
    if (dailySteps >= 10000) physicalBreakdown.steps = 10;
    else if (dailySteps >= 7500) physicalBreakdown.steps = 8;
    else if (dailySteps >= 5000) physicalBreakdown.steps = 6;
    else if (dailySteps >= 2500) physicalBreakdown.steps = 3;
    else physicalBreakdown.steps = (dailySteps / 2500) * 3;
    
    // Workout frequency (8 points)
    const weeklyActivities = fitnessData.activities?.length || 0;
    if (weeklyActivities >= 5) physicalBreakdown.activities = 8;
    else if (weeklyActivities >= 3) physicalBreakdown.activities = 6;
    else physicalBreakdown.activities = (weeklyActivities / 3) * 6;
    
    // Calorie burn (4 points)
    const calories = fitnessData.todayCalories || 0;
    physicalBreakdown.calories = Math.min((calories / 3000) * 4, 4);
    
    // Exercise diversity (3 points)
    if (fitnessData.activities?.length > 0) {
      const uniqueTypes = new Set(fitnessData.activities.map(a => a.type)).size;
      physicalBreakdown.diversity = Math.min((uniqueTypes / 3) * 3, 3);
    }
    
    scores.physical = physicalBreakdown.steps + physicalBreakdown.activities + 
                      physicalBreakdown.calories + physicalBreakdown.diversity;
  }
  scores.breakdown.physical = physicalBreakdown;
  
  // PRODUCTIVITY (25 points) - Holistic tracking
  let productivityBreakdown = { tasks: 0, habits: 0, goals: 0, events: 0 };
  
  // Task completion (10 points)
  if (tasks?.length > 0) {
    const completionRate = tasks.filter(t => t.completed).length / tasks.length;
    if (completionRate >= 0.9) productivityBreakdown.tasks = 10;
    else if (completionRate >= 0.7) productivityBreakdown.tasks = 8;
    else if (completionRate >= 0.5) productivityBreakdown.tasks = 6;
    else productivityBreakdown.tasks = completionRate * 10;
  }
  
  // Habit tracking (8 points)
  if (habits?.length > 0) {
    const totalStreak = habits.reduce((sum, h) => sum + (h.streak || 0), 0);
    const avgStreak = totalStreak / habits.length;
    const habitScore = Math.min((avgStreak / 14) * 8, 8); // 14 days = full score
    productivityBreakdown.habits = habitScore;
  }
  
  // Goal progress (5 points)
  if (goals?.length > 0) {
    const activeGoals = goals.filter(g => !g.completed);
    const totalProgress = activeGoals.reduce((sum, g) => sum + ((g.currentValue || 0) / g.targetValue), 0);
    const avgProgress = activeGoals.length > 0 ? totalProgress / activeGoals.length : 0;
    productivityBreakdown.goals = avgProgress * 5;
  }
  
  // Event completion (2 points)
  if (events?.length > 0) {
    const completedEvents = events.filter(e => e.completed).length;
    productivityBreakdown.events = Math.min((completedEvents / events.length) * 2, 2);
  }
  
  scores.productivity = productivityBreakdown.tasks + productivityBreakdown.habits + 
                        productivityBreakdown.goals + productivityBreakdown.events;
  scores.breakdown.productivity = productivityBreakdown;
  
  // HEALTH & WELLNESS (25 points) - Multi-factor analysis
  let healthBreakdown = { sleep: 0, nutrition: 0, hydration: 0, medication: 0, consistency: 0 };
  
  // Sleep quality (10 points)
  if (sleepData) {
    const hours = sleepData.lastNightHours || 0;
    if (hours >= 7 && hours <= 9) healthBreakdown.sleep = 10;
    else if (hours >= 6 && hours < 7) healthBreakdown.sleep = 7;
    else if (hours >= 5 && hours < 6) healthBreakdown.sleep = 4;
    else if (hours < 5) healthBreakdown.sleep = 2;
    else healthBreakdown.sleep = Math.max(0, 10 - (hours - 9) * 2);
  }
  
  // Nutrition (6 points)
  if (nutritionData) {
    const calories = nutritionData.todayCalories || 0;
    const meals = nutritionData.meals?.length || 0;
    const dailyCalories = calories;
    if (dailyCalories >= 1800 && dailyCalories <= 2500) healthBreakdown.nutrition = 6;
    else if (dailyCalories >= 1500 && dailyCalories <= 3000) healthBreakdown.nutrition = 4;
    else healthBreakdown.nutrition = 2;
  }
  
  // Hydration (5 points)
  if (nutritionData?.todayWater !== undefined) {
    const water = nutritionData.todayWater;
    if (water >= 8) healthBreakdown.hydration = 5;
    else if (water >= 6) healthBreakdown.hydration = 4;
    else if (water >= 4) healthBreakdown.hydration = 3;
    else healthBreakdown.hydration = (water / 4) * 3;
  }
  
  // Medication adherence (4 points)
  if (medications?.length > 0) {
    const avgAdherence = medications.reduce((acc, m) => acc + (m.adherenceRate || 0), 0) / medications.length;
    healthBreakdown.medication = (avgAdherence / 100) * 4;
  } else {
    healthBreakdown.medication = 4; // No medications needed = healthy
  }
  
  scores.health = healthBreakdown.sleep + healthBreakdown.nutrition + 
                  healthBreakdown.hydration + healthBreakdown.medication;
  scores.breakdown.health = healthBreakdown;
  
  // BONUS: Streak & Consistency (up to 10 bonus points)
  if (user?.streak) {
    if (user.streak >= 30) scores.consistency = 10;
    else if (user.streak >= 14) scores.consistency = 7;
    else if (user.streak >= 7) scores.consistency = 5;
    else scores.consistency = (user.streak / 7) * 5;
  }
  
  scores.total = Math.min(Math.round(scores.mental + scores.physical + scores.productivity + scores.health + scores.consistency), 110);
  
  return scores;
};

const analyzeTrends = (userContext) => {
  const { moodHistory, fitnessData, habits, tasks, sleepData, nutritionData, goals, user } = userContext;
  const trends = [];
  
  // MOOD TREND - Weekly comparison
  if (moodHistory?.length >= 7) {
    const recent = moodHistory.slice(0, 3).reduce((acc, m) => acc + m.value, 0) / 3;
    const older = moodHistory.slice(4, 7).reduce((acc, m) => acc + m.value, 0) / 3;
    const change = ((recent - older) / Math.max(older, 1)) * 100;
    
    trends.push({
      category: 'Mood',
      direction: change > 5 ? 'up' : change < -5 ? 'down' : 'stable',
      percentage: Math.abs(change).toFixed(1),
      current: recent.toFixed(1),
      previous: older.toFixed(1),
      icon: change > 5 ? '📈' : change < -5 ? '📉' : '➡️',
      color: change > 5 ? '#22c55e' : change < -5 ? '#ef4444' : '#8b5cf6',
      insight: change > 10 ? 'Excellent improvement!' : change < -10 ? 'Needs attention' : 'Stable mood pattern'
    });
  }
  
  // ACTIVITY TREND - Exercise frequency
  if (fitnessData) {
    const weeklySteps = fitnessData.todaySteps || 0;
    const dailyAvg = weeklySteps;
    const activities = fitnessData.activities?.length || 0;
    
    let direction = 'stable';
    if (dailyAvg >= 10000 && activities >= 5) direction = 'up';
    else if (dailyAvg < 5000 || activities < 2) direction = 'down';
    
    trends.push({
      category: 'Fitness',
      direction: direction,
      percentage: Math.round((dailyAvg / 10000) * 100),
      current: `${Math.round(dailyAvg).toLocaleString()} steps`,
      previous: `${activities} workouts`,
      icon: direction === 'up' ? '💪' : direction === 'down' ? '😴' : '🏃',
      color: direction === 'up' ? '#22c55e' : direction === 'down' ? '#ef4444' : '#f59e0b',
      insight: dailyAvg >= 10000 ? 'Peak performance!' : dailyAvg >= 7500 ? 'Good progress' : 'Room for improvement'
    });
  }
  
  // PRODUCTIVITY TREND - Task & habit completion
  if (tasks?.length >= 3 || habits?.length >= 1) {
    const taskRate = tasks.length > 0 ? (tasks.filter(t => t.completed).length / tasks.length) * 100 : 0;
    const habitRate = habits.length > 0 ? 
      (habits.reduce((sum, h) => sum + (h.streak || 0), 0) / (habits.length * 7)) * 100 : 0;
    const avgRate = tasks.length > 0 && habits.length > 0 ? 
      (taskRate + habitRate) / 2 : tasks.length > 0 ? taskRate : habitRate;
    
    trends.push({
      category: 'Productivity',
      direction: avgRate >= 75 ? 'up' : avgRate >= 50 ? 'stable' : 'down',
      percentage: avgRate.toFixed(0),
      current: `${taskRate.toFixed(0)}% tasks`,
      previous: `${habitRate.toFixed(0)}% habits`,
      icon: avgRate >= 75 ? '🎯' : avgRate >= 50 ? '📝' : '⏰',
      color: avgRate >= 75 ? '#22c55e' : avgRate >= 50 ? '#f59e0b' : '#ef4444',
      insight: avgRate >= 80 ? 'Exceptional output!' : avgRate >= 60 ? 'Solid consistency' : 'Focus needed'
    });
  }
  
  // SLEEP TREND - Quality tracking
  if (sleepData?.sleepHistory?.length >= 1) {
    const avgHours = sleepData.sleepHistory.reduce((sum, s) => sum + s.hours, 0) / sleepData.sleepHistory.length;
    const quality = sleepData.quality || 'fair';
    
    let direction = 'stable';
    if (avgHours >= 7 && avgHours <= 9 && quality === 'good') direction = 'up';
    else if (avgHours < 6 || quality === 'poor') direction = 'down';
    
    trends.push({
      category: 'Sleep',
      direction: direction,
      percentage: Math.round((avgHours / 8) * 100),
      current: `${avgHours.toFixed(1)}h avg`,
      previous: quality,
      icon: direction === 'up' ? '😴' : direction === 'down' ? '⚠️' : '🌙',
      color: direction === 'up' ? '#22c55e' : direction === 'down' ? '#ef4444' : '#06b6d4',
      insight: avgHours >= 7 ? 'Optimal recovery' : avgHours >= 6 ? 'Nearly there' : 'More rest needed'
    });
  }
  
  // HYDRATION TREND
  if (nutritionData?.todayWater !== undefined) {
    const water = nutritionData.todayWater;
    const percentage = (water / 8) * 100;
    
    trends.push({
      category: 'Hydration',
      direction: water >= 8 ? 'up' : water >= 6 ? 'stable' : 'down',
      percentage: percentage.toFixed(0),
      current: `${water} glasses`,
      previous: '8 goal',
      icon: water >= 8 ? '💧' : water >= 6 ? '💦' : '🚰',
      color: water >= 8 ? '#22c55e' : water >= 6 ? '#06b6d4' : '#f59e0b',
      insight: water >= 8 ? 'Perfectly hydrated!' : water >= 6 ? 'Almost there' : 'Drink more water'
    });
  }
  
  // STREAK TREND - Consistency power
  if (user?.streak > 0) {
    const streak = user.streak;
    
    trends.push({
      category: 'Consistency',
      direction: streak >= 7 ? 'up' : 'building',
      percentage: Math.min((streak / 30) * 100, 100).toFixed(0),
      current: `${streak} days`,
      previous: `${user.longestStreak || streak} best`,
      icon: streak >= 30 ? '🔥' : streak >= 14 ? '⚡' : '✨',
      color: streak >= 30 ? '#ef4444' : streak >= 14 ? '#f59e0b' : '#8b5cf6',
      insight: streak >= 30 ? 'Unstoppable!' : streak >= 14 ? 'Building momentum' : 'Keep going!'
    });
  }
  
  // GOAL PROGRESS TREND
  if (goals?.length > 0) {
    const activeGoals = goals.filter(g => !g.completed);
    const avgProgress = activeGoals.length > 0 ? 
      (activeGoals.reduce((sum, g) => sum + ((g.currentValue || 0) / g.targetValue), 0) / activeGoals.length) * 100 : 0;
    
    if (avgProgress > 0) {
      trends.push({
        category: 'Goals',
        direction: avgProgress >= 75 ? 'up' : avgProgress >= 50 ? 'stable' : 'down',
        percentage: avgProgress.toFixed(0),
        current: `${activeGoals.length} active`,
        previous: `${goals.filter(g => g.completed).length} done`,
        icon: avgProgress >= 75 ? '🎯' : avgProgress >= 50 ? '🎪' : '🎨',
        color: avgProgress >= 75 ? '#22c55e' : avgProgress >= 50 ? '#f59e0b' : '#8b5cf6',
        insight: avgProgress >= 75 ? 'Almost there!' : avgProgress >= 50 ? 'Halfway mark' : 'Just getting started'
      });
    }
  }
  
  return trends.slice(0, 6); // Top 6 trends
};

const getPredictions = (userContext) => {
  const { goals, habits, fitnessData, tasks, user, sleepData, nutritionData } = userContext;
  const predictions = [];
  
  // GOAL COMPLETION PREDICTIONS - Enhanced accuracy
  goals?.forEach(goal => {
    if (!goal.completed && goal.currentValue > 0 && goal.targetValue > 0) {
      const progress = (goal.currentValue / goal.targetValue) * 100;
      const remaining = goal.targetValue - goal.currentValue;
      const weeklyRate = goal.currentValue / 7; // Assume 1 week of data
      const daysToComplete = weeklyRate > 0 ? Math.ceil(remaining / weeklyRate) : 999;
      
      if (progress >= 25 && daysToComplete < 90) {
        predictions.push({
          type: 'Goal Achievement',
          title: goal.title,
          prediction: `Completion in ${daysToComplete} days`,
          confidence: progress >= 75 ? 'Very High' : progress >= 50 ? 'High' : 'Medium',
          progress: Math.min(progress, 100),
          icon: '🎯',
          eta: new Date(Date.now() + daysToComplete * 24 * 60 * 60 * 1000).toLocaleDateString(),
          details: `${remaining.toFixed(0)} ${goal.unit || 'units'} remaining`
        });
      }
    }
  });
  
  // HABIT FORMATION PREDICTIONS - 21/66 day rules
  habits?.forEach(habit => {
    if (habit.streak >= 3 && habit.streak < 66) {
      let milestone, daysNeeded;
      if (habit.streak < 21) {
        milestone = 'habit formation';
        daysNeeded = 21 - habit.streak;
      } else {
        milestone = 'permanent routine';
        daysNeeded = 66 - habit.streak;
      }
      
      predictions.push({
        type: 'Habit Mastery',
        title: habit.name,
        prediction: `${daysNeeded} days to ${milestone}`,
        confidence: habit.streak >= 14 ? 'High' : 'Medium',
        progress: (habit.streak / (habit.streak < 21 ? 21 : 66)) * 100,
        icon: habit.streak >= 21 ? '🔥' : '⚡',
        eta: new Date(Date.now() + daysNeeded * 24 * 60 * 60 * 1000).toLocaleDateString(),
        details: `${habit.streak} day streak active`
      });
    }
  });
  
  // FITNESS MILESTONES - Multiple targets
  if (fitnessData) {
    const dailySteps = fitnessData.todaySteps || 0;
    
    // 10k steps milestone
    if (dailySteps >= 5000 && dailySteps < 10000) {
      const dailyIncrease = 250; // Realistic daily increase
      const daysTo10k = Math.ceil((10000 - dailySteps) / dailyIncrease);
      
      predictions.push({
        type: 'Fitness Milestone',
        title: '10,000 Daily Steps',
        prediction: `${daysTo10k} days with +250 steps/day`,
        confidence: dailySteps >= 7500 ? 'High' : 'Medium',
        progress: (dailySteps / 10000) * 100,
        icon: '👟',
        eta: new Date(Date.now() + daysTo10k * 24 * 60 * 60 * 1000).toLocaleDateString(),
        details: `Currently: ${Math.round(dailySteps)} steps/day`
      });
    }
    
    // Weekly workout goal
    const weeklyWorkouts = fitnessData.activities?.length || 0;
    if (weeklyWorkouts >= 2 && weeklyWorkouts < 5) {
      const weeksNeeded = Math.ceil((5 - weeklyWorkouts) / 0.5); // +0.5 workouts/week
      
      predictions.push({
        type: 'Fitness Goal',
        title: '5 Workouts Per Week',
        prediction: `${weeksNeeded} weeks at current pace`,
        confidence: weeklyWorkouts >= 3 ? 'High' : 'Medium',
        progress: (weeklyWorkouts / 5) * 100,
        icon: '💪',
        eta: new Date(Date.now() + weeksNeeded * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        details: `Currently: ${weeklyWorkouts} workouts/week`
      });
    }
  }
  
  // LEVEL UP PREDICTION - Enhanced calculation
  if (user && user.xp !== undefined && user.level !== undefined) {
    const xpForNextLevel = user.level * 1000;
    const xpNeeded = xpForNextLevel - user.xp;
    const dailyXP = user.streak > 0 ? user.xp / user.streak : 50; // Estimate or default
    const daysToLevel = Math.ceil(xpNeeded / Math.max(dailyXP, 10));
    
    if (daysToLevel <= 30) {
      predictions.push({
        type: 'Level Progress',
        title: `Level ${user.level + 1}`,
        prediction: `${daysToLevel} days to level up`,
        confidence: user.streak >= 7 ? 'Very High' : 'High',
        progress: (user.xp / xpForNextLevel) * 100,
        icon: '⭐',
        eta: new Date(Date.now() + daysToLevel * 24 * 60 * 60 * 1000).toLocaleDateString(),
        details: `${xpNeeded} XP remaining`
      });
    }
  }
  
  // WELLNESS SCORE PREDICTION
  const wellnessScores = calculateWellnessScore(userContext);
  if (wellnessScores.total < 90) {
    const pointsNeeded = 90 - wellnessScores.total;
    const weeksNeeded = Math.ceil(pointsNeeded / 5); // +5 points per week realistic
    
    predictions.push({
      type: 'Wellness Target',
      title: '90+ Wellness Score',
      prediction: `${weeksNeeded} weeks with steady improvement`,
      confidence: wellnessScores.total >= 70 ? 'High' : 'Medium',
      progress: (wellnessScores.total / 90) * 100,
      icon: '🌟',
      eta: new Date(Date.now() + weeksNeeded * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      details: `Current score: ${wellnessScores.total}/110`
    });
  }
  
  // SLEEP CONSISTENCY PREDICTION
  if (sleepData && sleepData.lastNightHours > 0 && sleepData.lastNightHours < 8) {
    const avgHours = sleepData.sleepHistory.length > 0 ? 
      sleepData.sleepHistory.reduce((sum, s) => sum + s.hours, 0) / sleepData.sleepHistory.length : sleepData.lastNightHours;
    const weeksTo8h = Math.ceil((8 - avgHours) / 0.25); // +15min per week
    
    predictions.push({
      type: 'Sleep Optimization',
      title: '8 Hours Consistent Sleep',
      prediction: `${weeksTo8h} weeks adding 15min/night`,
      confidence: avgHours >= 6.5 ? 'High' : 'Medium',
      progress: (avgHours / 8) * 100,
      icon: '😴',
      eta: new Date(Date.now() + weeksTo8h * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      details: `Currently: ${avgHours.toFixed(1)}h/night`
    });
  }
  
  return predictions.slice(0, 5); // Top 5 predictions
};

const getSmartRecommendations = (userContext) => {
  const { moodHistory, fitnessData, sleepData, nutritionData, tasks, habits, goals, medications, user } = userContext;
  const recommendations = [];
  
  // MENTAL HEALTH RECOMMENDATIONS - Priority based
  if (moodHistory?.length > 0) {
    const avgMood = moodHistory.slice(0, 7).reduce((acc, m) => acc + m.value, 0) / Math.min(moodHistory.length, 7);
    
    if (avgMood < 2.5) {
      recommendations.push({
        priority: 'critical',
        category: 'Mental Health',
        title: '⚠️ Seek Support',
        description: 'Your mood has been consistently low. Please consider talking to a mental health professional or trusted friend.',
        action: 'Find Resources',
        actionType: 'external',
        icon: '💙',
        color: '#ef4444',
        impact: 'high'
      });
    } else if (avgMood < 3) {
      recommendations.push({
        priority: 'high',
        category: 'Mental Wellness',
        title: 'Start Daily Meditation',
        description: 'Your mood is below optimal. 10 minutes of daily meditation can improve mood by 25% within 2 weeks.',
        action: 'Begin 5-Day Challenge',
        actionType: 'meditation',
        icon: '🧘',
        color: '#8b5cf6',
        impact: 'high'
      });
    } else if (avgMood >= 4) {
      recommendations.push({
        priority: 'low',
        category: 'Mental Wellness',
        title: 'Maintain Your Momentum',
        description: 'Your mood is excellent! Share your positivity with others or journal about what\'s working well.',
        action: 'Share Progress',
        actionType: 'social',
        icon: '😊',
        color: '#22c55e',
        impact: 'medium'
      });
    }
  }
  
  // FITNESS RECOMMENDATIONS - Tiered approach
  if (fitnessData) {
    const dailySteps = fitnessData.todaySteps || 0;
    const workouts = fitnessData.activities?.length || 0;
    
    if (dailySteps < 2500 && workouts < 2) {
      recommendations.push({
        priority: 'high',
        category: 'Physical Health',
        title: 'Start Moving Today',
        description: 'Low activity detected. Begin with 10-minute walks after each meal. Build up gradually to avoid burnout.',
        action: 'Set First Goal',
        actionType: 'fitness',
        icon: '🚶',
        color: '#22c55e',
        impact: 'very high'
      });
    } else if (dailySteps < 7500) {
      recommendations.push({
        priority: 'medium',
        category: 'Fitness Goal',
        title: 'Reach 10K Steps Daily',
        description: `You're at ${Math.round(dailySteps)} steps/day. Add one extra 15-minute walk to reach 10K and boost energy by 40%.`,
        action: 'Track Steps',
        actionType: 'fitness',
        icon: '👟',
        color: '#22c55e',
        impact: 'high'
      });
    } else if (workouts >= 5 && dailySteps >= 10000) {
      recommendations.push({
        priority: 'low',
        category: 'Fitness Excellence',
        title: 'Advanced Training',
        description: 'You\'re crushing it! Consider adding strength training or trying HIIT workouts for next-level fitness.',
        action: 'Explore Workouts',
        actionType: 'fitness',
        icon: '💪',
        color: '#22c55e',
        impact: 'medium'
      });
    }
  }
  
  // SLEEP OPTIMIZATION - Science-based
  if (sleepData) {
    const avgHours = sleepData.sleepHistory.length > 0 ? 
      sleepData.sleepHistory.reduce((sum, s) => sum + s.hours, 0) / sleepData.sleepHistory.length : sleepData.lastNightHours;
    const hours = avgHours;
    
    if (hours < 6) {
      recommendations.push({
        priority: 'critical',
        category: 'Sleep Health',
        title: '🚨 Sleep Debt Alert',
        description: `Only ${hours.toFixed(1)}h/night. Sleep debt increases disease risk by 45%. Set a bedtime alarm for 10 PM tonight.`,
        action: 'Set Bedtime',
        actionType: 'sleep',
        icon: '⚠️',
        color: '#ef4444',
        impact: 'very high'
      });
    } else if (hours < 7) {
      recommendations.push({
        priority: 'high',
        category: 'Sleep Quality',
        title: 'Add 30 Minutes Sleep',
        description: `At ${hours.toFixed(1)}h, you're close! Go to bed 30min earlier. Your focus and memory will improve by 20%.`,
        action: 'Sleep Challenge',
        actionType: 'sleep',
        icon: '😴',
        color: '#06b6d4',
        impact: 'high'
      });
    } else if (hours > 9.5) {
      recommendations.push({
        priority: 'medium',
        category: 'Sleep Balance',
        title: 'Optimize Sleep Duration',
        description: `${hours.toFixed(1)}h might be oversleeping. Try reducing by 30min. Oversleeping can increase fatigue.`,
        action: 'Adjust Schedule',
        actionType: 'sleep',
        icon: '🛏️',
        color: '#f59e0b',
        impact: 'medium'
      });
    }
  }
  
  // HYDRATION - Critical for performance
  if (nutritionData?.todayWater !== undefined) {
    const water = nutritionData.todayWater;
    
    if (water < 4) {
      recommendations.push({
        priority: 'high',
        category: 'Hydration',
        title: 'Severe Dehydration Risk',
        description: `Only ${water} glasses today. Dehydration reduces cognitive performance by 15%. Drink 2 glasses now!`,
        action: 'Set Reminders',
        actionType: 'nutrition',
        icon: '💧',
        color: '#0ea5e9',
        impact: 'high'
      });
    } else if (water < 6) {
      recommendations.push({
        priority: 'medium',
        category: 'Hydration',
        title: 'Increase Water Intake',
        description: `${water}/8 glasses. Add 1 glass per hour. Proper hydration boosts energy, focus, and skin health.`,
        action: 'Hourly Reminder',
        actionType: 'nutrition',
        icon: '💦',
        color: '#06b6d4',
        impact: 'medium'
      });
    }
  }
  
  // PRODUCTIVITY BOOST - Task & habit optimization
  if (tasks?.length > 0) {
    const completionRate = (tasks.filter(t => t.completed).length / tasks.length) * 100;
    
    if (completionRate < 40) {
      recommendations.push({
        priority: 'high',
        category: 'Productivity',
        title: 'Task Management Reset',
        description: `${completionRate.toFixed(0)}% completion is low. Use the Eisenhower Matrix: Prioritize urgent & important tasks first.`,
        action: 'Reorganize Tasks',
        actionType: 'tasks',
        icon: '📋',
        color: '#f59e0b',
        impact: 'high'
      });
    } else if (completionRate < 70) {
      recommendations.push({
        priority: 'medium',
        category: 'Time Management',
        title: 'Try Pomodoro Technique',
        description: `Boost your ${completionRate.toFixed(0)}% rate. Work in 25-min focused blocks. Studies show 30% productivity increase.`,
        action: 'Start Timer',
        actionType: 'tasks',
        icon: '⏱️',
        color: '#f59e0b',
        impact: 'medium'
      });
    }
  }
  
  // HABIT FORMATION - Streak building
  if (habits?.length > 0) {
    const maxStreak = Math.max(...habits.map(h => h.streak || 0));
    const avgStreak = habits.reduce((sum, h) => sum + (h.streak || 0), 0) / habits.length;
    
    if (maxStreak === 0) {
      recommendations.push({
        priority: 'high',
        category: 'Habit Building',
        title: 'Start Your First Streak',
        description: 'Zero streak! Complete one habit today. Day 1 is the hardest. After 3 days, it gets 50% easier.',
        action: 'Choose 1 Habit',
        actionType: 'habits',
        icon: '🎯',
        color: '#8b5cf6',
        impact: 'high'
      });
    } else if (maxStreak >= 7 && maxStreak < 21) {
      recommendations.push({
        priority: 'medium',
        category: 'Habit Mastery',
        title: `${21 - maxStreak} Days to Automatic`,
        description: `${maxStreak}-day streak! You're ${((maxStreak / 21) * 100).toFixed(0)}% to habit automation. Don't break the chain!`,
        action: 'Keep Going',
        actionType: 'habits',
        icon: '🔥',
        color: '#f59e0b',
        impact: 'medium'
      });
    } else if (maxStreak >= 21 && maxStreak < 66) {
      recommendations.push({
        priority: 'low',
        category: 'Long-term Habit',
        title: `${66 - maxStreak} to Permanent`,
        description: `Amazing ${maxStreak}-day streak! Reach 66 days for permanent neurological habit formation.`,
        action: 'Stay Consistent',
        actionType: 'habits',
        icon: '⭐',
        color: '#22c55e',
        impact: 'low'
      });
    }
  } else {
    recommendations.push({
      priority: 'medium',
      category: 'Get Started',
      title: 'Create Your First Habit',
      description: 'No habits tracked yet. Start with one simple habit like drinking water or 5-minute stretching.',
      action: 'Add Habit',
      actionType: 'habits',
      icon: '✨',
      color: '#8b5cf6',
      impact: 'medium'
    });
  }
  
  // GOAL PROGRESS - Momentum maintenance
  if (goals?.length > 0) {
    const activeGoals = goals.filter(g => !g.completed);
    const stuckGoals = activeGoals.filter(g => (g.currentValue || 0) === 0);
    
    if (stuckGoals.length > 0) {
      recommendations.push({
        priority: 'medium',
        category: 'Goal Progress',
        title: `Activate ${stuckGoals.length} Stalled Goals`,
        description: 'You have goals with zero progress. Break them into smaller milestones. Start with 1% progress today.',
        action: 'Review Goals',
        actionType: 'goals',
        icon: '🎯',
        color: '#8b5cf6',
        impact: 'medium'
      });
    }
  }
  
  // MEDICATION ADHERENCE
  if (medications?.length > 0) {
    const avgAdherence = medications.reduce((sum, m) => sum + (m.adherenceRate || 0), 0) / medications.length;
    
    if (avgAdherence < 70) {
      recommendations.push({
        priority: 'critical',
        category: 'Health',
        title: '🚨 Medication Adherence',
        description: `Only ${avgAdherence.toFixed(0)}% adherence. Missing doses reduces effectiveness by 40%. Enable reminders now.`,
        action: 'Set Reminders',
        actionType: 'medications',
        icon: '💊',
        color: '#ef4444',
        impact: 'very high'
      });
    } else if (avgAdherence < 90) {
      recommendations.push({
        priority: 'high',
        category: 'Medication',
        title: 'Improve Adherence',
        description: `${avgAdherence.toFixed(0)}% adherence is good, but aim for 95%+. Link medication to existing habits.`,
        action: 'Optimize Timing',
        actionType: 'medications',
        icon: '💊',
        color: '#f59e0b',
        impact: 'high'
      });
    }
  }
  
  // CONSISTENCY BONUS - Streak rewards
  if (user?.streak >= 7) {
    recommendations.push({
      priority: 'low',
      category: 'Celebrate',
      title: `🎉 ${user.streak}-Day Streak!`,
      description: 'You\'re building unstoppable momentum! Share your achievement or reward yourself with something special.',
      action: 'Share Victory',
      actionType: 'social',
      icon: '🏆',
      color: '#22c55e',
      impact: 'low'
    });
  }
  
  // Sort by priority: critical > high > medium > low
  const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  
  return recommendations.slice(0, 6); // Top 6 recommendations
};

// Geolocation helper
const getCurrentPosition = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => resolve({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy
      }),
      error => reject(error)
    );
  });
};

// Weather helper - Real API integration required
const getWeatherData = async (lat, lng) => {
  // To get real weather data, sign up for a free API key at:
  // - OpenWeatherMap: https://openweathermap.org/api
  // - WeatherAPI: https://www.weatherapi.com/
  // Then replace this with actual API call
  try {
    // Example with OpenWeatherMap:
    // const apiKey = 'YOUR_API_KEY';
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric`);
    // const data = await response.json();
    // return {
    //   temp: Math.round(data.main.temp),
    //   condition: data.weather[0].main,
    //   humidity: data.main.humidity,
    //   windSpeed: Math.round(data.wind.speed * 3.6) // Convert m/s to km/h
    // };
    return null; // Return null until real API is configured
  } catch (error) {
    console.error('Weather fetch error:', error);
    return null;
  }
};

// Calculate BMI
const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return bmi.toFixed(1);
};

// Calculate calories burned
const calculateCaloriesBurned = (activity, duration, weight = 70) => {
  const met = {
    walk: 3.5,
    run: 9.8,
    bike: 7.5,
    gym: 6.0,
    yoga: 2.5,
    swim: 8.0,
    hike: 5.5,
    dance: 4.5
  };
  
  const metValue = met[activity] || 5;
  const calories = (metValue * weight * duration) / 60;
  return Math.round(calories);
};

// Format date
const formatDate = (date, format = 'short') => {
  const d = new Date(date);
  if (format === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};

// Generate unique ID
const generateId = () => Date.now() + Math.random().toString(36).substr(2, 9);

function App() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState('auth');
  const [activeTab, setActiveTab] = useState('home');
  
  const [user, setUser] = useState({
    name: '',
    email: '',
    avatar: '',
    level: 1,
    xp: 0,
    totalXp: 100,
    streak: 0,
    longestStreak: 0,
    joinDate: null,
    isPremium: false,
    selectedGoals: [],
    weight: 70,
    height: 170,
    age: 25,
    gender: 'other',
    fitnessGoal: 'maintain',
    activityLevel: 'moderate',
  });
  
  const [progress, setProgress] = useState({
    totalSessions: 0,
    totalMeditationMinutes: 0,
    completedMeditations: 0,
    totalBreathingSessions: 0,
    achievements: initialAchievements,
    completedChallenges: []
  });
  
  // Permissions state
  const [permissions, setPermissions] = useState({
    notifications: false,
    location: false,
    camera: false,
    microphone: false,
    motion: false,
    storage: true,
    contacts: false,
    calendar: false,
    screenTime: false,
    health: false,
    bluetooth: false,
    background: false,
  });
  
  // Fitness tracking
  const [fitnessData, setFitnessData] = useState({
    todaySteps: 0,
    todayCalories: 0,
    todayDistance: 0,
    todayActiveMinutes: 0,
    weeklySteps: [],
    activities: [],
    heartRate: 0,
    targetSteps: 10000,
    targetCalories: 2000,
    targetActiveMinutes: 30,
  });
  
  // Nutrition tracking
  const [nutritionData, setNutritionData] = useState({
    todayCalories: 0,
    todayProtein: 0,
    todayCarbs: 0,
    todayFat: 0,
    todayWater: 0,
    meals: [],
    targetCalories: 2000,
    targetProtein: 150,
    targetCarbs: 250,
    targetFat: 65,
    targetWater: 8,
  });
  
  // Sleep tracking
  const [sleepData, setSleepData] = useState({
    lastNightHours: 0,
    lastNightQuality: 0,
    sleepHistory: [],
    bedtime: '22:00',
    wakeTime: '06:00',
    targetSleepHours: 8,
  });
  
  // Habit tracking
  const [habits, setHabits] = useState([]);
  
  // Goals & Tasks
  const [goals, setGoals] = useState([]);
  const [tasks, setTasks] = useState([]);
  
  // Finance tracking
  const [financeData, setFinanceData] = useState({
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savings: 0,
    transactions: [],
    budget: {},
  });
  
  // Notes & Documents
  const [notes, setNotes] = useState([]);
  
  // Contacts for accountability
  const [contacts, setContacts] = useState([]);
  
  // Location & Weather
  const [locationData, setLocationData] = useState({
    latitude: null,
    longitude: null,
    city: '',
    country: '',
  });
  
  const [weatherData, setWeatherData] = useState(null);
  
  // Screen time tracking
  const [screenTimeData, setScreenTimeData] = useState({
    todayMinutes: 0,
    appUsage: {},
    dailyLimit: 180, // 3 hours
    history: [],
  });
  
  // Medications
  const [medications, setMedications] = useState([]);
  
  // Appointments & Events
  const [appointments, setAppointments] = useState([]);
  const [events, setEvents] = useState([]);
  
  // Learning resources
  const [learningResources, setLearningResources] = useState([]);
  
  // Music & Podcasts
  const [musicHistory, setMusicHistory] = useState([]);
  
  // Reading list
  const [readingList, setReadingList] = useState([]);
  
  // Photos & memories
  const [photos, setPhotos] = useState([]);
  
  // Social connections
  const [socialPosts, setSocialPosts] = useState([]);
  const [socialFeed, setSocialFeed] = useState([]);
  const [achievements, setAchievements] = useState([]);
  
  // Breathing exercise state
  const [breathingSession, setBreathingSession] = useState({
    active: false,
    pattern: 'box',
    duration: 0,
    completedSessions: 0,
  });
  
  // Meditation state
  const [meditationSession, setMeditationSession] = useState({
    active: false,
    duration: 0,
    totalMinutes: 0,
    streak: 0,
    sessions: [],
  });
  
  const [currentCategory, setCurrentCategory] = useState('confidence');
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [currentQuote, setCurrentQuote] = useState(null);
  
  const [favorites, setFavorites] = useState({
    affirmations: [],
    quotes: []
  });
  
  const [breathingState, setBreathingState] = useState({
    active: false,
    phase: 'ready',
    count: 0,
    cycles: 0,
    selectedExercise: breathingExercises[0]
  });
  
  const [meditationState, setMeditationState] = useState({
    active: false,
    time: 0,
    selectedSession: null
  });
  
  const [journalEntries, setJournalEntries] = useState([]);
  const [currentJournalText, setCurrentJournalText] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [journalMood, setJournalMood] = useState(null);
  
  const [moodHistory, setMoodHistory] = useState([]);
  const [todayMood, setTodayMood] = useState(null);
  
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [challengeProgress, setChallengeProgress] = useState(0);
  
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    soundEnabled: true,
    hapticFeedback: true,
    aiEnabled: false,
    autoBackup: true,
    dataSync: true,
    language: 'en',
    units: 'metric',
    currency: 'USD',
  });
  
  const [showModal, setShowModal] = useState(null);
  const [tempData, setTempData] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [dailyTip, setDailyTip] = useState('');
  const [notification, setNotification] = useState(null);
  
  // Firebase & Cloud Sync State
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [pendingChanges, setPendingChanges] = useState(0);
  
  // Refs for tracking
  const stepCounterRef = useRef(null);
  const locationWatchRef = useRef(null);
  const screenTimeTimerRef = useRef(null);
  const syncTimerRef = useRef(null);

  // Firebase auth state listener
  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        setIsLoggedIn(true);
        setScreen(prev => prev === 'auth' ? 'main' : prev);
      }
    });
    
    return () => unsubscribe();
  }, []);

  const theme = useMemo(() => ({
    bg: settings.darkMode ? '#0a0a0f' : '#f8fafc',
    bgSecondary: settings.darkMode ? '#12121a' : '#ffffff',
    bgCard: settings.darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
    bgCardHover: settings.darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
    text: settings.darkMode ? '#ffffff' : '#0f172a',
    textSecondary: settings.darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(15,23,42,0.7)',
    textMuted: settings.darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(15,23,42,0.5)',
    border: settings.darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
    primary: '#8b5cf6',
    primaryGradient: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
    secondary: '#06b6d4',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    pink: '#ec4899'
  }), [settings.darkMode]);

  const styles = useMemo(() => ({
    container: {
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${theme.bg} 0%, ${theme.bgSecondary} 100%)`,
      color: theme.text,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    card: {
      background: theme.bgCard,
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '20px',
      border: `1px solid ${theme.border}`,
    },
    cardGlow: {
      background: theme.bgCard,
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '20px',
      border: `1px solid ${theme.border}`,
      boxShadow: `0 0 40px ${settings.darkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)'}`,
    },
    button: {
      padding: '14px 28px',
      background: theme.primaryGradient,
      border: 'none',
      borderRadius: '14px',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
    },
    buttonSecondary: {
      padding: '14px 28px',
      background: theme.bgCard,
      border: `1px solid ${theme.border}`,
      borderRadius: '14px',
      color: theme.text,
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.3s ease',
    },
    input: {
      width: '100%',
      padding: '16px 20px',
      borderRadius: '14px',
      border: `1px solid ${theme.border}`,
      background: theme.bgCard,
      color: theme.text,
      fontSize: '16px',
      outline: 'none',
      transition: 'all 0.3s ease',
    },
    nav: {
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 16px 28px',
      background: settings.darkMode ? 'rgba(10,10,15,0.95)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${theme.border}`,
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      maxWidth: '480px',
      margin: '0 auto',
    },
    navButton: (active) => ({
      background: active ? `${theme.primary}15` : 'transparent',
      border: 'none',
      borderRadius: '12px',
      padding: '8px 12px',
      color: active ? theme.primary : theme.textMuted,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
      cursor: 'pointer',
      fontSize: '11px',
      fontWeight: active ? '600' : '500',
      transition: 'all 0.3s ease',
      flex: 1,
      minWidth: 0,
    }),
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
    },
    modalContent: {
      background: settings.darkMode ? '#12121a' : '#ffffff',
      borderRadius: '28px',
      padding: '28px',
      maxWidth: '420px',
      width: '100%',
      maxHeight: '85vh',
      overflow: 'auto',
      border: `1px solid ${theme.border}`,
    },
    progressBar: {
      height: '8px',
      background: theme.bgCard,
      borderRadius: '10px',
      overflow: 'hidden',
    },
    progressFill: (percent, color = theme.primary) => ({
      height: '100%',
      width: `${Math.min(100, Math.max(0, percent))}%`,
      background: `linear-gradient(90deg, ${color}, ${theme.secondary})`,
      borderRadius: '10px',
      transition: 'width 0.5s ease',
    }),
  }), [theme, settings.darkMode]);

  useEffect(() => {
    const savedUser = getFromStorage(STORAGE_KEYS.USER, null);
    const savedSettings = getFromStorage(STORAGE_KEYS.SETTINGS, settings);
    const savedJournal = getFromStorage(STORAGE_KEYS.JOURNAL, []);
    const savedFavorites = getFromStorage(STORAGE_KEYS.FAVORITES, { affirmations: [], quotes: [] });
    const savedMoods = getFromStorage(STORAGE_KEYS.MOOD_HISTORY, []);
    const savedProgress = getFromStorage(STORAGE_KEYS.PROGRESS, progress);
    const savedChallenges = getFromStorage(STORAGE_KEYS.CHALLENGES, { active: null, progress: 0 });
    const lastVisit = getFromStorage(STORAGE_KEYS.LAST_VISIT, null);
    
    // Load new feature data
    const savedPermissions = getFromStorage(STORAGE_KEYS.PERMISSIONS, permissions);
    const savedFitness = getFromStorage(STORAGE_KEYS.FITNESS, fitnessData);
    const savedNutrition = getFromStorage(STORAGE_KEYS.NUTRITION, nutritionData);
    const savedSleep = getFromStorage(STORAGE_KEYS.SLEEP, sleepData);
    const savedHabits = getFromStorage(STORAGE_KEYS.HABITS, []);
    const savedGoals = getFromStorage(STORAGE_KEYS.GOALS, []);
    const savedTasks = getFromStorage(STORAGE_KEYS.TASKS, []);
    const savedFinance = getFromStorage(STORAGE_KEYS.FINANCE, financeData);
    const savedNotes = getFromStorage(STORAGE_KEYS.NOTES, []);
    const savedContacts = getFromStorage(STORAGE_KEYS.CONTACTS, []);
    const savedLocation = getFromStorage(STORAGE_KEYS.LOCATION, locationData);
    const savedWeather = getFromStorage(STORAGE_KEYS.WEATHER, null);
    const savedScreenTime = getFromStorage(STORAGE_KEYS.SCREEN_TIME, screenTimeData);
    const savedAnalytics = getFromStorage(STORAGE_KEYS.ANALYTICS, null);
    const savedMedications = getFromStorage(STORAGE_KEYS.MEDICATIONS, []);
    const savedAppointments = getFromStorage(STORAGE_KEYS.APPOINTMENTS, []);
    const savedEvents = JSON.parse(localStorage.getItem('lumina_events') || '[]');
    const savedSocial = getFromStorage(STORAGE_KEYS.SOCIAL, { posts: [], feed: [], achievements: [] });
    const savedLearning = getFromStorage(STORAGE_KEYS.LEARNING, []);
    const savedMusic = getFromStorage(STORAGE_KEYS.MUSIC_HISTORY, []);
    const savedReading = getFromStorage(STORAGE_KEYS.READING_LIST, []);
    const savedPhotos = getFromStorage(STORAGE_KEYS.PHOTOS, []);
    
    if (savedUser && savedUser.email) {
      const newStreak = calculateStreak(lastVisit, savedUser.streak || 0);
      const updatedUser = {
        ...savedUser,
        streak: newStreak,
        longestStreak: Math.max(newStreak, savedUser.longestStreak || 0)
      };
      
      setUser(updatedUser);
      setIsLoggedIn(true);
      setScreen('main');
      
      const todaysMood = savedMoods.find(m => isSameDay(m.date, new Date()));
      if (todaysMood) {
        setTodayMood(todaysMood);
      }
    }
    
    setSettings(savedSettings);
    setJournalEntries(savedJournal);
    setFavorites(savedFavorites);
    setMoodHistory(savedMoods);
    setProgress(savedProgress);
    setActiveChallenge(savedChallenges.active);
    setChallengeProgress(savedChallenges.progress);
    
    // Set new feature states
    setPermissions(savedPermissions);
    setFitnessData(savedFitness);
    setNutritionData(savedNutrition);
    setSleepData(savedSleep);
    setHabits(savedHabits);
    setGoals(savedGoals);
    setTasks(savedTasks);
    setFinanceData(savedFinance);
    setNotes(savedNotes);
    setContacts(savedContacts);
    setLocationData(savedLocation);
    setWeatherData(savedWeather);
    setScreenTimeData(savedScreenTime);
    setAnalyticsData(savedAnalytics);
    setMedications(savedMedications);
    setAppointments(savedAppointments);
    setEvents(savedEvents);
    setSocialPosts(savedSocial.posts || []);
    setSocialFeed(savedSocial.feed || []);
    setAchievements(savedSocial.achievements || []);
    setLearningResources(savedLearning);
    setMusicHistory(savedMusic);
    setReadingList(savedReading);
    setPhotos(savedPhotos);
    
    setDailyTip(getRandomItem(dailyTips));
    setSelectedPrompt(getRandomItem(journalPrompts));
    setCurrentAffirmation(getRandomItem(affirmationsData.confidence));
    setCurrentQuote(getRandomItem(quotesData));
    
    saveToStorage(STORAGE_KEYS.LAST_VISIT, new Date().toISOString());
    
    setIsInitialized(true);
    
    // Initialize screen time tracker
    if (savedPermissions.screenTime) {
      startScreenTimeTracking();
    }
  }, []);

  useEffect(() => {
    if (isInitialized && isLoggedIn) {
      saveToStorage(STORAGE_KEYS.USER, user);
    }
  }, [user, isInitialized, isLoggedIn]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    }
  }, [settings, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.JOURNAL, journalEntries);
    }
  }, [journalEntries, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
    }
  }, [favorites, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.MOOD_HISTORY, moodHistory);
    }
  }, [moodHistory, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.PROGRESS, progress);
    }
  }, [progress, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.CHALLENGES, { active: activeChallenge, progress: challengeProgress });
    }
  }, [activeChallenge, challengeProgress, isInitialized]);

  // Save new feature data
  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.PERMISSIONS, permissions);
    }
  }, [permissions, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.FITNESS, fitnessData);
    }
  }, [fitnessData, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.NUTRITION, nutritionData);
    }
  }, [nutritionData, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.SLEEP, sleepData);
    }
  }, [sleepData, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.HABITS, habits);
    }
  }, [habits, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.GOALS, goals);
      saveToStorage(STORAGE_KEYS.TASKS, tasks);
    }
  }, [goals, tasks, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.NOTES, notes);
      saveToStorage(STORAGE_KEYS.CONTACTS, contacts);
    }
  }, [notes, contacts, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.SCREEN_TIME, screenTimeData);
    }
  }, [screenTimeData, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveToStorage(STORAGE_KEYS.MEDICATIONS, medications);
      saveToStorage(STORAGE_KEYS.APPOINTMENTS, appointments);
    }
  }, [medications, appointments, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('lumina_events', JSON.stringify(events));
      saveToStorage(STORAGE_KEYS.SOCIAL, { posts: socialPosts, feed: socialFeed, achievements });
    }
  }, [events, socialPosts, socialFeed, achievements, isInitialized]);

  useEffect(() => {
    let interval;
    if (breathingState.active) {
      interval = setInterval(() => {
        setBreathingState(prev => {
          const exercise = prev.selectedExercise;
          let newCount = prev.count + 1;
          let newPhase = prev.phase;
          let newCycles = prev.cycles;
          
          if (prev.phase === 'inhale' && newCount > exercise.inhale) {
            if (exercise.hold > 0) {
              newPhase = 'hold';
            } else {
              newPhase = 'exhale';
            }
            newCount = 1;
          } else if (prev.phase === 'hold' && newCount > exercise.hold) {
            newPhase = 'exhale';
            newCount = 1;
          } else if (prev.phase === 'exhale' && newCount > exercise.exhale) {
            newCycles = prev.cycles + 1;
            newPhase = 'inhale';
            newCount = 1;
          }
          
          return { ...prev, count: newCount, phase: newPhase, cycles: newCycles };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [breathingState.active]);

  useEffect(() => {
    let interval;
    if (meditationState.active && meditationState.selectedSession) {
      interval = setInterval(() => {
        setMeditationState(prev => {
          const totalSeconds = prev.selectedSession.duration * 60;
          if (prev.time >= totalSeconds) {
            setProgress(p => ({
              ...p,
              completedMeditations: p.completedMeditations + 1,
              totalMeditationMinutes: p.totalMeditationMinutes + prev.selectedSession.duration,
              totalSessions: p.totalSessions + 1
            }));
            addXP(prev.selectedSession.duration * 2);
            showNotification('Meditation Complete!', 'success');
            return { ...prev, active: false, time: 0 };
          }
          return { ...prev, time: prev.time + 1 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [meditationState.active, meditationState.selectedSession]);

  const showNotification = useCallback((message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addXP = useCallback((amount) => {
    setUser(prev => {
      const newXP = prev.xp + amount;
      if (newXP >= prev.totalXp) {
        showNotification(`Level Up! You're now level ${prev.level + 1}!`, 'success');
        return {
          ...prev,
          xp: newXP - prev.totalXp,
          level: prev.level + 1,
          totalXp: Math.floor(prev.totalXp * 1.5)
        };
      }
      return { ...prev, xp: newXP };
    });
  }, [showNotification]);

  // ==================== PERMISSION HANDLERS ====================
  const togglePermission = useCallback(async (permissionType, enable = true) => {
    if (!enable) {
      // Disable permission
      setPermissions(prev => ({ ...prev, [permissionType]: false }));
      showNotification(`${PERMISSIONS[permissionType]?.name} disabled`, 'info');
      
      // Stop related tracking
      if (permissionType === 'motion' && stepCounterRef.current) {
        window.removeEventListener('devicemotion', stepCounterRef.current);
        stepCounterRef.current = null;
      }
      if (permissionType === 'location' && locationWatchRef.current) {
        navigator.geolocation.clearWatch(locationWatchRef.current);
        locationWatchRef.current = null;
      }
      if (permissionType === 'screenTime' && screenTimeTimerRef.current) {
        clearInterval(screenTimeTimerRef.current);
        screenTimeTimerRef.current = null;
      }
      return false;
    }
    
    // Enable permission - request access
    return requestPermission(permissionType);
  }, []);
  
  const requestPermission = useCallback(async (permissionType) => {
    try {
      let granted = false;
      
      switch (permissionType) {
        case 'notifications':
          if ('Notification' in window) {
            const result = await Notification.requestPermission();
            granted = result === 'granted';
            if (granted) {
              new Notification('Lumina', {
                body: 'Notifications enabled! We\'ll send you helpful reminders.',
                icon: '/icon.png'
              });
            }
          }
          break;
          
        case 'location':
          try {
            const position = await getCurrentPosition();
            setLocationData({
              latitude: position.lat,
              longitude: position.lng,
              city: 'Current City',
              country: 'Current Country',
            });
            // Fetch weather
            const weather = await getWeatherData(position.lat, position.lng);
            setWeatherData(weather);
            saveToStorage(STORAGE_KEYS.WEATHER, weather);
            granted = true;
          } catch (error) {
            console.error('Location error:', error);
          }
          break;
          
        case 'camera':
        case 'microphone':
          if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
              const constraints = permissionType === 'camera' 
                ? { video: true } 
                : { audio: true };
              const stream = await navigator.mediaDevices.getUserMedia(constraints);
              stream.getTracks().forEach(track => track.stop()); // Stop immediately after permission
              granted = true;
            } catch (error) {
              console.error(`${permissionType} error:`, error);
            }
          }
          break;
          
        case 'motion':
          if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
            const response = await DeviceMotionEvent.requestPermission();
            granted = response === 'granted';
            if (granted) {
              startStepCounting();
            }
          } else {
            // Motion API available without permission on some devices
            granted = true;
            startStepCounting();
          }
          break;
          
        default:
          granted = true; // For permissions that don't need explicit browser API
      }
      
      setPermissions(prev => ({ ...prev, [permissionType]: granted }));
      
      if (granted) {
        showNotification(`${PERMISSIONS[permissionType]?.name} access granted!`, 'success');
        addXP(10);
      } else {
        showNotification(`${PERMISSIONS[permissionType]?.name} access denied`, 'error');
      }
      
      return granted;
    } catch (error) {
      console.error('Permission error:', error);
      showNotification('Permission request failed', 'error');
      return false;
    }
  }, [showNotification]);

  // ==================== FITNESS TRACKING ====================
  const startStepCounting = useCallback(() => {
    if (window.DeviceMotionEvent) {
      let lastUpdate = Date.now();
      let stepCount = 0;
      
      const handleMotion = (event) => {
        const now = Date.now();
        if (now - lastUpdate > 250) { // Detect steps every 250ms
          const acceleration = event.accelerationIncludingGravity;
          if (acceleration) {
            const total = Math.sqrt(
              acceleration.x ** 2 + 
              acceleration.y ** 2 + 
              acceleration.z ** 2
            );
            
            if (total > 20) { // Threshold for step detection
              stepCount++;
              setFitnessData(prev => ({
                ...prev,
                todaySteps: prev.todaySteps + 1,
                todayDistance: (prev.todaySteps + 1) * 0.0008, // ~0.8m per step
              }));
            }
          }
          lastUpdate = now;
        }
      };
      
      window.addEventListener('devicemotion', handleMotion);
      stepCounterRef.current = handleMotion;
    }
  }, []);

  const logActivity = useCallback((activityType, duration, notes = '') => {
    const activity = FITNESS_ACTIVITIES.find(a => a.id === activityType);
    if (!activity) return;
    
    const caloriesBurned = calculateCaloriesBurned(activityType, duration, user.weight);
    
    const newActivity = {
      id: generateId(),
      type: activityType,
      name: activity.name,
      duration,
      calories: caloriesBurned,
      date: new Date().toISOString(),
      notes,
    };
    
    setFitnessData(prev => ({
      ...prev,
      activities: [newActivity, ...prev.activities],
      todayCalories: prev.todayCalories + caloriesBurned,
      todayActiveMinutes: prev.todayActiveMinutes + duration,
    }));
    
    addXP(Math.floor(duration / 5)); // 1 XP per 5 minutes
    showNotification(`${activity.name} logged! +${caloriesBurned} cal burned`, 'success');
  }, [user.weight, addXP, showNotification]);

  // ==================== NUTRITION TRACKING ====================
  const logMeal = useCallback((mealType, foodName, calories, protein = 0, carbs = 0, fat = 0) => {
    const newMeal = {
      id: generateId(),
      type: mealType,
      food: foodName,
      calories,
      protein,
      carbs,
      fat,
      date: new Date().toISOString(),
    };
    
    setNutritionData(prev => ({
      ...prev,
      meals: [newMeal, ...prev.meals],
      todayCalories: prev.todayCalories + calories,
      todayProtein: prev.todayProtein + protein,
      todayCarbs: prev.todayCarbs + carbs,
      todayFat: prev.todayFat + fat,
    }));
    
    addXP(2);
    showNotification(`${foodName} logged!`, 'success');
  }, [addXP, showNotification]);

  const logWater = useCallback(() => {
    setNutritionData(prev => ({
      ...prev,
      todayWater: Math.min(prev.todayWater + 1, prev.targetWater),
    }));
    
    if (nutritionData.todayWater + 1 >= nutritionData.targetWater) {
      showNotification('Daily water goal reached! 💧', 'success');
      addXP(5);
    }
  }, [nutritionData.todayWater, nutritionData.targetWater, addXP, showNotification]);

  // ==================== HABIT TRACKING ====================
  const addHabit = useCallback((name, category, frequency = 'daily', targetTimes = 1) => {
    const newHabit = {
      id: generateId(),
      name,
      category,
      frequency,
      targetTimes,
      completions: [],
      streak: 0,
      bestStreak: 0,
      createdAt: new Date().toISOString(),
    };
    
    setHabits(prev => [...prev, newHabit]);
    showNotification(`Habit "${name}" created!`, 'success');
    addXP(5);
  }, [addXP, showNotification]);

  const completeHabit = useCallback((habitId) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const today = new Date().toISOString().split('T')[0];
        const todayCompletions = habit.completions.filter(c => 
          c.startsWith(today)
        ).length;
        
        if (todayCompletions < habit.targetTimes) {
          const newCompletions = [...habit.completions, new Date().toISOString()];
          
          // Calculate streak
          let streak = 1;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          
          if (habit.completions.some(c => c.startsWith(yesterdayStr))) {
            streak = habit.streak + 1;
          }
          
          const isComplete = todayCompletions + 1 >= habit.targetTimes;
          
          if (isComplete) {
            showNotification(`${habit.name} completed for today! 🎉`, 'success');
            addXP(5);
          }
          
          return {
            ...habit,
            completions: newCompletions,
            streak,
            bestStreak: Math.max(streak, habit.bestStreak),
          };
        }
      }
      return habit;
    }));
  }, [addXP, showNotification]);
  
  const deleteHabit = useCallback((habitId) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
    showNotification('Habit removed', 'info');
  }, [showNotification]);

  // ==================== MEDICATION MANAGEMENT ====================
  const addMedication = useCallback((name, dosage, frequency, time, instructions = '') => {
    const newMed = {
      id: generateId(),
      name,
      dosage,
      frequency, // 'daily', 'twice', 'thrice', 'weekly'
      time,
      instructions,
      taken: [],
      skipped: [],
      adherenceRate: 100,
      createdAt: new Date().toISOString(),
      reminders: true,
    };
    
    setMedications(prev => [newMed, ...prev]);
    showNotification(`${name} added to medication tracker`, 'success');
    addXP(10);
  }, [showNotification, addXP]);

  const takeMedication = useCallback((medId) => {
    setMedications(prev => prev.map(med => {
      if (med.id === medId) {
        const newTaken = [...med.taken, new Date().toISOString()];
        const adherenceRate = Math.round((newTaken.length / (newTaken.length + med.skipped.length)) * 100);
        addXP(5);
        showNotification(`Taken: ${med.name}`, 'success');
        return { ...med, taken: newTaken, adherenceRate };
      }
      return med;
    }));
  }, [showNotification, addXP]);

  const skipMedication = useCallback((medId) => {
    setMedications(prev => prev.map(med => {
      if (med.id === medId) {
        const newSkipped = [...med.skipped, new Date().toISOString()];
        const adherenceRate = Math.round((med.taken.length / (med.taken.length + newSkipped.length)) * 100);
        showNotification(`Skipped: ${med.name}`, 'info');
        return { ...med, skipped: newSkipped, adherenceRate };
      }
      return med;
    }));
  }, [showNotification]);

  const deleteMedication = useCallback((medId) => {
    setMedications(prev => prev.filter(med => med.id !== medId));
    showNotification('Medication removed', 'info');
  }, [showNotification]);

  const updateMedication = useCallback((medId, updates) => {
    setMedications(prev => prev.map(med =>
      med.id === medId ? { ...med, ...updates, updatedAt: new Date().toISOString() } : med
    ));
    showNotification('Medication updated', 'success');
  }, [showNotification]);

  // ==================== EVENT & CALENDAR MANAGEMENT ====================
  const addEvent = useCallback((title, description, date, time, category, location = '', remindBefore = 30) => {
    const newEvent = {
      id: generateId(),
      title,
      description,
      date,
      time,
      category, // 'meeting', 'appointment', 'personal', 'work', 'social'
      location,
      remindBefore, // minutes before
      completed: false,
      createdAt: new Date().toISOString(),
      attendees: [],
    };
    
    setEvents(prev => [...prev, newEvent].sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time)));
    showNotification(`Event added: ${title}`, 'success');
    addXP(10);
  }, [showNotification, addXP]);

  const completeEvent = useCallback((eventId) => {
    setEvents(prev => prev.map(event =>
      event.id === eventId ? { ...event, completed: true, completedAt: new Date().toISOString() } : event
    ));
    addXP(15);
    showNotification('Event completed!', 'success');
  }, [showNotification, addXP]);

  const deleteEvent = useCallback((eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    showNotification('Event deleted', 'info');
  }, [showNotification]);

  const updateEvent = useCallback((eventId, updates) => {
    setEvents(prev => prev.map(event =>
      event.id === eventId ? { ...event, ...updates, updatedAt: new Date().toISOString() } : event
    ));
    showNotification('Event updated', 'success');
  }, [showNotification]);

  // ==================== SOCIAL & SHARING ====================
  const shareProgress = useCallback((type, data) => {
    const post = {
      id: generateId(),
      type, // 'achievement', 'mood', 'streak', 'goal', 'habit'
      data,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: [],
    };
    
    setSocialPosts(prev => [post, ...prev]);
    setSocialFeed(prev => [post, ...prev]);
    showNotification('Progress shared!', 'success');
    addXP(20);
  }, [showNotification, addXP]);

  const unlockAchievement = useCallback((achievement) => {
    if (!achievements.find(a => a.id === achievement.id)) {
      setAchievements(prev => [...prev, { ...achievement, unlockedAt: new Date().toISOString() }]);
      showNotification(`🏆 Achievement Unlocked: ${achievement.name}!`, 'success');
      addXP(achievement.xp || 50);
    }
  }, [achievements, showNotification, addXP]);

  const likePost = useCallback((postId) => {
    setSocialFeed(prev => prev.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  }, []);

  const addComment = useCallback((postId, comment) => {
    setSocialFeed(prev => prev.map(post =>
      post.id === postId ? { ...post, comments: [...post.comments, { id: generateId(), text: comment, timestamp: new Date().toISOString() }] } : post
    ));
    showNotification('Comment added', 'success');
  }, [showNotification]);

  // ==================== BREATHING EXERCISES ====================
  const startBreathing = useCallback((pattern) => {
    setBreathingSession({
      active: true,
      pattern, // 'box', '478', 'calm', 'energize'
      duration: 0,
      completedSessions: breathingSession.completedSessions,
    });
    showNotification(`Starting ${pattern} breathing`, 'info');
  }, [breathingSession, showNotification]);

  const completeBreathing = useCallback(() => {
    const sessionDuration = breathingSession.duration;
    setBreathingSession(prev => ({
      ...prev,
      active: false,
      completedSessions: prev.completedSessions + 1,
    }));
    addXP(Math.floor(sessionDuration / 60) * 5);
    showNotification(`Breathing session complete! +${Math.floor(sessionDuration / 60) * 5} XP`, 'success');
  }, [breathingSession, addXP, showNotification]);

  // ==================== MEDITATION SYSTEM ====================
  const startMeditation = useCallback((duration) => {
    setMeditationSession(prev => ({
      ...prev,
      active: true,
      duration,
      startTime: Date.now(),
    }));
    showNotification(`Starting ${duration} minute meditation`, 'info');
  }, [showNotification]);

  const completeMeditation = useCallback(() => {
    const duration = meditationSession.duration;
    setMeditationSession(prev => ({
      ...prev,
      active: false,
      totalMinutes: prev.totalMinutes + duration,
      sessions: [...prev.sessions, {
        id: generateId(),
        duration,
        timestamp: new Date().toISOString(),
      }],
    }));
    addXP(duration * 2);
    showNotification(`Meditation complete! +${duration * 2} XP`, 'success');
    
    // Check for meditation achievements
    if (meditationSession.totalMinutes + duration >= 60) {
      unlockAchievement({ id: 'meditation_60', name: '60 Minutes of Meditation', xp: 100 });
    }
  }, [meditationSession, addXP, showNotification, unlockAchievement]);

  // ==================== TASK MANAGEMENT ====================
  const addTask = useCallback((title, description, priority = 'medium', dueDate = null, category = '') => {
    const newTask = {
      id: generateId(),
      title,
      description,
      priority,
      dueDate,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    
    setTasks(prev => [newTask, ...prev]);
    showNotification('Task added!', 'success');
  }, [showNotification]);

  const toggleTask = useCallback((taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed;
        if (newCompleted) {
          showNotification('Task completed! ✓', 'success');
          addXP(3);
        }
        return { ...task, completed: newCompleted, completedAt: newCompleted ? new Date().toISOString() : null };
      }
      return task;
    }));
  }, [addXP, showNotification]);
  
  const deleteTask = useCallback((taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
    showNotification('Task deleted', 'info');
  }, [showNotification]);
  
  const updateTask = useCallback((taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
    ));
    showNotification('Task updated!', 'success');
  }, [showNotification]);

  // ==================== GOAL TRACKING ====================
  const addGoal = useCallback((title, description, targetDate, targetValue = 100, milestones = []) => {
    const newGoal = {
      id: generateId(),
      title,
      description,
      targetDate,
      targetValue,
      currentValue: 0,
      milestones: Array.isArray(milestones) ? milestones.map(m => ({ ...m, completed: false })) : [],
      progress: 0,
      createdAt: new Date().toISOString(),
    };
    
    setGoals(prev => [...prev, newGoal]);
    showNotification('Goal created!', 'success');
    addXP(10);
  }, [addXP, showNotification]);
  
  const deleteGoal = useCallback((goalId) => {
    setGoals(prev => prev.filter(goal => goal.id !== goalId));
    showNotification('Goal deleted', 'info');
  }, [showNotification]);
  
  const updateGoalProgress = useCallback((goalId, newValue) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const targetValue = goal.targetValue || 100;
        const progress = Math.min(100, Math.floor((newValue / targetValue) * 100));
        const completed = progress >= 100;
        if (completed && !goal.completed) {
          showNotification('🎉 Goal completed! Amazing work!', 'success');
          addXP(50);
        }
        return { ...goal, currentValue: newValue, progress, completed };
      }
      return goal;
    }));
  }, [addXP, showNotification]);

  // ==================== SCREEN TIME TRACKING ====================
  const startScreenTimeTracking = useCallback(() => {
    if (screenTimeTimerRef.current) return;
    
    screenTimeTimerRef.current = setInterval(() => {
      setScreenTimeData(prev => ({
        ...prev,
        todayMinutes: prev.todayMinutes + 1,
      }));
      
      // Alert when approaching daily limit
      if (screenTimeData.todayMinutes + 1 === screenTimeData.dailyLimit - 15) {
        showNotification('15 minutes until screen time limit! ⏰', 'warning');
      }
    }, 60000); // Every minute
  }, [screenTimeData, showNotification]);

  // ==================== SMART ANALYTICS ====================
  const [analyticsData, setAnalyticsData] = useState(null);
  const [showAnalyticsDashboard, setShowAnalyticsDashboard] = useState(false);
  
  const generateAnalytics = useCallback(async () => {
    showNotification('📊 Generating advanced analytics...', 'info');
    
    // Prepare comprehensive user context
    const userContext = {
      moodHistory,
      fitnessData,
      sleepData,
      nutritionData,
      tasks,
      habits,
      goals,
      medications,
      events,
      notes,
      user
    };
    
    // Calculate wellness scores
    const wellnessScores = calculateWellnessScore(userContext);
    
    // Analyze trends
    const trends = analyzeTrends(userContext);
    
    // Generate predictions
    const predictions = getPredictions(userContext);
    
    // Get smart recommendations
    const recommendations = getSmartRecommendations(userContext);
    
    const analytics = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      wellnessScores,
      trends,
      predictions,
      recommendations,
      summary: {
        totalScore: wellnessScores.total,
        activeTrends: trends.length,
        upcomingMilestones: predictions.length,
        actionItems: recommendations.length
      }
    };
    
    setAnalyticsData(analytics);
    saveToStorage(STORAGE_KEYS.ANALYTICS, analytics);
    setShowAnalyticsDashboard(true);
    
    showNotification(`✨ Analytics ready! Overall Score: ${wellnessScores.total}/110`, 'success');
    addXP(30);
    
    // Unlock achievement for using analytics
    unlockAchievement({ 
      id: 'analytics_pro', 
      name: 'Data-Driven', 
      description: 'Used advanced analytics to track your wellness',
      xp: 50 
    });
  }, [moodHistory, fitnessData, sleepData, nutritionData, tasks, habits, goals, medications, events, notes, user, addXP, showNotification, unlockAchievement]);

  // ==================== NOTE TAKING ====================
  const addNote = useCallback((title, content, category = 'general') => {
    if (!title || !content) {
      showNotification('Title and content are required', 'error');
      return;
    }
    const newNote = {
      id: generateId(),
      title,
      content,
      category,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setNotes(prev => [newNote, ...prev]);
    showNotification('Note saved!', 'success');
    addXP(2);
  }, [addXP, showNotification]);
  
  const deleteNote = useCallback((noteId) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    showNotification('Note deleted', 'info');
  }, [showNotification]);
  
  const updateNote = useCallback((noteId, title, content) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, title, content, updatedAt: new Date().toISOString() }
        : note
    ));
    showNotification('Note updated!', 'success');
  }, [showNotification]);

  const getNewAffirmation = useCallback(() => {
    const categoryAffirmations = affirmationsData[currentCategory];
    let newAff;
    do {
      newAff = getRandomItem(categoryAffirmations);
    } while (newAff === currentAffirmation && categoryAffirmations.length > 1);
    setCurrentAffirmation(newAff);
    addXP(1);
  }, [currentCategory, currentAffirmation, addXP]);

  const toggleFavoriteAffirmation = useCallback(() => {
    setFavorites(prev => {
      if (prev.affirmations.includes(currentAffirmation)) {
        return { ...prev, affirmations: prev.affirmations.filter(a => a !== currentAffirmation) };
      } else {
        addXP(2);
        return { ...prev, affirmations: [...prev.affirmations, currentAffirmation] };
      }
    });
  }, [currentAffirmation, addXP]);

  const getNewQuote = useCallback(() => {
    let newQuote;
    do {
      newQuote = getRandomItem(quotesData);
    } while (newQuote.text === currentQuote?.text && quotesData.length > 1);
    setCurrentQuote(newQuote);
    addXP(1);
  }, [currentQuote, addXP]);

  const toggleFavoriteQuote = useCallback(() => {
    setFavorites(prev => {
      if (prev.quotes.find(q => q.text === currentQuote.text)) {
        return { ...prev, quotes: prev.quotes.filter(q => q.text !== currentQuote.text) };
      } else {
        addXP(2);
        return { ...prev, quotes: [...prev.quotes, currentQuote] };
      }
    });
  }, [currentQuote, addXP]);

  const saveJournalEntry = useCallback(() => {
    if (currentJournalText.trim()) {
      const newEntry = {
        id: Date.now(),
        text: currentJournalText,
        prompt: selectedPrompt,
        date: new Date().toISOString(),
        mood: journalMood || todayMood,
        wordCount: currentJournalText.trim().split(/\s+/).length
      };
      setJournalEntries(prev => [newEntry, ...prev]);
      setCurrentJournalText('');
      setJournalMood(null);
      setSelectedPrompt(getRandomItem(journalPrompts));
      addXP(10);
      setProgress(p => ({ ...p, totalSessions: p.totalSessions + 1 }));
      showNotification('Journal entry saved!', 'success');
    }
  }, [currentJournalText, selectedPrompt, journalMood, todayMood, addXP, showNotification]);

  const logMood = useCallback((mood) => {
    const moodEntry = {
      ...mood,
      date: new Date().toISOString()
    };
    setTodayMood(mood);
    setMoodHistory(prev => [moodEntry, ...prev]);
    addXP(5);
    showNotification('Mood logged!', 'success');
  }, [addXP, showNotification]);

  const startChallenge = useCallback((challenge) => {
    setActiveChallenge(challenge);
    setChallengeProgress(0);
    setShowModal(null);
    showNotification(`Started: ${challenge.name}!`, 'success');
  }, [showNotification]);

  const completeChallengeDay = useCallback(() => {
    if (activeChallenge) {
      const newProgress = challengeProgress + 1;
      setChallengeProgress(newProgress);
      addXP(5);
      
      if (newProgress >= activeChallenge.days) {
        addXP(activeChallenge.reward);
        setProgress(p => ({
          ...p,
          completedChallenges: [...p.completedChallenges, activeChallenge.id]
        }));
        showNotification(`Challenge Complete! +${activeChallenge.reward} XP`, 'success');
        setActiveChallenge(null);
        setChallengeProgress(0);
      }
    }
  }, [activeChallenge, challengeProgress, addXP, showNotification]);

  const handleAuth = useCallback(async (isSignup = false) => {
    if (!authEmail || !authPassword) {
      showNotification('Please fill in all fields', 'error');
      return;
    }
    
    if (isSignup && !authName) {
      showNotification('Please enter your name', 'error');
      return;
    }
    
    setAuthLoading(true);
    
    try {
      let result;
      
      if (isSignup) {
        // Firebase signup
        result = await authService.signUpWithEmail(authEmail, authPassword, authName);
      } else {
        // Firebase login
        result = await authService.signInWithEmail(authEmail, authPassword);
      }
      
      if (result.success) {
        const fbUser = result.user;
        setFirebaseUser(fbUser);
        
        // Try to load cloud data
        if (fbUser) {
          try {
            const cloudData = await dbService.getDataFromCloud(fbUser.uid);
            if (cloudData) {
              // Merge cloud data with local data
              if (cloudData.user) setUser(prev => ({ ...prev, ...cloudData.user }));
              if (cloudData.habits) setHabits(cloudData.habits);
              if (cloudData.goals) setGoals(cloudData.goals);
              if (cloudData.tasks) setTasks(cloudData.tasks);
              if (cloudData.journalEntries) setJournalEntries(cloudData.journalEntries);
              if (cloudData.moodHistory) setMoodHistory(cloudData.moodHistory);
              if (cloudData.fitnessData) setFitnessData(prev => ({ ...prev, ...cloudData.fitnessData }));
              if (cloudData.nutritionData) setNutritionData(prev => ({ ...prev, ...cloudData.nutritionData }));
              if (cloudData.sleepData) setSleepData(prev => ({ ...prev, ...cloudData.sleepData }));
              setLastSyncTime(new Date());
              setSyncStatus('synced');
            }
          } catch (syncError) {
            console.log('Cloud data load failed, using local data:', syncError);
          }
        }
        
        const newUser = {
          name: fbUser?.displayName || authName || authEmail.split('@')[0],
          email: fbUser?.email || authEmail,
          avatar: fbUser?.photoURL || '',
          level: 1,
          xp: 0,
          totalXp: 100,
          streak: 1,
          longestStreak: 1,
          joinDate: new Date().toISOString(),
          isPremium: false,
          selectedGoals: [],
          uid: fbUser?.uid
        };
        
        setUser(prev => ({ ...prev, ...newUser }));
        setIsLoggedIn(true);
        setScreen(isSignup ? 'onboarding' : 'main');
        showNotification(isSignup ? 'Account created! Welcome to Lumina! ✨' : 'Welcome back! ✨', 'success');
      } else {
        showNotification(result.error || 'Authentication failed', 'error');
      }
    } catch (error) {
      console.error('Auth error:', error);
      showNotification(error.message || 'Authentication failed', 'error');
    } finally {
      setAuthLoading(false);
    }
  }, [authEmail, authPassword, authName, showNotification]);

  // Google Sign In handler
  const handleGoogleSignIn = useCallback(async () => {
    setAuthLoading(true);
    try {
      const result = await authService.signInWithGoogle();
      if (result.success) {
        const fbUser = result.user;
        setFirebaseUser(fbUser);
        
        // Load cloud data
        try {
          const cloudData = await dbService.getDataFromCloud(fbUser.uid);
          if (cloudData) {
            if (cloudData.user) setUser(prev => ({ ...prev, ...cloudData.user }));
            if (cloudData.habits) setHabits(cloudData.habits);
            if (cloudData.goals) setGoals(cloudData.goals);
            if (cloudData.tasks) setTasks(cloudData.tasks);
            setLastSyncTime(new Date());
            setSyncStatus('synced');
          }
        } catch (syncError) {
          console.log('Cloud data load failed:', syncError);
        }
        
        const newUser = {
          name: fbUser.displayName || 'User',
          email: fbUser.email,
          avatar: fbUser.photoURL || '',
          level: 1,
          xp: 0,
          totalXp: 100,
          streak: 1,
          longestStreak: 1,
          joinDate: new Date().toISOString(),
          isPremium: false,
          selectedGoals: [],
          uid: fbUser.uid
        };
        
        setUser(prev => ({ ...prev, ...newUser }));
        setIsLoggedIn(true);
        setScreen('main');
        showNotification(`Welcome, ${fbUser.displayName || 'User'}! ✨`, 'success');
      } else {
        showNotification(result.error || 'Google sign-in failed', 'error');
      }
    } catch (error) {
      console.error('Google sign-in error:', error);
      showNotification('Google sign-in failed', 'error');
    } finally {
      setAuthLoading(false);
    }
  }, [showNotification]);

  // Password reset handler
  const handlePasswordReset = useCallback(async () => {
    if (!authEmail) {
      showNotification('Please enter your email', 'error');
      return;
    }
    
    setAuthLoading(true);
    try {
      const result = await authService.resetPassword(authEmail);
      if (result.success) {
        showNotification('Password reset email sent! Check your inbox.', 'success');
        setAuthMode('login');
      } else {
        showNotification(result.error || 'Failed to send reset email', 'error');
      }
    } catch (error) {
      showNotification('Failed to send reset email', 'error');
    } finally {
      setAuthLoading(false);
    }
  }, [authEmail, showNotification]);

  // Sync data to cloud
  const syncToCloud = useCallback(async () => {
    if (!firebaseUser || !settings.dataSync || !isOnline) return;
    
    setSyncStatus('syncing');
    try {
      const dataToSync = {
        user: { ...user, uid: firebaseUser.uid },
        habits,
        goals,
        tasks,
        journalEntries,
        moodHistory,
        fitnessData,
        nutritionData,
        sleepData,
        settings,
        favorites,
        progress,
      };
      
      await dbService.syncDataToCloud(firebaseUser.uid, dataToSync);
      setLastSyncTime(new Date());
      setSyncStatus('synced');
      setPendingChanges(0);
    } catch (error) {
      console.error('Sync error:', error);
      setSyncStatus('error');
    }
  }, [firebaseUser, settings.dataSync, isOnline, user, habits, goals, tasks, journalEntries, moodHistory, fitnessData, nutritionData, sleepData, settings, favorites, progress]);

  // Online/Offline detection (must be after syncToCloud is defined)
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      showNotification('Back online! Syncing data...', 'success');
      if (firebaseUser && settings.dataSync) {
        syncToCloud();
      }
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      showNotification('You are offline. Changes will sync when reconnected.', 'info');
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncToCloud, firebaseUser, settings.dataSync, showNotification]);

  // Auto-sync on data changes (debounced)
  useEffect(() => {
    if (!firebaseUser || !settings.dataSync || !isOnline) return;
    
    setPendingChanges(prev => prev + 1);
    
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
    }
    
    syncTimerRef.current = setTimeout(() => {
      syncToCloud();
    }, 30000); // Sync every 30 seconds of inactivity
    
    return () => {
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
      }
    };
  }, [habits, goals, tasks, journalEntries, moodHistory, fitnessData, nutritionData, sleepData, firebaseUser, settings.dataSync, isOnline, syncToCloud]);

  // Export all data
  const exportAllData = useCallback(() => {
    const allData = {
      exportDate: new Date().toISOString(),
      version: '1.0.0',
      user,
      habits,
      goals,
      tasks,
      journalEntries,
      moodHistory,
      fitnessData,
      nutritionData,
      sleepData,
      settings,
      favorites,
      progress,
      notes,
      events: appointments,
    };
    
    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumina-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Data exported successfully!', 'success');
  }, [user, habits, goals, tasks, journalEntries, moodHistory, fitnessData, nutritionData, sleepData, settings, favorites, progress, notes, appointments, showNotification]);

  // Import data from backup
  const importData = useCallback((event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (data.user) setUser(prev => ({ ...prev, ...data.user }));
        if (data.habits) setHabits(data.habits);
        if (data.goals) setGoals(data.goals);
        if (data.tasks) setTasks(data.tasks);
        if (data.journalEntries) setJournalEntries(data.journalEntries);
        if (data.moodHistory) setMoodHistory(data.moodHistory);
        if (data.fitnessData) setFitnessData(prev => ({ ...prev, ...data.fitnessData }));
        if (data.nutritionData) setNutritionData(prev => ({ ...prev, ...data.nutritionData }));
        if (data.sleepData) setSleepData(prev => ({ ...prev, ...data.sleepData }));
        if (data.settings) setSettings(prev => ({ ...prev, ...data.settings }));
        if (data.favorites) setFavorites(data.favorites);
        if (data.progress) setProgress(prev => ({ ...prev, ...data.progress }));
        
        showNotification('Data imported successfully!', 'success');
      } catch (error) {
        showNotification('Invalid backup file', 'error');
      }
    };
    reader.readAsText(file);
  }, [showNotification]);

  const handleLogout = useCallback(async () => {
    setAuthLoading(true);
    try {
      // Sync before logout
      if (firebaseUser && settings.dataSync && isOnline) {
        await syncToCloud();
      }
      
      await authService.logOut();
      setFirebaseUser(null);
      setIsLoggedIn(false);
      setScreen('auth');
      setAuthEmail('');
      setAuthPassword('');
      setAuthName('');
      setSyncStatus('idle');
      localStorage.removeItem(STORAGE_KEYS.USER);
      showNotification('Logged out successfully', 'info');
    } catch (error) {
      console.error('Logout error:', error);
      showNotification('Logout failed', 'error');
    } finally {
      setAuthLoading(false);
    }
  }, [firebaseUser, settings.dataSync, isOnline, syncToCloud, showNotification]);

  const NotificationBanner = () => {
    if (!notification) return null;
    
    const bgColor = notification.type === 'success' ? theme.success 
      : notification.type === 'error' ? theme.error 
      : theme.primary;
    
    return (
      <div style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: bgColor,
        color: 'white',
        padding: '12px 24px',
        borderRadius: '12px',
        zIndex: 2000,
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        animation: 'slideDown 0.3s ease',
      }}>
        {notification.type === 'success' && <Check size={18} />}
        {notification.type === 'error' && <AlertCircle size={18} />}
        {notification.message}
      </div>
    );
  };

  // Sync Status Indicator Component
  const SyncStatusIndicator = () => {
    if (!firebaseUser || !settings.dataSync) return null;
    
    const getStatusInfo = () => {
      if (!isOnline) return { icon: <CloudOff size={14} />, text: 'Offline', color: theme.warning };
      switch (syncStatus) {
        case 'syncing': return { icon: <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />, text: 'Syncing...', color: theme.primary };
        case 'synced': return { icon: <Cloud size={14} />, text: 'Synced', color: theme.success };
        case 'error': return { icon: <AlertCircle size={14} />, text: 'Sync error', color: theme.error };
        default: return { icon: <Cloud size={14} />, text: pendingChanges > 0 ? `${pendingChanges} pending` : 'Ready', color: theme.textMuted };
      }
    };
    
    const status = getStatusInfo();
    
    return (
      <div style={{
        position: 'fixed',
        top: '12px',
        right: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        background: theme.bgCard,
        borderRadius: '20px',
        border: `1px solid ${theme.border}`,
        fontSize: '12px',
        color: status.color,
        zIndex: 1500,
        backdropFilter: 'blur(10px)',
      }}>
        {status.icon}
        <span>{status.text}</span>
      </div>
    );
  };

  // Offline Banner
  const OfflineBanner = () => {
    if (isOnline) return null;
    
    return (
      <div style={{
        position: 'fixed',
        bottom: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: theme.warning,
        color: 'white',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '13px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: 1500,
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      }}>
        <CloudOff size={16} />
        You're offline - changes will sync when reconnected
      </div>
    );
  };

  // AUTH SCREEN
  if (screen === 'auth') {
    return (
      <div style={{
        ...styles.container,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        padding: '40px 24px',
        maxWidth: '480px',
        margin: '0 auto',
      }}>
        <NotificationBanner />
        
        <div style={{ textAlign: 'center', marginTop: '40px', marginBottom: '40px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: theme.primaryGradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 10px 40px rgba(139, 92, 246, 0.3)',
          }}>
            <Sparkles size={40} color="white" />
          </div>
          <h1 style={{
            fontSize: '36px',
            fontWeight: '800',
            background: theme.primaryGradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px',
          }}>
            Lumina
          </h1>
          <p style={{ color: theme.textSecondary, fontSize: '16px' }}>
            Illuminate your path to wellness ✨
          </p>
        </div>

        <div style={{ flex: 1 }}>
          {authMode === 'login' && (
            <>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', textAlign: 'center' }}>
                Welcome Back
              </h2>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ position: 'relative' }}>
                  <Mail size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ position: 'relative' }}>
                  <Lock size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px', paddingRight: '48px' }}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: theme.textMuted,
                    }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                onClick={() => setAuthMode('forgot')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: theme.primary,
                  fontSize: '14px',
                  cursor: 'pointer',
                  marginBottom: '24px',
                  display: 'block',
                  marginLeft: 'auto',
                }}
              >
                Forgot password?
              </button>

              <button
                onClick={() => handleAuth(false)}
                disabled={authLoading}
                style={{ 
                  ...styles.button, 
                  width: '100%', 
                  marginBottom: '16px',
                  opacity: authLoading ? 0.7 : 1,
                  cursor: authLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {authLoading ? (
                  <>
                    <Loader2 size={20} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              {/* Divider */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
              }}>
                <div style={{ flex: 1, height: '1px', background: theme.border }} />
                <span style={{ color: theme.textMuted, fontSize: '14px' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: theme.border }} />
              </div>

              {/* Google Sign In */}
              <button
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                style={{
                  ...styles.buttonSecondary,
                  width: '100%',
                  marginBottom: '24px',
                  opacity: authLoading ? 0.7 : 1,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <p style={{ textAlign: 'center', color: theme.textSecondary, fontSize: '15px' }}>
                Don't have an account?{' '}
                <button
                  onClick={() => setAuthMode('signup')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.primary,
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '15px',
                  }}
                >
                  Sign Up
                </button>
              </p>
            </>
          )}

          {authMode === 'signup' && (
            <>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', textAlign: 'center' }}>
                Create Account
              </h2>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ position: 'relative' }}>
                  <User size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type="text"
                    placeholder="Full name"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ position: 'relative' }}>
                  <Mail size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ position: 'relative' }}>
                  <Lock size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px', paddingRight: '48px' }}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: theme.textMuted,
                    }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                onClick={() => handleAuth(true)}
                style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
              >
                Create Account
                <ArrowRight size={20} />
              </button>

              <p style={{ textAlign: 'center', color: theme.textMuted, fontSize: '13px', marginBottom: '16px' }}>
                By signing up, you agree to our{' '}
                <span style={{ color: theme.primary }}>Terms of Service</span> and{' '}
                <span style={{ color: theme.primary }}>Privacy Policy</span>
              </p>

              <p style={{ textAlign: 'center', color: theme.textSecondary, fontSize: '15px' }}>
                Already have an account?{' '}
                <button
                  onClick={() => setAuthMode('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.primary,
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '15px',
                  }}
                >
                  Sign In
                </button>
              </p>
            </>
          )}

          {authMode === 'forgot' && (
            <>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px', textAlign: 'center' }}>
                Reset Password
              </h2>
              <p style={{ color: theme.textSecondary, marginBottom: '24px', textAlign: 'center' }}>
                Enter your email and we'll send you a reset link
              </p>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ position: 'relative' }}>
                  <Mail size={20} style={{ 
                    position: 'absolute', 
                    left: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: theme.textMuted 
                  }} />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    style={{ ...styles.input, paddingLeft: '48px' }}
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  showNotification('Reset link sent to your email', 'success');
                  setAuthMode('login');
                }}
                style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
              >
                Send Reset Link
                <ArrowRight size={20} />
              </button>

              <button
                onClick={() => setAuthMode('login')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: theme.textSecondary,
                  fontSize: '15px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                }}
              >
                ← Back to Sign In
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // ONBOARDING SCREEN
  if (screen === 'onboarding') {
    const goals = [
      { id: 'confidence', label: 'Build Confidence', icon: '💪', color: '#8b5cf6' },
      { id: 'stress', label: 'Reduce Stress', icon: '🧘', color: '#22c55e' },
      { id: 'gratitude', label: 'Practice Gratitude', icon: '🙏', color: '#f59e0b' },
      { id: 'sleep', label: 'Better Sleep', icon: '🌙', color: '#6366f1' },
      { id: 'focus', label: 'Improve Focus', icon: '🎯', color: '#ef4444' },
      { id: 'happiness', label: 'Find Happiness', icon: '😊', color: '#ec4899' },
      { id: 'anxiety', label: 'Manage Anxiety', icon: '🌊', color: '#06b6d4' },
      { id: 'motivation', label: 'Stay Motivated', icon: '🔥', color: '#f97316' },
    ];

    return (
      <div style={{
        ...styles.container,
        padding: '40px 24px',
        maxWidth: '480px',
        margin: '0 auto',
      }}>
        <NotificationBanner />
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              width: i === 1 ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === 1 ? theme.primary : theme.border,
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>
          Hi {user.name || 'there'}! 👋
        </h1>
        <p style={{ color: theme.textSecondary, marginBottom: '32px', fontSize: '16px' }}>
          What brings you to Lumina today?
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '32px' }}>
          {goals.map(goal => (
            <button
              key={goal.id}
              onClick={() => {
                setUser(prev => {
                  const goals = prev.selectedGoals || [];
                  if (goals.includes(goal.id)) {
                    return { ...prev, selectedGoals: goals.filter(g => g !== goal.id) };
                  }
                  return { ...prev, selectedGoals: [...goals, goal.id] };
                });
              }}
              style={{
                ...styles.card,
                cursor: 'pointer',
                border: (user.selectedGoals || []).includes(goal.id) 
                  ? `2px solid ${goal.color}` 
                  : `1px solid ${theme.border}`,
                background: (user.selectedGoals || []).includes(goal.id) 
                  ? `${goal.color}15` 
                  : theme.bgCard,
                textAlign: 'center',
                padding: '20px 16px',
                transition: 'all 0.3s ease',
              }}
            >
              <span style={{ fontSize: '36px', display: 'block', marginBottom: '8px' }}>{goal.icon}</span>
              <p style={{ fontSize: '14px', fontWeight: '600', color: theme.text }}>{goal.label}</p>
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => {
            if ((user.selectedGoals || []).length > 0) {
              setScreen('main');
              showNotification('Let\'s begin your journey!', 'success');
            }
          }} 
          style={{
            ...styles.button,
            width: '100%',
            opacity: (user.selectedGoals || []).length > 0 ? 1 : 0.5,
            pointerEvents: (user.selectedGoals || []).length > 0 ? 'auto' : 'none',
          }}
        >
          Continue
          <ChevronRight size={20} />
        </button>

        <p style={{ textAlign: 'center', color: theme.textMuted, fontSize: '13px', marginTop: '16px' }}>
          Select at least one goal to continue
        </p>
      </div>
    );
  }

  // HOME TAB - Enhanced Dashboard
  const HomeContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      {/* Header with comprehensive stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <p style={{ color: theme.textMuted, fontSize: '14px', marginBottom: '4px' }}>
            {getGreeting()}
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: '700', color: theme.text }}>
            {user.name || 'Friend'} ✨
          </h1>
          {weatherData && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <CloudSun size={16} color={theme.warning} />
              <span style={{ fontSize: '13px', color: theme.textSecondary }}>
                {weatherData.temp}°C • {weatherData.condition}
              </span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: theme.primaryGradient,
            borderRadius: '12px',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Crown size={16} color="white" />
            <span style={{ color: 'white', fontWeight: '700', fontSize: '14px' }}>Lv.{user.level}</span>
          </div>
          <button 
            onClick={() => setShowModal('notifications')}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              background: theme.bgCard,
              border: `1px solid ${theme.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: theme.text,
              position: 'relative',
            }}
          >
            <Bell size={20} />
            {analyticsData && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: theme.error,
              }} />
            )}
          </button>
        </div>
      </div>

      {/* Permissions Setup Card */}
      {Object.values(permissions).filter(p => p).length < 3 && (
        <div style={{ 
          ...styles.card, 
          marginBottom: '16px', 
          background: `linear-gradient(135deg, ${theme.primary}15, ${theme.secondary}15)`,
          borderColor: `${theme.primary}30`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Lock size={20} color={theme.primary} />
            <div>
              <p style={{ fontWeight: '600', color: theme.text }}>Setup Permissions</p>
              <p style={{ fontSize: '13px', color: theme.textMuted }}>
                Enable features for the best experience
              </p>
            </div>
          </div>
          <button 
            onClick={() => setShowModal('permissions')}
            style={{ ...styles.button, width: '100%' }}
          >
            <Settings size={18} />
            Manage Permissions
          </button>
        </div>
      )}

      <div style={{ ...styles.card, marginBottom: '16px', background: `linear-gradient(135deg, ${theme.primary}20, ${theme.secondary}20)` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={20} color={theme.warning} />
            <span style={{ fontWeight: '600', color: theme.text }}>Level Progress</span>
          </div>
          <span style={{ fontSize: '14px', color: theme.textSecondary }}>{user.xp}/{user.totalXp} XP</span>
        </div>
        <div style={styles.progressBar}>
          <div style={styles.progressFill((user.xp / user.totalXp) * 100)} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px' }}>
        <div style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '4px' }}>
            <Flame size={18} color={theme.warning} />
            <span style={{ fontSize: '22px', fontWeight: '700', color: theme.warning }}>{user.streak}</span>
          </div>
          <p style={{ fontSize: '12px', color: theme.textMuted }}>Day Streak</p>
        </div>
        <div style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '4px' }}>
            <Footprints size={18} color={theme.success} />
            <span style={{ fontSize: '22px', fontWeight: '700', color: theme.success }}>{fitnessData.todaySteps}</span>
          </div>
          <p style={{ fontSize: '12px', color: theme.textMuted }}>Steps Today</p>
        </div>
        <div style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '4px' }}>
            <Droplet size={18} color={theme.secondary} />
            <span style={{ fontSize: '22px', fontWeight: '700', color: theme.secondary }}>
              {nutritionData.todayWater}/{nutritionData.targetWater}
            </span>
          </div>
          <p style={{ fontSize: '12px', color: theme.textMuted }}>Water Intake</p>
        </div>
      </div>

      {/* Fitness Quick Stats */}
      {permissions.motion && (
        <div style={{ ...styles.card, marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={20} color={theme.success} />
              <span style={{ fontWeight: '600', color: theme.text }}>Today's Activity</span>
            </div>
            <button
              onClick={() => setShowModal('fitness-tracker')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: theme.primary, 
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              View All →
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '18px', fontWeight: '700', color: theme.text }}>
                {fitnessData.todayCalories}
              </p>
              <p style={{ fontSize: '11px', color: theme.textMuted }}>Calories Burned</p>
            </div>
            <div>
              <p style={{ fontSize: '18px', fontWeight: '700', color: theme.text }}>
                {fitnessData.todayDistance.toFixed(1)} km
              </p>
              <p style={{ fontSize: '11px', color: theme.textMuted }}>Distance</p>
            </div>
            <div>
              <p style={{ fontSize: '18px', fontWeight: '700', color: theme.text }}>
                {fitnessData.todayActiveMinutes}
              </p>
              <p style={{ fontSize: '11px', color: theme.textMuted }}>Active Minutes</p>
            </div>
          </div>
          <div style={{ ...styles.progressBar, marginTop: '12px' }}>
            <div style={styles.progressFill((fitnessData.todaySteps / fitnessData.targetSteps) * 100, theme.success)} />
          </div>
          <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '6px' }}>
            {Math.round((fitnessData.todaySteps / fitnessData.targetSteps) * 100)}% of step goal
          </p>
        </div>
      )}

      {/* Nutrition Overview */}
      <div style={{ ...styles.card, marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Apple size={20} color={theme.error} />
            <span style={{ fontWeight: '600', color: theme.text }}>Nutrition</span>
          </div>
          <button
            onClick={() => setShowModal('nutrition-tracker')}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: theme.primary, 
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
            }}
          >
            Log Meal →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '12px' }}>
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={logWater}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '12px',
                border: 'none',
                background: nutritionData.todayWater >= nutritionData.targetWater 
                  ? `${theme.secondary}30` 
                  : theme.bgCard,
                cursor: 'pointer',
              }}
            >
              <Droplet size={20} color={theme.secondary} style={{ margin: '0 auto' }} />
            </button>
            <p style={{ fontSize: '10px', color: theme.textMuted, marginTop: '4px' }}>Water</p>
          </div>
          {MEAL_TYPES.slice(0, 3).map(meal => (
            <div key={meal.id} style={{ textAlign: 'center' }}>
              <button
                onClick={() => {
                  setTempData({ mealType: meal.id });
                  setShowModal('add-meal');
                }}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '12px',
                  border: 'none',
                  background: theme.bgCard,
                  cursor: 'pointer',
                }}
              >
                {meal.icon}
              </button>
              <p style={{ fontSize: '10px', color: theme.textMuted, marginTop: '4px' }}>{meal.name}</p>
            </div>
          ))}
        </div>
        <div style={styles.progressBar}>
          <div style={styles.progressFill((nutritionData.todayCalories / nutritionData.targetCalories) * 100, theme.warning)} />
        </div>
        <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '6px' }}>
          {nutritionData.todayCalories} / {nutritionData.targetCalories} cal
        </p>
      </div>

      {/* Habits Today */}
      {habits.length > 0 && (
        <div style={{ ...styles.card, marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target size={20} color={theme.primary} />
              <span style={{ fontWeight: '600', color: theme.text }}>Today's Habits</span>
            </div>
            <button
              onClick={() => setShowModal('habit-tracker')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: theme.primary, 
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              View All →
            </button>
          </div>
          {habits.slice(0, 3).map(habit => {
            const today = new Date().toISOString().split('T')[0];
            const todayCompletions = habit.completions.filter(c => c.startsWith(today)).length;
            const isComplete = todayCompletions >= habit.targetTimes;
            
            return (
              <div key={habit.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: `1px solid ${theme.border}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    onClick={() => completeHabit(habit.id)}
                    disabled={isComplete}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      border: `2px solid ${isComplete ? theme.success : theme.border}`,
                      background: isComplete ? theme.success : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isComplete ? 'default' : 'pointer',
                    }}
                  >
                    {isComplete && <Check size={16} color="white" />}
                  </button>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '500', color: theme.text }}>{habit.name}</p>
                    <p style={{ fontSize: '11px', color: theme.textMuted }}>
                      {todayCompletions}/{habit.targetTimes} • {habit.streak} day streak
                    </p>
                  </div>
                </div>
                <Flame size={16} color={habit.streak > 0 ? theme.warning : theme.textMuted} />
              </div>
            );
          })}
        </div>
      )}

      {/* Tasks Overview */}
      {tasks.filter(t => !t.completed).length > 0 && (
        <div style={{ ...styles.card, marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <List size={20} color={theme.secondary} />
              <span style={{ fontWeight: '600', color: theme.text }}>
                Tasks ({tasks.filter(t => !t.completed).length})
              </span>
            </div>
            <button
              onClick={() => setShowModal('task-manager')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: theme.primary, 
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              View All →
            </button>
          </div>
          {tasks.filter(t => !t.completed).slice(0, 3).map(task => (
            <div key={task.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 0',
              borderBottom: `1px solid ${theme.border}`,
            }}>
              <button
                onClick={() => toggleTask(task.id)}
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: `2px solid ${theme.border}`,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', color: theme.text }}>{task.title}</p>
                {task.dueDate && (
                  <p style={{ fontSize: '11px', color: theme.textMuted }}>
                    Due: {formatDate(task.dueDate)}
                  </p>
                )}
              </div>
              <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: TASK_PRIORITIES.find(p => p.id === task.priority)?.color || theme.textMuted,
              }} />
            </div>
          ))}
        </div>
      )}

      <div style={{ ...styles.card, marginBottom: '16px', background: `${theme.success}10`, borderColor: `${theme.success}30` }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: theme.success,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Leaf size={20} color="white" />
          </div>
          <div>
            <p style={{ fontWeight: '600', marginBottom: '4px', color: theme.text }}>Daily Tip</p>
            <p style={{ fontSize: '14px', color: theme.textSecondary, lineHeight: '1.5' }}>{dailyTip}</p>
          </div>
        </div>
      </div>

      {!todayMood && (
        <div style={{ ...styles.cardGlow, marginBottom: '16px' }}>
          <p style={{ fontWeight: '600', marginBottom: '16px', color: theme.text }}>
            How are you feeling right now?
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {moodOptions.slice(0, 6).map(mood => (
              <button
                key={mood.label}
                onClick={() => logMood(mood)}
                style={{
                  padding: '10px 14px',
                  borderRadius: '24px',
                  border: `1px solid ${theme.border}`,
                  background: theme.bgCard,
                  color: theme.text,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '18px' }}>{mood.emoji}</span>
                <span style={{ fontSize: '13px', fontWeight: '500' }}>{mood.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ ...styles.cardGlow, marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color={theme.primary} />
            <span style={{ fontWeight: '600', color: theme.text }}>Today's Affirmation</span>
          </div>
          <select
            value={currentCategory}
            onChange={(e) => {
              setCurrentCategory(e.target.value);
              setCurrentAffirmation(getRandomItem(affirmationsData[e.target.value]));
            }}
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              border: `1px solid ${theme.border}`,
              background: theme.bgCard,
              color: theme.text,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            {Object.keys(affirmationsData).map(cat => (
              <option key={cat} value={cat} style={{ background: theme.bgSecondary }}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <p style={{ 
          fontSize: '20px', 
          lineHeight: '1.6', 
          marginBottom: '20px', 
          color: theme.text,
          fontWeight: '500',
        }}>
          "{currentAffirmation}"
        </p>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={toggleFavoriteAffirmation} 
            style={{
              ...styles.buttonSecondary,
              flex: 1,
              padding: '12px',
            }}
          >
            <Heart 
              size={20} 
              fill={favorites.affirmations.includes(currentAffirmation) ? theme.pink : 'none'} 
              color={theme.pink} 
            />
          </button>
          <button 
            onClick={getNewAffirmation} 
            style={{
              ...styles.button,
              flex: 2,
            }}
          >
            <RefreshCw size={18} />
            New Affirmation
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontWeight: '600', marginBottom: '12px', color: theme.text }}>Quick Actions</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {[
            { icon: <Wind size={22} />, label: 'Breathe', color: theme.success, action: () => setShowModal('breathing') },
            { icon: <Headphones size={22} />, label: 'Meditate', color: theme.primary, action: () => setShowModal('meditation') },
            { icon: <BookOpen size={22} />, label: 'Journal', color: theme.warning, action: () => setActiveTab('journal') },
            { icon: <Target size={22} />, label: 'Habits', color: theme.pink, action: () => setShowModal('habit-tracker') },
            { icon: <Activity size={22} />, label: 'Activity', color: theme.success, action: () => setShowModal('fitness-tracker') },
            { icon: <Apple size={22} />, label: 'Food', color: theme.error, action: () => setShowModal('nutrition-tracker') },
            { icon: <List size={22} />, label: 'Tasks', color: theme.secondary, action: () => setShowModal('task-manager') },
            { icon: <FileText size={22} />, label: 'Notes', color: theme.warning, action: () => setShowModal('notes') },
            { icon: <Pill size={22} />, label: 'Meds', color: '#8b5cf6', action: () => setShowModal('medications') },
            { icon: <Calendar size={22} />, label: 'Events', color: '#06b6d4', action: () => setShowModal('calendar') },
            { icon: <BarChart3 size={22} />, label: 'Analytics', color: theme.primary, action: () => generateAnalytics() },
            { icon: <Users size={22} />, label: 'Social', color: theme.pink, action: () => setShowModal('social') },
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={item.action} 
              style={{
                background: theme.bgCard,
                border: `1px solid ${theme.border}`,
                borderRadius: '16px',
                padding: '16px 8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ color: item.color }}>{item.icon}</div>
              <span style={{ fontSize: '12px', fontWeight: '500', color: theme.text }}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {currentQuote && (
        <div style={{ ...styles.card, marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <MessageCircle size={18} color={theme.warning} />
            <span style={{ fontWeight: '600', color: theme.text }}>Daily Quote</span>
          </div>
          <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '8px', color: theme.text }}>
            "{currentQuote.text}"
          </p>
          <p style={{ fontSize: '14px', color: theme.textMuted, marginBottom: '16px' }}>
            — {currentQuote.author}
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={toggleFavoriteQuote} 
              style={{ ...styles.buttonSecondary, flex: 1, padding: '10px' }}
            >
              <Bookmark 
                size={18} 
                fill={favorites.quotes.find(q => q.text === currentQuote.text) ? theme.warning : 'none'} 
                color={theme.warning} 
              />
            </button>
            <button 
              onClick={getNewQuote} 
              style={{ ...styles.buttonSecondary, flex: 1, padding: '10px' }}
            >
              <RefreshCw size={18} color={theme.textSecondary} />
            </button>
            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'Lumina Quote',
                    text: `"${currentQuote.text}" — ${currentQuote.author}`
                  });
                } else {
                  navigator.clipboard.writeText(`"${currentQuote.text}" — ${currentQuote.author}`);
                  showNotification('Quote copied to clipboard!', 'success');
                }
              }}
              style={{ ...styles.buttonSecondary, flex: 1, padding: '10px' }}
            >
              <Share2 size={18} color={theme.textSecondary} />
            </button>
          </div>
        </div>
      )}

      {/* Analytics Dashboard Preview */}
      {analyticsData && (
        <div style={{ ...styles.card, marginBottom: '16px', background: `linear-gradient(135deg, ${theme.primary}10, ${theme.secondary}10)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <BarChart3 size={20} color={theme.primary} />
            <span style={{ fontWeight: '600', color: theme.text }}>Smart Analytics</span>
            <div style={{
              marginLeft: 'auto',
              background: theme.primary,
              color: 'white',
              padding: '2px 8px',
              borderRadius: '10px',
              fontSize: '11px',
              fontWeight: '600',
            }}>
              LIVE
            </div>
          </div>
          <div style={{ background: theme.bgCard, borderRadius: '12px', padding: '14px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '13px', color: theme.textMuted }}>Wellness Score</span>
              <span style={{ fontSize: '24px', fontWeight: '700', color: theme.primary }}>{analyticsData.wellnessScores.total}/110</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '12px' }}>
              {[
                { label: 'Mental', value: analyticsData.wellnessScores.mental, color: '#8b5cf6' },
                { label: 'Physical', value: analyticsData.wellnessScores.physical, color: theme.success },
                { label: 'Productivity', value: analyticsData.wellnessScores.productivity, color: theme.secondary },
                { label: 'Health', value: analyticsData.wellnessScores.health, color: '#06b6d4' },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: '600', color: item.color }}>{Math.round(item.value)}</div>
                  <div style={{ fontSize: '10px', color: theme.textMuted }}>{item.label}</div>
                </div>
              ))}
            </div>
            {analyticsData.trends.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                {analyticsData.trends.slice(0, 3).map((trend, i) => (
                  <div key={i} style={{
                    background: `${trend.color}15`,
                    padding: '4px 10px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: trend.color,
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <span>{trend.icon}</span>
                    <span>{trend.category} {trend.percentage}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => {
              if (analyticsData) {
                setShowAnalyticsDashboard(true);
              } else {
                generateAnalytics();
              }
            }}
            style={{
              ...styles.buttonSecondary,
              width: '100%',
              padding: '10px',
            }}
          >
            View Full Dashboard →
          </button>
        </div>
      )}

      {/* Screen Time Warning */}
      {permissions.screenTime && screenTimeData.todayMinutes > screenTimeData.dailyLimit * 0.8 && (
        <div style={{ 
          ...styles.card, 
          marginBottom: '16px',
          background: `${theme.warning}15`,
          borderColor: `${theme.warning}30`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Smartphone size={24} color={theme.warning} />
            <div>
              <p style={{ fontWeight: '600', color: theme.text }}>Screen Time Alert</p>
              <p style={{ fontSize: '13px', color: theme.textMuted }}>
                You've used {screenTimeData.todayMinutes} min today. 
                {screenTimeData.todayMinutes >= screenTimeData.dailyLimit 
                  ? ' Limit reached!' 
                  : ` ${screenTimeData.dailyLimit - screenTimeData.todayMinutes} min remaining.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeChallenge && (
        <div style={{ 
          ...styles.card, 
          background: `linear-gradient(135deg, ${theme.success}15, ${theme.secondary}15)`,
          borderColor: `${theme.success}30`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>{activeChallenge.icon}</span>
              <div>
                <p style={{ fontWeight: '600', color: theme.text }}>{activeChallenge.name}</p>
                <p style={{ fontSize: '13px', color: theme.textMuted }}>{activeChallenge.description}</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: theme.success }}>
                Day {challengeProgress + 1}
              </p>
              <p style={{ fontSize: '12px', color: theme.textMuted }}>of {activeChallenge.days}</p>
            </div>
          </div>
          <div style={{ ...styles.progressBar, marginBottom: '12px' }}>
            <div style={styles.progressFill((challengeProgress / activeChallenge.days) * 100, theme.success)} />
          </div>
          <button 
            onClick={completeChallengeDay}
            style={{ ...styles.button, width: '100%', background: theme.success }}
          >
            <Check size={18} />
            Complete Today
          </button>
        </div>
      )}
    </div>
  );

  // FITNESS TAB
  const FitnessContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: theme.text }}>
        Fitness Tracker
      </h2>

      {/* Today's Stats */}
      <div style={{ ...styles.cardGlow, marginBottom: '16px' }}>
        <p style={{ fontSize: '15px', fontWeight: '600', color: theme.textMuted, marginBottom: '16px' }}>
          TODAY'S PROGRESS
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Footprints size={20} color={theme.success} />
              <span style={{ fontSize: '13px', color: theme.textMuted }}>Steps</span>
            </div>
            <p style={{ fontSize: '28px', fontWeight: '700', color: theme.success }}>
              {fitnessData.todaySteps}
            </p>
            <div style={{ ...styles.progressBar, marginTop: '8px' }}>
              <div style={styles.progressFill((fitnessData.todaySteps / fitnessData.targetSteps) * 100, theme.success)} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Flame size={20} color={theme.error} />
              <span style={{ fontSize: '13px', color: theme.textMuted }}>Calories</span>
            </div>
            <p style={{ fontSize: '28px', fontWeight: '700', color: theme.error }}>
              {fitnessData.todayCalories}
            </p>
            <div style={{ ...styles.progressBar, marginTop: '8px' }}>
              <div style={styles.progressFill((fitnessData.todayCalories / fitnessData.targetCalories) * 100, theme.error)} />
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Navigation size={20} color={theme.secondary} />
              <span style={{ fontSize: '13px', color: theme.textMuted }}>Distance</span>
            </div>
            <p style={{ fontSize: '24px', fontWeight: '700', color: theme.secondary }}>
              {fitnessData.todayDistance.toFixed(1)} <span style={{ fontSize: '14px' }}>km</span>
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Clock size={20} color={theme.warning} />
              <span style={{ fontSize: '13px', color: theme.textMuted }}>Active</span>
            </div>
            <p style={{ fontSize: '24px', fontWeight: '700', color: theme.warning }}>
              {fitnessData.todayActiveMinutes} <span style={{ fontSize: '14px' }}>min</span>
            </p>
          </div>
        </div>
      </div>

      {/* Quick Log Activity */}
      <div style={{ ...styles.card, marginBottom: '16px' }}>
        <p style={{ fontWeight: '600', marginBottom: '12px', color: theme.text }}>Log Activity</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {FITNESS_ACTIVITIES.map(activity => (
            <button
              key={activity.id}
              onClick={() => setShowModal('log-activity', activity)}
              style={{
                padding: '16px 8px',
                borderRadius: '12px',
                border: `1px solid ${theme.border}`,
                background: theme.bgCard,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <div style={{ color: activity.color }}>{activity.icon}</div>
              <span style={{ fontSize: '11px', fontWeight: '500', color: theme.text }}>
                {activity.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Activity History */}
      {fitnessData.activities.length > 0 && (
        <div>
          <p style={{ fontWeight: '600', marginBottom: '12px', color: theme.text }}>Recent Activities</p>
          {fitnessData.activities.slice(0, 5).map(activity => (
            <div key={activity.id} style={{ ...styles.card, marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>
                    {activity.name}
                  </p>
                  <p style={{ fontSize: '13px', color: theme.textMuted }}>
                    {activity.duration} min • {activity.calories} cal burned
                  </p>
                  <p style={{ fontSize: '12px', color: theme.textMuted }}>
                    {formatDate(activity.date)}
                  </p>
                </div>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: `${FITNESS_ACTIVITIES.find(a => a.id === activity.type)?.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {FITNESS_ACTIVITIES.find(a => a.id === activity.type)?.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BMI Calculator */}
      <div style={{ ...styles.card, marginTop: '16px' }}>
        <p style={{ fontWeight: '600', marginBottom: '12px', color: theme.text }}>Health Stats</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '11px', color: theme.textMuted, marginBottom: '4px' }}>Weight</p>
            <p style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>{user.weight}</p>
            <p style={{ fontSize: '11px', color: theme.textMuted }}>kg</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '11px', color: theme.textMuted, marginBottom: '4px' }}>Height</p>
            <p style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>{user.height}</p>
            <p style={{ fontSize: '11px', color: theme.textMuted }}>cm</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '11px', color: theme.textMuted, marginBottom: '4px' }}>BMI</p>
            <p style={{ fontSize: '20px', fontWeight: '700', color: theme.primary }}>
              {calculateBMI(user.weight, user.height)}
            </p>
            <p style={{ fontSize: '11px', color: theme.textMuted }}>
              {parseFloat(calculateBMI(user.weight, user.height)) < 18.5 ? 'Underweight' :
               parseFloat(calculateBMI(user.weight, user.height)) < 25 ? 'Normal' :
               parseFloat(calculateBMI(user.weight, user.height)) < 30 ? 'Overweight' : 'Obese'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // MINDFULNESS TAB (renamed from Explore)
  const MindfulnessContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: theme.text }}>Explore</h2>
      
      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ 
          position: 'absolute', 
          left: '16px', 
          top: '50%', 
          transform: 'translateY(-50%)', 
          color: theme.textMuted 
        }} />
        <input
          type="text"
          placeholder="Search affirmations, quotes, meditations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ ...styles.input, paddingLeft: '48px' }}
        />
      </div>

      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontWeight: '600', marginBottom: '14px', color: theme.text }}>Affirmation Categories</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          {Object.keys(affirmationsData).map((cat, i) => {
            const colors = [theme.primary, theme.secondary, theme.success, theme.warning, theme.pink, theme.error, '#6366f1', '#f97316'];
            return (
              <button
                key={cat}
                onClick={() => {
                  setCurrentCategory(cat);
                  setCurrentAffirmation(getRandomItem(affirmationsData[cat]));
                  setActiveTab('home');
                }}
                style={{
                  ...styles.card,
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderLeft: `4px solid ${colors[i % colors.length]}`,
                }}
              >
                <p style={{ fontWeight: '600', textTransform: 'capitalize', color: theme.text, marginBottom: '4px' }}>
                  {cat}
                </p>
                <p style={{ fontSize: '13px', color: theme.textMuted }}>
                  {affirmationsData[cat].length} affirmations
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontWeight: '600', marginBottom: '14px', color: theme.text }}>Guided Meditations</p>
        {meditationSessions.slice(0, 5).map(session => (
          <button
            key={session.id}
            onClick={() => {
              setMeditationState(prev => ({ ...prev, selectedSession: session }));
              setShowModal('meditation-player');
            }}
            style={{
              ...styles.card,
              width: '100%',
              marginBottom: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
            }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: theme.primaryGradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
            }}>
              {session.icon}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>{session.name}</p>
              <p style={{ fontSize: '13px', color: theme.textMuted }}>{session.description}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: theme.primary }}>{session.duration}</p>
              <p style={{ fontSize: '12px', color: theme.textMuted }}>min</p>
            </div>
          </button>
        ))}
      </div>

      <div>
        <p style={{ fontWeight: '600', marginBottom: '14px', color: theme.text }}>Breathing Exercises</p>
        {breathingExercises.map((exercise) => (
          <button
            key={exercise.id}
            onClick={() => {
              setBreathingState(prev => ({ ...prev, selectedExercise: exercise }));
              setShowModal('breathing');
            }}
            style={{
              ...styles.card,
              width: '100%',
              marginBottom: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
            }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: `linear-gradient(135deg, ${exercise.color}, ${exercise.color}80)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Wind size={24} color="white" />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>{exercise.name}</p>
              <p style={{ fontSize: '13px', color: theme.textMuted }}>{exercise.description}</p>
            </div>
            <ChevronRight size={20} color={theme.textMuted} />
          </button>
        ))}
      </div>
    </div>
  );

  // PRODUCTIVITY TAB
  const ProductivityContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: theme.text }}>
        Productivity
      </h2>

      {/* Quick Add */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <button
          onClick={() => setShowModal('add-task')}
          style={{ ...styles.button, flex: 1 }}
        >
          <List size={18} />
          New Task
        </button>
        <button
          onClick={() => setShowModal('add-goal')}
          style={{ ...styles.button, flex: 1, background: theme.success }}
        >
          <Target size={18} />
          New Goal
        </button>
      </div>

      {/* Tasks Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <p style={{ fontWeight: '600', color: theme.text }}>
            Tasks ({tasks.filter(t => !t.completed).length})
          </p>
          <button
            onClick={() => setTasks(prev => prev.filter(t => !t.completed))}
            style={{
              fontSize: '13px',
              color: theme.textMuted,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Clear Completed
          </button>
        </div>

        {TASK_PRIORITIES.map(priority => {
          const priorityTasks = tasks.filter(t => !t.completed && t.priority === priority.id);
          if (priorityTasks.length === 0) return null;

          return (
            <div key={priority.id} style={{ marginBottom: '16px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '8px',
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: priority.color,
                }} />
                <span style={{ fontSize: '12px', fontWeight: '600', color: theme.textMuted, textTransform: 'uppercase' }}>
                  {priority.name}
                </span>
              </div>
              {priorityTasks.map(task => (
                <div key={task.id} style={{ ...styles.card, marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button
                      onClick={() => toggleTask(task.id)}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: `2px solid ${priority.color}`,
                        background: 'transparent',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '15px', fontWeight: '500', color: theme.text, marginBottom: '4px' }}>
                        {task.title}
                      </p>
                      {task.description && (
                        <p style={{ fontSize: '13px', color: theme.textMuted, marginBottom: '4px' }}>
                          {task.description}
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: theme.textMuted }}>
                        {task.category && (
                          <span>📁 {task.category}</span>
                        )}
                        {task.dueDate && (
                          <span>📅 {formatDate(task.dueDate)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}

        {tasks.filter(t => !t.completed).length === 0 && (
          <div style={{ ...styles.card, textAlign: 'center', padding: '40px 20px' }}>
            <Check size={48} color={theme.success} style={{ marginBottom: '12px' }} />
            <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>All caught up!</p>
            <p style={{ fontSize: '14px', color: theme.textMuted }}>No pending tasks</p>
          </div>
        )}
      </div>

      {/* Goals Section */}
      <div>
        <p style={{ fontWeight: '600', marginBottom: '14px', color: theme.text }}>
          Goals ({goals.length})
        </p>
        {goals.length === 0 ? (
          <div style={{ ...styles.card, textAlign: 'center', padding: '40px 20px' }}>
            <Target size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
            <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>Set Your First Goal</p>
            <p style={{ fontSize: '14px', color: theme.textMuted, marginBottom: '16px' }}>
              Define what you want to achieve
            </p>
            <button
              onClick={() => setShowModal('add-goal')}
              style={styles.button}
            >
              <Target size={18} />
              Create Goal
            </button>
          </div>
        ) : (
          goals.map(goal => (
            <div key={goal.id} style={{ ...styles.cardGlow, marginBottom: '12px' }}>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: theme.text }}>
                    {goal.title}
                  </h3>
                  <div style={{
                    background: `${theme.primary}20`,
                    color: theme.primary,
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                  }}>
                    {goal.progress}%
                  </div>
                </div>
                <p style={{ fontSize: '14px', color: theme.textMuted, marginBottom: '8px' }}>
                  {goal.description}
                </p>
                <p style={{ fontSize: '12px', color: theme.textMuted }}>
                  🎯 Target: {formatDate(goal.targetDate, 'long')}
                </p>
              </div>
              <div style={styles.progressBar}>
                <div style={styles.progressFill(goal.progress, theme.primary)} />
              </div>
              {goal.milestones && goal.milestones.length > 0 && (
                <div style={{ marginTop: '12px' }}>
                  <p style={{ fontSize: '12px', fontWeight: '600', color: theme.textMuted, marginBottom: '8px' }}>
                    MILESTONES
                  </p>
                  {goal.milestones.map((milestone, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 0',
                      fontSize: '13px',
                    }}>
                      <div style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: `2px solid ${milestone.completed ? theme.success : theme.border}`,
                        background: milestone.completed ? theme.success : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        {milestone.completed && <Check size={10} color="white" />}
                      </div>
                      <span style={{ color: milestone.completed ? theme.textMuted : theme.text }}>
                        {milestone.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Habits Summary */}
      {habits.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <p style={{ fontWeight: '600', color: theme.text }}>Habits</p>
            <button
              onClick={() => setShowModal('habit-tracker')}
              style={{
                fontSize: '13px',
                color: theme.primary,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              View All →
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {habits.slice(0, 4).map(habit => {
              const today = new Date().toISOString().split('T')[0];
              const todayCompletions = habit.completions.filter(c => c.startsWith(today)).length;
              const isComplete = todayCompletions >= habit.targetTimes;
              
              return (
                <div key={habit.id} style={{ ...styles.card, padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: isComplete ? `${theme.success}20` : theme.bgCard,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {isComplete ? <Check size={18} color={theme.success} /> : <Clock size={18} color={theme.textMuted} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '14px', fontWeight: '600', color: theme.text }}>
                        {habit.name}
                      </p>
                      <p style={{ fontSize: '11px', color: theme.textMuted }}>
                        {habit.streak} day streak
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  // JOURNAL TAB
  const JournalContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: theme.text }}>Journal</h2>

      <div style={{ ...styles.cardGlow, marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <PenTool size={18} color={theme.primary} />
          <span style={{ fontWeight: '600', color: theme.text }}>Today's Prompt</span>
        </div>
        <p style={{ 
          fontSize: '15px', 
          color: theme.textSecondary, 
          marginBottom: '12px', 
          fontStyle: 'italic',
          lineHeight: '1.5',
        }}>
          "{selectedPrompt}"
        </p>
        <button 
          onClick={() => setSelectedPrompt(getRandomItem(journalPrompts))}
          style={{ 
            fontSize: '13px', 
            color: theme.primary, 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <RefreshCw size={14} />
          New prompt
        </button>
        
        <div style={{ marginBottom: '12px' }}>
          <p style={{ fontSize: '13px', color: theme.textMuted, marginBottom: '8px' }}>How does this make you feel?</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {moodOptions.slice(0, 5).map(mood => (
              <button
                key={mood.label}
                onClick={() => setJournalMood(mood)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '20px',
                  border: journalMood?.label === mood.label ? `2px solid ${mood.color}` : `1px solid ${theme.border}`,
                  background: journalMood?.label === mood.label ? `${mood.color}20` : theme.bgCard,
                  cursor: 'pointer',
                  fontSize: '16px',
                }}
              >
                {mood.emoji}
              </button>
            ))}
          </div>
        </div>
        
        <textarea
          placeholder="Start writing your thoughts..."
          value={currentJournalText}
          onChange={(e) => setCurrentJournalText(e.target.value)}
          style={{
            ...styles.input,
            minHeight: '140px',
            resize: 'vertical',
            marginBottom: '12px',
            lineHeight: '1.6',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: theme.textMuted }}>
            {currentJournalText.trim().split(/\s+/).filter(Boolean).length} words
          </span>
          <button 
            onClick={saveJournalEntry} 
            disabled={!currentJournalText.trim()}
            style={{
              ...styles.button,
              opacity: currentJournalText.trim() ? 1 : 0.5,
              cursor: currentJournalText.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            <Save size={18} />
            Save Entry
          </button>
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <p style={{ fontWeight: '600', color: theme.text }}>Past Entries</p>
          <span style={{ 
            fontSize: '13px', 
            color: theme.textMuted,
            background: theme.bgCard,
            padding: '4px 10px',
            borderRadius: '12px',
          }}>
            {journalEntries.length} total
          </span>
        </div>
        {journalEntries.length === 0 ? (
          <div style={{ ...styles.card, textAlign: 'center', padding: '40px 20px' }}>
            <BookOpen size={40} color={theme.textMuted} style={{ marginBottom: '12px' }} />
            <p style={{ color: theme.textMuted }}>No entries yet</p>
            <p style={{ color: theme.textMuted, fontSize: '14px' }}>Start writing to see your journal here</p>
          </div>
        ) : (
          journalEntries.map(entry => (
            <div key={entry.id} style={{ ...styles.card, marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '13px', color: theme.textMuted }}>
                  {new Date(entry.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {entry.mood && <span style={{ fontSize: '18px' }}>{entry.mood.emoji}</span>}
                  <span style={{ fontSize: '12px', color: theme.textMuted }}>{entry.wordCount} words</span>
                  <button
                    onClick={() => {
                      setJournalEntries(prev => prev.filter(e => e.id !== entry.id));
                      showNotification('Entry deleted', 'info');
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                  >
                    <Trash2 size={16} color={theme.error} />
                  </button>
                </div>
              </div>
              <p style={{ 
                fontSize: '13px', 
                color: theme.primary, 
                marginBottom: '8px',
                fontStyle: 'italic',
              }}>
                {entry.prompt}
              </p>
              <p style={{ fontSize: '15px', lineHeight: '1.6', color: theme.text }}>
                {entry.text.length > 150 ? entry.text.substring(0, 150) + '...' : entry.text}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // FAVORITES TAB
  const FavoritesContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: theme.text }}>Favorites</h2>

      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Heart size={18} color={theme.pink} />
          <span style={{ fontWeight: '600', color: theme.text }}>Affirmations</span>
          <span style={{ 
            fontSize: '12px', 
            color: theme.textMuted,
            background: theme.bgCard,
            padding: '2px 8px',
            borderRadius: '10px',
          }}>
            {favorites.affirmations.length}
          </span>
        </div>
        {favorites.affirmations.length === 0 ? (
          <div style={{ ...styles.card, textAlign: 'center', padding: '30px 20px' }}>
            <Heart size={32} color={theme.textMuted} style={{ marginBottom: '8px' }} />
            <p style={{ color: theme.textMuted, fontSize: '14px' }}>Save affirmations to see them here</p>
          </div>
        ) : (
          favorites.affirmations.map((aff, i) => (
            <div key={i} style={{ 
              ...styles.card, 
              marginBottom: '10px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              <p style={{ fontSize: '15px', flex: 1, color: theme.text, lineHeight: '1.5' }}>"{aff}"</p>
              <button 
                onClick={() => setFavorites(prev => ({ ...prev, affirmations: prev.affirmations.filter(a => a !== aff) }))}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer',
                  padding: '8px',
                  marginLeft: '12px',
                }}
              >
                <Trash2 size={18} color={theme.error} />
              </button>
            </div>
          ))
        )}
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Bookmark size={18} color={theme.warning} />
          <span style={{ fontWeight: '600', color: theme.text }}>Quotes</span>
          <span style={{ 
            fontSize: '12px', 
            color: theme.textMuted,
            background: theme.bgCard,
            padding: '2px 8px',
            borderRadius: '10px',
          }}>
            {favorites.quotes.length}
          </span>
        </div>
        {favorites.quotes.length === 0 ? (
          <div style={{ ...styles.card, textAlign: 'center', padding: '30px 20px' }}>
            <Bookmark size={32} color={theme.textMuted} style={{ marginBottom: '8px' }} />
            <p style={{ color: theme.textMuted, fontSize: '14px' }}>Save quotes to see them here</p>
          </div>
        ) : (
          favorites.quotes.map((quote, i) => (
            <div key={i} style={{ ...styles.card, marginBottom: '10px' }}>
              <p style={{ fontSize: '15px', marginBottom: '8px', color: theme.text, lineHeight: '1.5' }}>
                "{quote.text}"
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: theme.textMuted }}>— {quote.author}</span>
                <button 
                  onClick={() => setFavorites(prev => ({ ...prev, quotes: prev.quotes.filter(q => q.text !== quote.text) }))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
                >
                  <Trash2 size={18} color={theme.error} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // PROFILE TAB
  const ProfileContent = () => (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: theme.primaryGradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
          fontSize: '36px',
          fontWeight: '700',
          color: 'white',
          boxShadow: '0 8px 30px rgba(139, 92, 246, 0.3)',
        }}>
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: theme.text, marginBottom: '4px' }}>
          {user.name || 'User'}
        </h2>
        <p style={{ color: theme.textMuted, fontSize: '14px', marginBottom: '12px' }}>{user.email}</p>
        
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: theme.bgCard,
          padding: '8px 16px',
          borderRadius: '20px',
          border: `1px solid ${theme.border}`,
        }}>
          <Crown size={18} color={theme.warning} />
          <span style={{ fontWeight: '600', color: theme.text }}>Level {user.level}</span>
          <span style={{ color: theme.textMuted }}>•</span>
          <span style={{ color: theme.textMuted, fontSize: '14px' }}>{user.xp} XP</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Day Streak', value: user.streak, icon: '🔥', color: theme.warning },
          { label: 'Best Streak', value: user.longestStreak, icon: '🏆', color: theme.success },
          { label: 'Sessions', value: progress.totalSessions, icon: '🧘', color: theme.primary },
          { label: 'Minutes', value: progress.totalMeditationMinutes, icon: '⏱️', color: theme.secondary },
          { label: 'Journal Entries', value: journalEntries.length, icon: '📝', color: theme.pink },
          { label: 'Meditations', value: progress.completedMeditations, icon: '🎧', color: '#6366f1' },
        ].map((stat, i) => (
          <div key={i} style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
            <span style={{ fontSize: '24px' }}>{stat.icon}</span>
            <p style={{ fontSize: '24px', fontWeight: '700', color: stat.color, margin: '8px 0 4px' }}>
              {stat.value}
            </p>
            <p style={{ fontSize: '12px', color: theme.textMuted }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={18} color={theme.warning} />
            <span style={{ fontWeight: '600', color: theme.text }}>Achievements</span>
          </div>
          <span style={{ fontSize: '13px', color: theme.textMuted }}>
            {progress.achievements.filter(a => a.unlocked).length}/{progress.achievements.length}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {progress.achievements.slice(0, 8).map(ach => (
            <div key={ach.id} style={{
              ...styles.card,
              textAlign: 'center',
              opacity: ach.unlocked ? 1 : 0.4,
              padding: '14px 8px',
            }}>
              <span style={{ fontSize: '28px' }}>{ach.icon}</span>
              <p style={{ fontSize: '10px', marginTop: '6px', color: theme.text }}>{ach.name}</p>
            </div>
          ))}
        </div>
      </div>

      {moodHistory.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <TrendingUp size={18} color={theme.success} />
            <span style={{ fontWeight: '600', color: theme.text }}>Recent Moods</span>
          </div>
          <div style={{ ...styles.card }}>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
              {moodHistory.slice(0, 7).map((mood, i) => (
                <div key={i} style={{ textAlign: 'center', minWidth: '50px' }}>
                  <span style={{ fontSize: '28px' }}>{mood.emoji}</span>
                  <p style={{ fontSize: '10px', color: theme.textMuted, marginTop: '4px' }}>
                    {new Date(mood.date).toLocaleDateString('en', { weekday: 'short' })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Settings size={18} color={theme.textMuted} />
          <span style={{ fontWeight: '600', color: theme.text }}>Settings</span>
        </div>
        <div style={styles.card}>
          {[
            { icon: settings.darkMode ? <Moon size={20} /> : <Sun size={20} />, label: 'Dark Mode', value: settings.darkMode, toggle: () => setSettings(s => ({ ...s, darkMode: !s.darkMode })) },
            { icon: <Bell size={20} />, label: 'Notifications', value: settings.notifications, toggle: () => setSettings(s => ({ ...s, notifications: !s.notifications })) },
            { icon: <Volume2 size={20} />, label: 'Sound Effects', value: settings.soundEnabled, toggle: () => setSettings(s => ({ ...s, soundEnabled: !s.soundEnabled })) },
            { icon: <Cloud size={20} />, label: 'Cloud Sync', value: settings.dataSync, toggle: () => setSettings(s => ({ ...s, dataSync: !s.dataSync })) },
          ].map((setting, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 0',
              borderBottom: i < 3 ? `1px solid ${theme.border}` : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: theme.textMuted }}>{setting.icon}</span>
                <span style={{ color: theme.text }}>{setting.label}</span>
              </div>
              <button
                onClick={setting.toggle}
                style={{
                  width: '52px',
                  height: '30px',
                  borderRadius: '15px',
                  border: 'none',
                  background: setting.value ? theme.primary : theme.bgCard,
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'white',
                  position: 'absolute',
                  top: '3px',
                  left: setting.value ? '25px' : '3px',
                  transition: 'left 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <HardDrive size={18} color={theme.textMuted} />
          <span style={{ fontWeight: '600', color: theme.text }}>Data Management</span>
        </div>
        <div style={styles.card}>
          {/* Sync Status */}
          {firebaseUser && settings.dataSync && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 0',
              borderBottom: `1px solid ${theme.border}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: theme.textMuted }}><Cloud size={20} /></span>
                <div>
                  <span style={{ color: theme.text }}>Last Synced</span>
                  <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '2px' }}>
                    {lastSyncTime ? lastSyncTime.toLocaleString() : 'Never'}
                  </p>
                </div>
              </div>
              <button
                onClick={syncToCloud}
                disabled={syncStatus === 'syncing' || !isOnline}
                style={{
                  ...styles.buttonSecondary,
                  padding: '8px 16px',
                  fontSize: '13px',
                  opacity: syncStatus === 'syncing' || !isOnline ? 0.6 : 1,
                }}
              >
                {syncStatus === 'syncing' ? (
                  <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                ) : (
                  <RefreshCw size={16} />
                )}
                Sync Now
              </button>
            </div>
          )}
          
          {/* Export Data */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 0',
            borderBottom: `1px solid ${theme.border}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: theme.textMuted }}><Download size={20} /></span>
              <div>
                <span style={{ color: theme.text }}>Export All Data</span>
                <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '2px' }}>
                  Download your data as JSON
                </p>
              </div>
            </div>
            <button
              onClick={exportAllData}
              style={{
                ...styles.buttonSecondary,
                padding: '8px 16px',
                fontSize: '13px',
              }}
            >
              <Download size={16} />
              Export
            </button>
          </div>

          {/* Import Data */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 0',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: theme.textMuted }}><Upload size={20} /></span>
              <div>
                <span style={{ color: theme.text }}>Import Backup</span>
                <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '2px' }}>
                  Restore from a JSON file
                </p>
              </div>
            </div>
            <label style={{
              ...styles.buttonSecondary,
              padding: '8px 16px',
              fontSize: '13px',
              cursor: 'pointer',
            }}>
              <Upload size={16} />
              Import
              <input
                type="file"
                accept=".json"
                onChange={importData}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Account Info */}
      {firebaseUser && (
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <User size={18} color={theme.textMuted} />
            <span style={{ fontWeight: '600', color: theme.text }}>Account</span>
          </div>
          <div style={{ ...styles.card, padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: theme.primaryGradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '600',
              }}>
                {firebaseUser.displayName?.charAt(0) || firebaseUser.email?.charAt(0) || '?'}
              </div>
              <div>
                <p style={{ fontWeight: '600', color: theme.text }}>
                  {firebaseUser.displayName || 'User'}
                </p>
                <p style={{ fontSize: '13px', color: theme.textMuted }}>
                  {firebaseUser.email}
                </p>
              </div>
            </div>
            <p style={{ fontSize: '12px', color: theme.textMuted }}>
              UID: {firebaseUser.uid?.slice(0, 12)}...
            </p>
          </div>
        </div>
      )}

      <button
        onClick={handleLogout}
        disabled={authLoading}
        style={{
          ...styles.buttonSecondary,
          width: '100%',
          color: theme.error,
          borderColor: `${theme.error}30`,
          opacity: authLoading ? 0.6 : 1,
        }}
      >
        {authLoading ? (
          <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
        ) : (
          <LogOut size={20} />
        )}
        Sign Out
      </button>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeContent />;
      case 'fitness': return <FitnessContent />;
      case 'mindfulness': return <MindfulnessContent />;
      case 'productivity': return <ProductivityContent />;
      case 'journal': return <JournalContent />;
      case 'explore': return <MindfulnessContent />; // Fallback
      case 'favorites': return <FavoritesContent />;
      case 'profile': return <ProfileContent />;
      default: return <HomeContent />;
    }
  };

  // MODALS
  // MODALS
  const renderModal = () => {
    if (!showModal) return null;

    // PERMISSIONS MODAL
    if (showModal === 'permissions') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>App Permissions</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '20px' }}>
              Enable or disable features for your Lumina experience
            </p>
            {Object.values(PERMISSIONS).map(permission => (
              <div key={permission.id} style={{
                ...styles.card,
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: permissions[permission.id] ? `${theme.success}20` : `${theme.textMuted}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: permissions[permission.id] ? theme.success : theme.textMuted,
                  }}>
                    {permission.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '600', color: theme.text, marginBottom: '2px' }}>
                      {permission.name}
                      <span style={{ 
                        marginLeft: '8px',
                        fontSize: '10px',
                        fontWeight: '700',
                        color: permissions[permission.id] ? theme.success : theme.textMuted,
                        background: permissions[permission.id] ? `${theme.success}20` : `${theme.textMuted}20`,
                        padding: '2px 6px',
                        borderRadius: '4px',
                      }}>
                        {permissions[permission.id] ? '● ON' : '○ OFF'}
                      </span>
                    </p>
                    <p style={{ fontSize: '12px', color: theme.textMuted }}>
                      {permission.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (permissions[permission.id]) {
                      if (window.confirm(`Disable ${permission.name}? This will stop all related tracking.`)) {
                        togglePermission(permission.id, false);
                      }
                    } else {
                      requestPermission(permission.id);
                    }
                  }}
                  style={{
                    ...styles.button,
                    padding: '8px 16px',
                    fontSize: '13px',
                    background: permissions[permission.id] ? theme.error : theme.primary,
                    cursor: 'pointer',
                  }}
                >
                  {permissions[permission.id] ? 'Disable' : 'Enable'}
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // FITNESS TRACKER MODAL
    if (showModal === 'fitness-tracker') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Activity Log</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {FITNESS_ACTIVITIES.map(activity => (
                <button
                  key={activity.id}
                  onClick={() => {
                    setTempData({ activityId: activity.id, activityName: activity.name });
                    setShowModal('add-activity');
                  }}
                  style={{
                    ...styles.card,
                    cursor: 'pointer',
                    textAlign: 'center',
                    padding: '20px',
                  }}
                >
                  <div style={{ color: activity.color, marginBottom: '8px' }}>{activity.icon}</div>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: theme.text }}>{activity.name}</p>
                  <p style={{ fontSize: '11px', color: theme.textMuted }}>
                    ~{activity.caloriesPerMin} cal/min
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // NUTRITION TRACKER MODAL
    if (showModal === 'nutrition-tracker') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Log Meal</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                Meal Type
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {MEAL_TYPES.map(meal => (
                  <button
                    key={meal.id}
                    style={{
                      ...styles.card,
                      padding: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onClick={() => {
                      setTempData({ mealType: meal.id });
                      setShowModal('add-meal');
                    }}
                  >
                    {meal.icon}
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: '600', color: theme.text }}>{meal.name}</p>
                      <p style={{ fontSize: '11px', color: theme.textMuted }}>{meal.time}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ ...styles.card, background: `${theme.secondary}10` }}>
              <p style={{ fontSize: '13px', color: theme.textSecondary, textAlign: 'center' }}>
                💡 Tip: Use a calorie tracking app for accurate nutrition data
              </p>
            </div>
          </div>
        </div>
      );
    }

    // HABIT TRACKER MODAL
    if (showModal === 'habit-tracker') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Habit Tracker</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            
            <button
              onClick={() => setShowModal('add-habit')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Target size={18} />
              Add New Habit
            </button>

            {habits.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <Target size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted }}>No habits yet</p>
              </div>
            ) : (
              habits.map(habit => {
                const today = new Date().toISOString().split('T')[0];
                const todayCompletions = habit.completions.filter(c => c.startsWith(today)).length;
                const isComplete = todayCompletions >= habit.targetTimes;
                
                return (
                  <div key={habit.id} style={{ ...styles.card, marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                        <button
                          onClick={() => completeHabit(habit.id)}
                          disabled={isComplete}
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            border: `2px solid ${isComplete ? theme.success : theme.border}`,
                            background: isComplete ? theme.success : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: isComplete ? 'default' : 'pointer',
                          }}
                        >
                          {isComplete && <Check size={20} color="white" />}
                        </button>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>
                            {habit.name}
                          </p>
                          <p style={{ fontSize: '12px', color: theme.textMuted }}>
                            {todayCompletions}/{habit.targetTimes} today • {habit.streak} day streak
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <Flame size={24} color={habit.streak > 0 ? theme.warning : theme.textMuted} />
                          <p style={{ fontSize: '11px', color: theme.textMuted }}>Best: {habit.bestStreak}</p>
                        </div>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete habit "${habit.name}"? This will remove all progress.`)) {
                              deleteHabit(habit.id);
                            }
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: theme.error,
                            padding: '4px',
                          }}
                          title="Delete habit"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

    // TASK MANAGER MODAL - View All Tasks
    if (showModal === 'task-manager') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Task Manager</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => setShowModal('add-task')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Plus size={18} />
              Add New Task
            </button>

            {tasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <List size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted }}>No tasks yet</p>
              </div>
            ) : (
              <>
                {/* Active Tasks */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                    Active ({tasks.filter(t => !t.completed).length})
                  </p>
                  {tasks.filter(t => !t.completed).map(task => {
                    const priorityColor = TASK_PRIORITIES.find(p => p.id === task.priority)?.color || theme.textMuted;
                    return (
                      <div key={task.id} style={{ ...styles.card, marginBottom: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <button
                            onClick={() => toggleTask(task.id)}
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '8px',
                              border: `2px solid ${theme.border}`,
                              background: 'transparent',
                              cursor: 'pointer',
                              flexShrink: 0,
                              marginTop: '2px',
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>
                              {task.title}
                            </p>
                            {task.description && (
                              <p style={{ fontSize: '13px', color: theme.textMuted, marginBottom: '6px' }}>
                                {task.description}
                              </p>
                            )}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                color: priorityColor,
                                background: `${priorityColor}20`,
                                padding: '3px 8px',
                                borderRadius: '6px',
                                textTransform: 'uppercase',
                              }}>
                                {task.priority}
                              </span>
                              <span style={{ fontSize: '11px', color: theme.textMuted }}>
                                {formatDate(task.createdAt)}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete task "${task.title}"?`)) {
                                deleteTask(task.id);
                              }
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: theme.error,
                              padding: '4px',
                              flexShrink: 0,
                            }}
                            title="Delete task"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Completed Tasks */}
                {tasks.filter(t => t.completed).length > 0 && (
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                      Completed ({tasks.filter(t => t.completed).length})
                    </p>
                    {tasks.filter(t => t.completed).map(task => (
                      <div key={task.id} style={{ ...styles.card, marginBottom: '10px', opacity: 0.6 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <button
                            onClick={() => toggleTask(task.id)}
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '8px',
                              border: `2px solid ${theme.success}`,
                              background: theme.success,
                              cursor: 'pointer',
                              flexShrink: 0,
                              marginTop: '2px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Check size={16} color="white" />
                          </button>
                          <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: '600', color: theme.text, textDecoration: 'line-through', marginBottom: '4px' }}>
                              {task.title}
                            </p>
                            {task.completedAt && (
                              <span style={{ fontSize: '11px', color: theme.textMuted }}>
                                ✓ {formatDate(task.completedAt)}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete task "${task.title}"?`)) {
                                deleteTask(task.id);
                              }
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: theme.error,
                              padding: '4px',
                              flexShrink: 0,
                            }}
                            title="Delete task"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      );
    }

    // ADD TASK MODAL
    if (showModal === 'add-task') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add New Task</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const title = formData.get('title')?.toString().trim();
              const description = formData.get('description')?.toString().trim();
              const priority = formData.get('priority')?.toString() || 'medium';
              
              if (!title) {
                showNotification('Please enter a task title', 'error');
                return;
              }
              
              addTask(title, description, priority);
              setShowModal('task-manager');
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Task Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="What needs to be done?"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Add details..."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Priority
                </label>
                <select
                  name="priority"
                  defaultValue="medium"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  {TASK_PRIORITIES.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('task-manager')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Plus size={18} />
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD MEAL MODAL
    if (showModal === 'add-meal') {
      const selectedMeal = MEAL_TYPES.find(m => m.id === tempData.mealType) || MEAL_TYPES[0];
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>
                {selectedMeal.icon} Log {selectedMeal.name}
              </h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const foodName = formData.get('foodName')?.toString().trim();
              const calories = formData.get('calories')?.toString();
              
              if (!foodName || !calories) {
                showNotification('Please fill in all fields', 'error');
                return;
              }
              
              logMeal(selectedMeal.id, foodName, parseInt(calories));
              setShowModal(null);
              setTempData({});
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  What did you eat? *
                </label>
                <input
                  type="text"
                  name="foodName"
                  placeholder="e.g., Chicken salad, Oatmeal, Pizza"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Calories *
                </label>
                <input
                  type="number"
                  name="calories"
                  placeholder="Approximate calories"
                  required
                  min="0"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Check size={18} />
                  Log Meal
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD ACTIVITY MODAL
    if (showModal === 'add-activity') {
      const activity = FITNESS_ACTIVITIES.find(a => a.id === tempData.activityId);
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>
                {activity?.icon} Log {activity?.name}
              </h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const duration = formData.get('duration')?.toString();
              
              if (!duration) {
                showNotification('Please enter duration', 'error');
                return;
              }
              
              logActivity(tempData.activityId, parseInt(duration));
              setShowModal(null);
              setTempData({});
            }}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  name="duration"
                  placeholder="How many minutes?"
                  required
                  min="1"
                  defaultValue="30"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
                <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '6px' }}>
                  ~{activity?.caloriesPerMin} calories per minute
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Check size={18} />
                  Log Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD HABIT MODAL
    if (showModal === 'add-habit') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add New Habit</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const name = formData.get('name')?.toString().trim();
              const category = formData.get('category')?.toString() || 'general';
              
              if (!name) {
                showNotification('Please enter habit name', 'error');
                return;
              }
              
              addHabit(name, category);
              setShowModal('habit-tracker');
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Habit Name *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g., Morning meditation, Drink water"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Category
                </label>
                <select
                  name="category"
                  defaultValue="general"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  {HABIT_CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('habit-tracker')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Plus size={18} />
                  Add Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD NOTE MODAL
    if (showModal === 'add-note') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add New Note</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const title = formData.get('title')?.toString().trim();
              const content = formData.get('content')?.toString().trim();
              
              if (!title || !content) {
                showNotification('Please fill in all fields', 'error');
                return;
              }
              
              addNote(title, content);
              setShowModal('notes');
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Note Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Quick reminder..."
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Content *
                </label>
                <textarea
                  name="content"
                  placeholder="Write your note here..."
                  required
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('notes')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Plus size={18} />
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // EDIT NOTE MODAL
    if (showModal === 'edit-note') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Edit Note</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const title = formData.get('title')?.toString().trim();
              const content = formData.get('content')?.toString().trim();
              
              if (!title || !content) {
                showNotification('Please fill in all fields', 'error');
                return;
              }
              
              editNote(tempData.noteId, title, content);
              setShowModal('notes');
              setTempData({});
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Note Title *
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={tempData.noteTitle}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Content *
                </label>
                <textarea
                  name="content"
                  defaultValue={tempData.noteContent}
                  required
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('notes')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Check size={18} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD GOAL MODAL
    if (showModal === 'add-goal') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add New Goal</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const title = formData.get('title')?.toString().trim();
              const description = formData.get('description')?.toString().trim();
              const targetDate = formData.get('targetDate')?.toString();
              const targetValue = formData.get('targetValue')?.toString();
              
              if (!title || !targetValue) {
                showNotification('Please fill in required fields', 'error');
                return;
              }
              
              addGoal(title, description, targetDate, parseInt(targetValue));
              setShowModal('goals');
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Goal Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., Run 10K, Read 12 books"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Description
                </label>
                <input
                  type="text"
                  name="description"
                  placeholder="Optional details..."
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Target Value *
                </label>
                <input
                  type="number"
                  name="targetValue"
                  placeholder="e.g., 10000 for steps, 12 for books"
                  required
                  min="1"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Target Date
                </label>
                <input
                  type="date"
                  name="targetDate"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('goals')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Plus size={18} />
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD EVENT MODAL
    if (showModal === 'add-event') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add New Event</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const title = formData.get('title')?.toString().trim();
              const date = formData.get('date')?.toString();
              const time = formData.get('time')?.toString();
              
              if (!title || !date || !time) {
                showNotification('Please fill in all fields', 'error');
                return;
              }
              
              addEvent(title, '', date, time, 'personal', '', 30);
              setShowModal('calendar');
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Event Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Meeting, Appointment, Birthday..."
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Time *
                </label>
                <input
                  type="time"
                  name="time"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('calendar')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <Plus size={18} />
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ADD COMMENT MODAL
    if (showModal === 'add-comment') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add Comment</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const comment = formData.get('comment')?.toString().trim();
              
              if (!comment) {
                showNotification('Please enter a comment', 'error');
                return;
              }
              
              addComment(tempData.postId, comment);
              setShowModal('social');
              setTempData({});
            }}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  Your Comment *
                </label>
                <textarea
                  name="comment"
                  placeholder="Share your thoughts..."
                  required
                  rows={3}
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: `1px solid ${theme.border}`,
                    background: theme.bgCard,
                    color: theme.text,
                    fontSize: '14px',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal('social')}
                  style={{ ...styles.buttonSecondary, flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ ...styles.button, flex: 1 }}
                >
                  <MessageCircle size={18} />
                  Post Comment
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // NOTES MODAL
    if (showModal === 'notes') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Quick Notes</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => setShowModal('add-note')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Plus size={18} />
              Add Note
            </button>

            {notes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <FileText size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted }}>No notes yet</p>
              </div>
            ) : (
              notes.slice().reverse().map(note => (
                <div key={note.id} style={{ ...styles.card, marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <p style={{ fontWeight: '600', color: theme.text, flex: 1 }}>
                      {note.title}
                    </p>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        onClick={() => {
                          setTempData({ noteId: note.id, noteTitle: note.title, noteContent: note.content });
                          setShowModal('edit-note');
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: theme.primary,
                          padding: '4px',
                        }}
                        title="Edit note"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete note "${note.title}"?`)) {
                            deleteNote(note.id);
                          }
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: theme.error,
                          padding: '4px',
                        }}
                        title="Delete note"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '8px', lineHeight: '1.5' }}>
                    {note.content}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} color={theme.textMuted} />
                    <span style={{ fontSize: '11px', color: theme.textMuted }}>
                      {formatDate(note.createdAt)}
                    </span>
                    {note.updatedAt && note.updatedAt !== note.createdAt && (
                      <span style={{ fontSize: '11px', color: theme.textMuted }}>
                        • Edited {formatDate(note.updatedAt)}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      );
    }

    // GOALS MODAL
    if (showModal === 'add-goal') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Set Goal</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => setShowModal('add-goal')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Target size={18} />
              Create Goal
            </button>

            {goals.length > 0 && (
              <div>
                <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                  Your Goals
                </p>
                {goals.map(goal => {
                  const currentValue = goal.currentValue || 0;
                  const targetValue = goal.targetValue || 100;
                  const progressPercent = Math.min(100, Math.floor((currentValue / targetValue) * 100));
                  return (
                    <div key={goal.id} style={{ ...styles.card, marginBottom: '12px' }}>
                      <div style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <p style={{ fontWeight: '600', color: theme.text, flex: 1 }}>
                            {goal.title}
                          </p>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete goal "${goal.title}"?`)) {
                                deleteGoal(goal.id);
                              }
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: theme.error,
                              padding: '4px',
                            }}
                            title="Delete goal"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {goal.description && (
                          <p style={{ fontSize: '13px', color: theme.textMuted, marginBottom: '8px' }}>
                            {goal.description}
                          </p>
                        )}
                        <div style={{
                          height: '8px',
                          background: theme.border,
                          borderRadius: '10px',
                          overflow: 'hidden',
                          marginBottom: '10px',
                        }}>
                          <div style={{
                            width: `${progressPercent}%`,
                            height: '100%',
                            background: goal.completed 
                              ? theme.success 
                              : `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                            transition: 'width 0.3s ease',
                          }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <button
                              onClick={() => {
                                const newValue = currentValue + 1;
                                updateGoalProgress(goal.id, newValue);
                              }}
                              disabled={goal.completed}
                              style={{
                                background: goal.completed ? theme.border : theme.primary,
                                border: 'none',
                                color: 'white',
                                cursor: goal.completed ? 'not-allowed' : 'pointer',
                                padding: '4px 10px',
                                borderRadius: '6px',
                                fontSize: '12px',
                                fontWeight: '600',
                                opacity: goal.completed ? 0.5 : 1,
                              }}
                            >
                              +1
                            </button>
                            <span style={{ fontSize: '12px', fontWeight: '600', color: theme.primary }}>
                              {currentValue} / {targetValue} ({progressPercent}%)
                            </span>
                          </div>
                          {goal.completed && (
                            <span style={{
                              fontSize: '11px',
                              fontWeight: '700',
                              color: theme.success,
                              background: `${theme.success}20`,
                              padding: '3px 8px',
                              borderRadius: '6px',
                            }}>
                              ✓ COMPLETED
                            </span>
                          )}
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: theme.textMuted }}>
                        <span>Created: {formatDate(goal.createdAt)}</span>
                        {goal.targetDate && <span>Due: {formatDate(goal.targetDate)}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
    }

    // NOTIFICATIONS MODAL
    if (showModal === 'notifications') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Notifications</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            {!permissions.notifications ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <Bell size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted, marginBottom: '16px' }}>Enable notifications to stay updated</p>
                <button
                  onClick={() => requestPermission('notifications')}
                  style={styles.button}
                >
                  Enable Notifications
                </button>
              </div>
            ) : (
              <div>
                <div style={{ ...styles.card, marginBottom: '16px', background: `${theme.success}10` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Check size={24} color={theme.success} />
                    <div>
                      <p style={{ fontWeight: '600', color: theme.text }}>Notifications Enabled</p>
                      <p style={{ fontSize: '12px', color: theme.textMuted }}>You'll receive important updates</p>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                  Notification Settings
                </p>
                
                {[
                  { id: 'daily-reminder', label: 'Daily mindfulness reminder', icon: <Bell size={18} /> },
                  { id: 'habit-reminder', label: 'Habit check-ins', icon: <Target size={18} /> },
                  { id: 'goal-progress', label: 'Goal progress updates', icon: <TrendingUp size={18} /> },
                  { id: 'insights', label: 'AI insights', icon: <Brain size={18} /> },
                ].map(item => (
                  <div key={item.id} style={{
                    ...styles.card,
                    marginBottom: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ color: theme.primary }}>{item.icon}</div>
                      <p style={{ fontSize: '14px', color: theme.text }}>{item.label}</p>
                    </div>
                    <div style={{
                      width: '40px',
                      height: '24px',
                      borderRadius: '12px',
                      background: theme.primary,
                      position: 'relative',
                      cursor: 'pointer',
                    }}>
                      <div style={{
                        position: 'absolute',
                        right: '2px',
                        top: '2px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '10px',
                        background: 'white',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // ANALYTICS QUICK VIEW MODAL
    if (showModal === 'ai-insights') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Analytics Quick View</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => {
                generateAnalytics();
              }}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <BarChart3 size={18} />
              Generate Analytics
            </button>

            {analyticsData && (
              <>
                <div style={{ ...styles.card, marginBottom: '12px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <div style={{ fontSize: '48px', fontWeight: '700', color: theme.primary }}>
                      {analyticsData.wellnessScores.total}
                    </div>
                    <div style={{ fontSize: '14px', color: theme.textMuted }}>Wellness Score</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                    <div style={{ textAlign: 'center', padding: '12px', background: theme.bgCard, borderRadius: '10px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '600', color: '#8b5cf6' }}>{Math.round(analyticsData.wellnessScores.mental)}</div>
                      <div style={{ fontSize: '11px', color: theme.textMuted }}>Mental</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: theme.bgCard, borderRadius: '10px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '600', color: theme.success }}>{Math.round(analyticsData.wellnessScores.physical)}</div>
                      <div style={{ fontSize: '11px', color: theme.textMuted }}>Physical</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: theme.bgCard, borderRadius: '10px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '600', color: theme.secondary }}>{Math.round(analyticsData.wellnessScores.productivity)}</div>
                      <div style={{ fontSize: '11px', color: theme.textMuted }}>Productivity</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: theme.bgCard, borderRadius: '10px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '600', color: '#06b6d4' }}>{Math.round(analyticsData.wellnessScores.health)}</div>
                      <div style={{ fontSize: '11px', color: theme.textMuted }}>Health</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowModal(null);
                    setShowAnalyticsDashboard(true);
                  }}
                  style={{ ...styles.buttonSecondary, width: '100%' }}
                >
                  View Full Dashboard →
                </button>
              </>
            )}
            {!analyticsData && (
              <p style={{ textAlign: 'center', color: theme.textMuted, fontSize: '14px' }}>
                Click "Generate Analytics" to see your wellness insights
              </p>
            )}
          </div>
        </div>
      );
    }

    if (showModal === 'breathing') {
      const exercise = breathingState.selectedExercise;
      return (
        <div style={styles.modal} onClick={() => { 
          setShowModal(null); 
          setBreathingState(prev => ({ ...prev, active: false, phase: 'ready', count: 0, cycles: 0 }));
        }}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>{exercise.name}</h3>
              <button 
                onClick={() => { 
                  setShowModal(null); 
                  setBreathingState(prev => ({ ...prev, active: false, phase: 'ready', count: 0, cycles: 0 }));
                }} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}
              >
                <X size={24} />
              </button>
            </div>
            
            <p style={{ color: theme.textMuted, marginBottom: '24px', textAlign: 'center' }}>
              {exercise.description}
            </p>
            
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: breathingState.phase === 'inhale' 
                  ? `${theme.success}30` 
                  : breathingState.phase === 'exhale' 
                    ? `${theme.error}30` 
                    : `${theme.primary}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                transform: breathingState.phase === 'inhale' ? 'scale(1.15)' : breathingState.phase === 'exhale' ? 'scale(0.85)' : 'scale(1)',
                transition: 'all 1s ease-in-out',
                flexDirection: 'column',
              }}>
                <p style={{ fontSize: '20px', fontWeight: '600', color: theme.text, marginBottom: '8px' }}>
                  {breathingState.phase === 'ready' ? 'Ready' : breathingState.phase === 'inhale' ? 'Breathe In' : breathingState.phase === 'hold' ? 'Hold' : 'Breathe Out'}
                </p>
                {breathingState.active && (
                  <p style={{ fontSize: '48px', fontWeight: '700', color: theme.primary }}>{breathingState.count}</p>
                )}
              </div>
              
              <p style={{ color: theme.textMuted, marginBottom: '24px' }}>
                Cycles completed: {breathingState.cycles}
              </p>
              
              <button
                onClick={() => {
                  if (breathingState.active) {
                    setBreathingState(prev => ({ ...prev, active: false, phase: 'ready', count: 0 }));
                    setProgress(p => ({ ...p, totalBreathingSessions: p.totalBreathingSessions + 1, totalSessions: p.totalSessions + 1 }));
                    addXP(5);
                    showNotification('Great breathing session!', 'success');
                  } else {
                    setBreathingState(prev => ({ ...prev, active: true, phase: 'inhale', count: 1 }));
                  }
                }}
                style={styles.button}
              >
                {breathingState.active ? <Pause size={20} /> : <Play size={20} />}
                {breathingState.active ? 'Stop' : 'Start'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (showModal === 'meditation-player' && meditationState.selectedSession) {
      const session = meditationState.selectedSession;
      const totalSeconds = session.duration * 60;
      const progressPercent = (meditationState.time / totalSeconds) * 100;

      return (
        <div style={styles.modal} onClick={() => { 
          setShowModal(null); 
          setMeditationState(prev => ({ ...prev, active: false, time: 0 }));
        }}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <button 
                onClick={() => { 
                  setShowModal(null); 
                  setMeditationState(prev => ({ ...prev, active: false, time: 0 }));
                }} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}
              >
                <X size={24} />
              </button>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '60px' }}>{session.icon}</span>
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: theme.text, marginTop: '16px', marginBottom: '8px' }}>
                {session.name}
              </h3>
              <p style={{ color: theme.textMuted, marginBottom: '32px' }}>{session.description}</p>
            </div>
            
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: `conic-gradient(${theme.primary} ${progressPercent}%, ${theme.bgCard} ${progressPercent}%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                padding: '8px',
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: settings.darkMode ? '#12121a' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                }}>
                  <p style={{ fontSize: '40px', fontWeight: '700', color: theme.text }}>
                    {formatTime(meditationState.time)}
                  </p>
                  <p style={{ fontSize: '14px', color: theme.textMuted }}>
                    / {formatTime(totalSeconds)}
                  </p>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                onClick={() => setMeditationState(prev => ({ ...prev, time: 0 }))}
                style={{
                  ...styles.buttonSecondary,
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  padding: 0,
                }}
              >
                <RefreshCw size={22} color={theme.textMuted} />
              </button>
              <button
                onClick={() => setMeditationState(prev => ({ ...prev, active: !prev.active }))}
                style={{
                  ...styles.button,
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  padding: 0,
                }}
              >
                {meditationState.active ? <Pause size={28} /> : <Play size={28} />}
              </button>
              <button
                onClick={() => setSettings(s => ({ ...s, soundEnabled: !s.soundEnabled }))}
                style={{
                  ...styles.buttonSecondary,
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  padding: 0,
                }}
              >
                <Volume2 size={22} color={settings.soundEnabled ? theme.primary : theme.textMuted} />
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (showModal === 'meditation') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Choose Meditation</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            
            {meditationSessions.map(session => (
              <button
                key={session.id}
                onClick={() => {
                  setMeditationState(prev => ({ ...prev, selectedSession: session }));
                  setShowModal('meditation-player');
                }}
                style={{
                  ...styles.card,
                  width: '100%',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '32px' }}>{session.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: '600', color: theme.text }}>{session.name}</p>
                  <p style={{ fontSize: '13px', color: theme.textMuted }}>{session.duration} minutes</p>
                </div>
                <ChevronRight size={20} color={theme.textMuted} />
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (showModal === 'challenges') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Challenges</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>
            
            {challenges.map(challenge => {
              const isCompleted = progress.completedChallenges.includes(challenge.id);
              const isActive = activeChallenge?.id === challenge.id;
              
              return (
                <div key={challenge.id} style={{ ...styles.card, marginBottom: '12px', opacity: isCompleted ? 0.6 : 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '36px' }}>{challenge.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: '600', color: theme.text }}>
                        {challenge.name}
                        {isCompleted && <Check size={16} color={theme.success} style={{ marginLeft: '8px' }} />}
                      </p>
                      <p style={{ fontSize: '13px', color: theme.textMuted }}>{challenge.description}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <span style={{ fontSize: '12px', color: theme.primary, fontWeight: '600' }}>+{challenge.reward} XP</span>
                        <span style={{ fontSize: '12px', color: theme.textMuted }}>• {challenge.days} days</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => !isCompleted && !isActive && startChallenge(challenge)}
                    disabled={isCompleted || isActive}
                    style={{
                      ...styles.button,
                      width: '100%',
                      opacity: isCompleted || isActive ? 0.5 : 1,
                      cursor: isCompleted || isActive ? 'not-allowed' : 'pointer',
                      background: isCompleted ? theme.success : isActive ? theme.warning : theme.primaryGradient,
                    }}
                  >
                    {isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Start Challenge'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // MEDICATIONS MODAL
    if (showModal === 'medications') {
      const today = new Date().toISOString().split('T')[0];
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Medication Tracker</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => setShowModal('add-medication')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Plus size={18} />
              Add Medication
            </button>

            {medications.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <Pill size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted }}>No medications tracked yet</p>
              </div>
            ) : (
              <>
                {/* Adherence Stats */}
                <div style={{ ...styles.card, marginBottom: '16px', background: `linear-gradient(135deg, ${theme.primary}10, ${theme.success}10)` }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '10px' }}>Today's Adherence</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ height: '10px', background: theme.border, borderRadius: '10px', overflow: 'hidden' }}>
                        <div style={{
                          width: `${medications.reduce((acc, med) => acc + med.adherenceRate, 0) / medications.length}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${theme.success}, ${theme.primary})`,
                          transition: 'width 0.3s ease',
                        }} />
                      </div>
                    </div>
                    <span style={{ fontSize: '16px', fontWeight: '700', color: theme.primary }}>
                      {Math.round(medications.reduce((acc, med) => acc + med.adherenceRate, 0) / medications.length)}%
                    </span>
                  </div>
                </div>

                {/* Medication List */}
                {medications.map(med => {
                  const takenToday = med.taken.some(t => t.startsWith(today));
                  const skippedToday = med.skipped.some(t => t.startsWith(today));
                  return (
                    <div key={med.id} style={{ ...styles.card, marginBottom: '12px', opacity: skippedToday ? 0.6 : 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>{med.name}</p>
                          <p style={{ fontSize: '13px', color: theme.textMuted, marginBottom: '4px' }}>
                            {med.dosage} • {med.frequency} @ {med.time}
                          </p>
                          {med.instructions && (
                            <p style={{ fontSize: '12px', color: theme.textSecondary, marginBottom: '6px' }}>{med.instructions}</p>
                          )}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{
                              fontSize: '11px',
                              fontWeight: '700',
                              color: med.adherenceRate >= 80 ? theme.success : med.adherenceRate >= 50 ? theme.warning : theme.error,
                              background: `${med.adherenceRate >= 80 ? theme.success : med.adherenceRate >= 50 ? theme.warning : theme.error}20`,
                              padding: '3px 8px',
                              borderRadius: '6px',
                            }}>
                              {med.adherenceRate}% Adherence
                            </span>
                            <span style={{ fontSize: '11px', color: theme.textMuted }}>
                              ✓ {med.taken.length} • ✗ {med.skipped.length}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete ${med.name}?`)) {
                              deleteMedication(med.id);
                            }
                          }}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.error, padding: '4px' }}
                          title="Delete medication"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => takeMedication(med.id)}
                          disabled={takenToday}
                          style={{
                            ...styles.button,
                            flex: 1,
                            fontSize: '13px',
                            padding: '10px',
                            opacity: takenToday ? 0.5 : 1,
                            cursor: takenToday ? 'not-allowed' : 'pointer',
                            background: takenToday ? theme.success : theme.primaryGradient,
                          }}
                        >
                          {takenToday ? '✓ Taken' : 'Mark Taken'}
                        </button>
                        {!takenToday && !skippedToday && (
                          <button
                            onClick={() => skipMedication(med.id)}
                            style={{ ...styles.buttonSecondary, flex: 1, fontSize: '13px', padding: '10px' }}
                          >
                            Skip
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      );
    }

    // ADD MEDICATION MODAL
    if (showModal === 'add-medication') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Add Medication</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const name = formData.get('name')?.toString().trim();
              const dosage = formData.get('dosage')?.toString().trim();
              const frequency = formData.get('frequency')?.toString();
              const time = formData.get('time')?.toString();
              const instructions = formData.get('instructions')?.toString().trim();
              
              if (!name || !dosage || !time) {
                showNotification('Please fill all required fields', 'error');
                return;
              }
              
              addMedication(name, dosage, frequency, time, instructions);
              setShowModal('medications');
            }}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '6px' }}>Name *</label>
                <input type="text" name="name" placeholder="e.g., Aspirin" required style={{
                  width: '100%', padding: '10px', borderRadius: '10px', border: `1px solid ${theme.border}`,
                  background: theme.bgCard, color: theme.text, fontSize: '14px',
                }} />
              </div>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '6px' }}>Dosage *</label>
                <input type="text" name="dosage" placeholder="e.g., 500mg" required style={{
                  width: '100%', padding: '10px', borderRadius: '10px', border: `1px solid ${theme.border}`,
                  background: theme.bgCard, color: theme.text, fontSize: '14px',
                }} />
              </div>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '6px' }}>Frequency *</label>
                <select name="frequency" defaultValue="daily" required style={{
                  width: '100%', padding: '10px', borderRadius: '10px', border: `1px solid ${theme.border}`,
                  background: theme.bgCard, color: theme.text, fontSize: '14px', cursor: 'pointer',
                }}>
                  <option value="daily">Once Daily</option>
                  <option value="twice">Twice Daily</option>
                  <option value="thrice">Three Times Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="asNeeded">As Needed</option>
                </select>
              </div>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '6px' }}>Time *</label>
                <input type="time" name="time" required style={{
                  width: '100%', padding: '10px', borderRadius: '10px', border: `1px solid ${theme.border}`,
                  background: theme.bgCard, color: theme.text, fontSize: '14px',
                }} />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '6px' }}>Instructions</label>
                <textarea name="instructions" placeholder="e.g., Take with food" rows={2} style={{
                  width: '100%', padding: '10px', borderRadius: '10px', border: `1px solid ${theme.border}`,
                  background: theme.bgCard, color: theme.text, fontSize: '14px', resize: 'vertical',
                }} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowModal('medications')} style={{ ...styles.buttonSecondary, flex: 1 }}>Cancel</button>
                <button type="submit" style={{ ...styles.button, flex: 1 }}><Plus size={18} />Add</button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // CALENDAR MODAL
    if (showModal === 'calendar') {
      const today = new Date();
      const upcomingEvents = events.filter(e => new Date(e.date + ' ' + e.time) >= today && !e.completed);
      
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Calendar & Events</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            <button
              onClick={() => setShowModal('add-event')}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Plus size={18} />
              Add Event
            </button>

            {events.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <Calendar size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                <p style={{ color: theme.textMuted }}>No events scheduled</p>
              </div>
            ) : (
              <>
                {upcomingEvents.length > 0 && (
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                      Upcoming ({upcomingEvents.length})
                    </p>
                    {upcomingEvents.map(event => {
                      const isToday = event.date === today.toISOString().split('T')[0];
                      return (
                        <div key={event.id} style={{ ...styles.card, marginBottom: '10px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <div style={{ flex: 1 }}>
                              <p style={{ fontWeight: '600', color: theme.text, marginBottom: '4px' }}>{event.title}</p>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                <span style={{ fontSize: '12px', color: theme.textSecondary }}>
                                  <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                                  {isToday ? 'Today' : event.date}
                                </span>
                                <span style={{ fontSize: '12px', color: theme.textSecondary }}>
                                  <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
                                  {event.time}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete event "${event.title}"?`)) {
                                  deleteEvent(event.id);
                                }
                              }}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.error, padding: '4px' }}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <button
                            onClick={() => completeEvent(event.id)}
                            style={{ ...styles.button, width: '100%', fontSize: '13px', padding: '8px' }}
                          >
                            <Check size={16} /> Mark Complete
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      );
    }

    // ANALYTICS DASHBOARD MODAL
    if (showAnalyticsDashboard && analyticsData) {
      return (
        <div style={styles.modal} onClick={() => setShowAnalyticsDashboard(false)}>
          <div style={{...styles.modalContent, maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto'}} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: '700', color: theme.text, marginBottom: '4px' }}>Smart Analytics Dashboard</h3>
                <p style={{ fontSize: '13px', color: theme.textMuted }}>Real-time wellness insights</p>
              </div>
              <button onClick={() => setShowAnalyticsDashboard(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            {/* Wellness Score Overview */}
            <div style={{ ...styles.card, marginBottom: '16px', background: `linear-gradient(135deg, ${theme.primary}15, ${theme.secondary}15)` }}>
              <div style={{ textAlign: 'center', padding: '12px 0' }}>
                <p style={{ fontSize: '14px', color: theme.textMuted, marginBottom: '8px' }}>Overall Wellness Score (out of 110)</p>
                <div style={{ fontSize: '56px', fontWeight: '700', color: theme.primary, marginBottom: '12px' }}>
                  {analyticsData.wellnessScores.total}
                </div>
                <div style={{ display: 'inline-block', background: analyticsData.wellnessScores.total >= 90 ? theme.success : analyticsData.wellnessScores.total >= 70 ? theme.warning : theme.error, color: 'white', padding: '4px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
                  {analyticsData.wellnessScores.total >= 90 ? '🌟 Excellent' : analyticsData.wellnessScores.total >= 70 ? '⭐ Good' : '💪 Improving'}
                </div>
                <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '8px' }}>
                  Base: 100 points | Bonus: +10 for consistency
                </p>
              </div>
            </div>

            {/* Score Breakdown */}
            <div style={{ ...styles.card, marginBottom: '16px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: theme.text }}>Score Breakdown</h4>
              {[
                { label: 'Mental Wellness', value: analyticsData.wellnessScores.mental, max: 25, icon: '🧠', color: '#8b5cf6' },
                { label: 'Physical Fitness', value: analyticsData.wellnessScores.physical, max: 25, icon: '💪', color: theme.success },
                { label: 'Productivity', value: analyticsData.wellnessScores.productivity, max: 25, icon: '🚀', color: theme.secondary },
                { label: 'Health & Wellness', value: analyticsData.wellnessScores.health, max: 25, icon: '❤️', color: '#06b6d4' },
                { label: 'Consistency Bonus', value: analyticsData.wellnessScores.consistency, max: 10, icon: '🔥', color: '#ef4444' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: i < 4 ? '16px' : '0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '20px' }}>{item.icon}</span>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: theme.text }}>{item.label}</span>
                    </div>
                    <span style={{ fontSize: '16px', fontWeight: '700', color: item.color }}>
                      {Math.round(item.value)}/{item.max}
                    </span>
                  </div>
                  <div style={{ ...styles.progressBar, height: '8px' }}>
                    <div style={{ 
                      ...styles.progressFill((item.value / item.max) * 100, item.color),
                      transition: 'width 0.6s ease'
                    }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Trends Analysis */}
            {analyticsData.trends.length > 0 && (
              <div style={{ ...styles.card, marginBottom: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: theme.text }}>
                  📊 Trends & Patterns
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                  {analyticsData.trends.map((trend, i) => (
                    <div key={i} style={{
                      background: `${trend.color}10`,
                      border: `1px solid ${trend.color}30`,
                      borderRadius: '12px',
                      padding: '12px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '28px', marginBottom: '4px' }}>{trend.icon}</div>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: theme.text, marginBottom: '2px' }}>
                        {trend.category}
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: trend.color }}>
                        {trend.direction === 'up' ? '↑' : trend.direction === 'down' ? '↓' : '→'} {trend.percentage}
                        {trend.category !== 'Habits' && '%'}
                      </div>
                      <div style={{ fontSize: '10px', color: theme.textMuted }}>
                        {trend.direction === 'up' ? 'Improving' : trend.direction === 'down' ? 'Declining' : 'Stable'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Predictions & Milestones */}
            {analyticsData.predictions.length > 0 && (
              <div style={{ ...styles.card, marginBottom: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: theme.text }}>
                  🔮 Predictions & Milestones
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {analyticsData.predictions.map((pred, i) => (
                    <div key={i} style={{
                      background: theme.bgCard,
                      borderRadius: '12px',
                      padding: '14px',
                      border: `1px solid ${theme.border}`
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '24px' }}>{pred.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: theme.text, marginBottom: '2px' }}>
                            {pred.title}
                          </div>
                          <div style={{ fontSize: '12px', color: theme.textMuted }}>
                            {pred.type} • {pred.confidence} Confidence
                          </div>
                        </div>
                      </div>
                      <div style={{ fontSize: '13px', color: theme.primary, fontWeight: '600', marginBottom: '6px' }}>
                        📅 {pred.prediction}
                      </div>
                      <div style={{ ...styles.progressBar, height: '6px' }}>
                        <div style={styles.progressFill(pred.progress, theme.primary)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Smart Recommendations */}
            {analyticsData.recommendations.length > 0 && (
              <div style={{ ...styles.card, marginBottom: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: theme.text }}>
                  💡 Smart Recommendations
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {analyticsData.recommendations.map((rec, i) => (
                    <div key={i} style={{
                      background: `${rec.color}08`,
                      border: `1px solid ${rec.color}30`,
                      borderRadius: '12px',
                      padding: '14px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ fontSize: '22px' }}>{rec.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: theme.text }}>
                              {rec.title}
                            </span>
                            {rec.priority === 'high' && (
                              <span style={{
                                background: theme.error,
                                color: 'white',
                                padding: '2px 6px',
                                borderRadius: '6px',
                                fontSize: '9px',
                                fontWeight: '600'
                              }}>
                                HIGH PRIORITY
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '12px', color: theme.textMuted, marginBottom: '2px' }}>
                            {rec.category}
                          </div>
                          <div style={{ fontSize: '13px', color: theme.text, lineHeight: '1.5', marginTop: '6px' }}>
                            {rec.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Summary Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              <div style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
                <div style={{ fontSize: '28px', fontWeight: '700', color: theme.primary }}>
                  {analyticsData.summary.activeTrends}
                </div>
                <div style={{ fontSize: '12px', color: theme.textMuted }}>Active Trends</div>
              </div>
              <div style={{ ...styles.card, textAlign: 'center', padding: '16px' }}>
                <div style={{ fontSize: '28px', fontWeight: '700', color: theme.secondary }}>
                  {analyticsData.summary.upcomingMilestones}
                </div>
                <div style={{ fontSize: '12px', color: theme.textMuted }}>Milestones</div>
              </div>
            </div>

            <button
              onClick={() => setShowAnalyticsDashboard(false)}
              style={{ ...styles.button, width: '100%', marginTop: '16px' }}
            >
              Close Dashboard
            </button>
          </div>
        </div>
      );
    }

    // SOCIAL MODAL
    if (showModal === 'social') {
      return (
        <div style={styles.modal} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: theme.text }}>Social Hub</h3>
              <button onClick={() => setShowModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted }}>
                <X size={24} />
              </button>
            </div>

            {/* Share Progress Button */}
            <button
              onClick={() => {
                const shareData = {
                  mood: todayMood,
                  streak: user.streak,
                  level: user.level,
                  xp: user.xp,
                  habits: habits.length,
                  tasks: tasks.filter(t => t.completed).length,
                };
                shareProgress('daily', shareData);
              }}
              style={{ ...styles.button, width: '100%', marginBottom: '16px' }}
            >
              <Share2 size={18} />
              Share Today's Progress
            </button>

            {/* Achievements Section */}
            {achievements.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                  Your Achievements ({achievements.length})
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {achievements.map(achievement => (
                    <div key={achievement.id} style={{
                      ...styles.card,
                      textAlign: 'center',
                      padding: '12px',
                    }}>
                      <div style={{ fontSize: '28px', marginBottom: '4px' }}>🏆</div>
                      <p style={{ fontSize: '11px', fontWeight: '600', color: theme.text, lineHeight: '1.3' }}>{achievement.name}</p>
                      <span style={{ fontSize: '10px', color: theme.primary }}>+{achievement.xp} XP</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Social Feed */}
            <div>
              <p style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: theme.textMuted, marginBottom: '12px' }}>
                Your Activity Feed
              </p>
              {socialFeed.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <Users size={48} color={theme.textMuted} style={{ marginBottom: '12px' }} />
                  <p style={{ color: theme.textMuted, fontSize: '14px' }}>Share your progress to see it here!</p>
                </div>
              ) : (
                socialFeed.map(post => (
                  <div key={post.id} style={{ ...styles.card, marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: theme.primaryGradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '700',
                      }}>
                        {user.name.charAt(0)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: '600', color: theme.text, fontSize: '14px' }}>{user.name}</p>
                        <span style={{ fontSize: '11px', color: theme.textMuted }}>{formatDate(post.timestamp)}</span>
                      </div>
                      <span style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        color: theme.primary,
                        background: `${theme.primary}20`,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        textTransform: 'uppercase',
                      }}>
                        {post.type}
                      </span>
                    </div>
                    {post.type === 'daily' && post.data && (
                      <div>
                        <p style={{ fontSize: '14px', color: theme.text, marginBottom: '10px' }}>
                          Shared today's progress!
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                          <div style={{ ...styles.card, padding: '8px', textAlign: 'center', background: theme.bgCard }}>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: theme.primary }}>{post.data.streak}</div>
                            <div style={{ fontSize: '10px', color: theme.textMuted }}>Day Streak</div>
                          </div>
                          <div style={{ ...styles.card, padding: '8px', textAlign: 'center', background: theme.bgCard }}>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: theme.success }}>{post.data.tasks}</div>
                            <div style={{ fontSize: '10px', color: theme.textMuted }}>Tasks Done</div>
                          </div>
                          <div style={{ ...styles.card, padding: '8px', textAlign: 'center', background: theme.bgCard }}>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: theme.warning }}>Lv{post.data.level}</div>
                            <div style={{ fontSize: '10px', color: theme.textMuted }}>Level</div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '10px', paddingTop: '10px', borderTop: `1px solid ${theme.border}` }}>
                      <button
                        onClick={() => likePost(post.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: theme.error,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '13px',
                        }}
                      >
                        <Heart size={16} fill={post.likes > 0 ? theme.error : 'none'} />
                        {post.likes > 0 && post.likes}
                      </button>
                      <button
                        onClick={() => {
                          setTempData({ postId: post.id });
                          setShowModal('add-comment');
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: theme.primary,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '13px',
                        }}
                      >
                        <MessageCircle size={16} />
                        {post.comments.length > 0 && post.comments.length}
                      </button>
                    </div>
                    {post.comments.length > 0 && (
                      <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: `1px solid ${theme.border}` }}>
                        {post.comments.slice(0, 2).map(comment => (
                          <div key={comment.id} style={{ fontSize: '13px', color: theme.textSecondary, marginBottom: '6px' }}>
                            <span style={{ fontWeight: '600', color: theme.text }}>You:</span> {comment.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div style={{
      ...styles.container,
      maxWidth: '480px',
      margin: '0 auto',
      position: 'relative',
    }}>
      <NotificationBanner />
      <SyncStatusIndicator />
      <OfflineBanner />
      {renderContent()}
      
      <nav style={styles.nav}>
        {[
          { id: 'home', icon: <Home size={22} />, label: 'Home' },
          { id: 'fitness', icon: <Activity size={22} />, label: 'Fitness' },
          { id: 'mindfulness', icon: <Brain size={22} />, label: 'Mind' },
          { id: 'productivity', icon: <Target size={22} />, label: 'Tasks' },
          { id: 'favorites', icon: <Heart size={22} />, label: 'Saved' },
          { id: 'profile', icon: <User size={22} />, label: 'Profile' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={styles.navButton(activeTab === tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {renderModal()}
      
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        * {
          -webkit-tap-highlight-color: transparent;
        }
        
        input::placeholder, textarea::placeholder {
          color: ${theme.textMuted};
        }
        
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: ${theme.border};
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}

export default App;
