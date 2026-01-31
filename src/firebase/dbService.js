// Firebase Firestore Database Service
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  arrayUnion,
  arrayRemove,
  increment
} from 'firebase/firestore';
import { db } from './config';

// Check if Firestore is properly configured
const isFirestoreConfigured = () => {
  try {
    return db && db.app && db.app.options.apiKey !== 'YOUR_API_KEY';
  } catch {
    return false;
  }
};

// ==================== USER DATA ====================

// Save user profile to Firestore
export const saveUserProfile = async (userId, userData) => {
  if (!isFirestoreConfigured()) {
    console.log('Firestore not configured, data saved locally only');
    return { error: null };
  }
  
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      ...userData,
      updatedAt: serverTimestamp(),
      createdAt: userData.createdAt || serverTimestamp()
    }, { merge: true });
    return { error: null };
  } catch (error) {
    console.error('Error saving user profile:', error);
    return { error: error.message };
  }
};

// Get user profile from Firestore
export const getUserProfile = async (userId) => {
  if (!isFirestoreConfigured()) {
    return { data: null, error: null };
  }
  
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return { data: userSnap.data(), error: null };
    }
    return { data: null, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return { data: null, error: error.message };
  }
};

// Subscribe to user profile changes (real-time)
export const subscribeToUserProfile = (userId, callback) => {
  if (!isFirestoreConfigured()) {
    return () => {};
  }
  
  const userRef = doc(db, 'users', userId);
  return onSnapshot(userRef, (doc) => {
    if (doc.exists()) {
      callback({ data: doc.data(), error: null });
    } else {
      callback({ data: null, error: 'User not found' });
    }
  }, (error) => {
    callback({ data: null, error: error.message });
  });
};

// ==================== APP DATA SYNC ====================

// Save all app data to cloud
export const syncDataToCloud = async (userId, data) => {
  if (!isFirestoreConfigured()) {
    console.log('Firestore not configured, data saved locally only');
    return { error: null, syncedAt: new Date().toISOString() };
  }
  
  try {
    const batch = writeBatch(db);
    
    // User main data
    const userDataRef = doc(db, 'users', userId, 'appData', 'main');
    batch.set(userDataRef, {
      ...data,
      syncedAt: serverTimestamp()
    }, { merge: true });
    
    await batch.commit();
    return { error: null, syncedAt: new Date().toISOString() };
  } catch (error) {
    console.error('Error syncing data to cloud:', error);
    return { error: error.message };
  }
};

// Get all app data from cloud
export const getDataFromCloud = async (userId) => {
  if (!isFirestoreConfigured()) {
    return { data: null, error: null };
  }
  
  try {
    const userDataRef = doc(db, 'users', userId, 'appData', 'main');
    const dataSnap = await getDoc(userDataRef);
    
    if (dataSnap.exists()) {
      return { data: dataSnap.data(), error: null };
    }
    return { data: null, error: null }; // No data yet, not an error
  } catch (error) {
    console.error('Error getting data from cloud:', error);
    return { data: null, error: error.message };
  }
};

// Subscribe to data changes (real-time sync)
export const subscribeToDataChanges = (userId, callback) => {
  if (!isFirestoreConfigured()) {
    return () => {};
  }
  
  const userDataRef = doc(db, 'users', userId, 'appData', 'main');
  return onSnapshot(userDataRef, (doc) => {
    if (doc.exists()) {
      callback({ data: doc.data(), error: null });
    } else {
      callback({ data: null, error: null });
    }
  }, (error) => {
    callback({ data: null, error: error.message });
  });
};

// ==================== SPECIFIC DATA OPERATIONS ====================

// Save mood entry
export const saveMoodEntry = async (userId, moodEntry) => {
  if (!isFirestoreConfigured()) {
    return { error: null };
  }
  
  try {
    const moodRef = doc(db, 'users', userId, 'moods', moodEntry.id);
    await setDoc(moodRef, {
      ...moodEntry,
      createdAt: serverTimestamp()
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Get mood history
export const getMoodHistory = async (userId, limitCount = 30) => {
  try {
    const moodsRef = collection(db, 'users', userId, 'moods');
    const q = query(moodsRef, orderBy('createdAt', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    
    const moods = [];
    querySnapshot.forEach((doc) => {
      moods.push({ id: doc.id, ...doc.data() });
    });
    
    return { data: moods, error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

// Save journal entry
export const saveJournalEntry = async (userId, entry) => {
  try {
    const entryRef = doc(db, 'users', userId, 'journal', entry.id);
    await setDoc(entryRef, {
      ...entry,
      updatedAt: serverTimestamp()
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Get journal entries
export const getJournalEntries = async (userId, limitCount = 50) => {
  try {
    const journalRef = collection(db, 'users', userId, 'journal');
    const q = query(journalRef, orderBy('date', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    
    const entries = [];
    querySnapshot.forEach((doc) => {
      entries.push({ id: doc.id, ...doc.data() });
    });
    
    return { data: entries, error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

// ==================== SOCIAL FEATURES ====================

// Get community posts
export const getCommunityPosts = async (limitCount = 20) => {
  try {
    const postsRef = collection(db, 'communityPosts');
    const q = query(postsRef, orderBy('createdAt', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    
    const posts = [];
    querySnapshot.forEach((doc) => {
      posts.push({ id: doc.id, ...doc.data() });
    });
    
    return { data: posts, error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

// Create community post
export const createCommunityPost = async (userId, userName, content, type = 'achievement') => {
  try {
    const postRef = doc(collection(db, 'communityPosts'));
    await setDoc(postRef, {
      userId,
      userName,
      content,
      type,
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: serverTimestamp()
    });
    return { id: postRef.id, error: null };
  } catch (error) {
    return { id: null, error: error.message };
  }
};

// Like a post
export const likePost = async (postId, userId) => {
  try {
    const postRef = doc(db, 'communityPosts', postId);
    await updateDoc(postRef, {
      likes: increment(1),
      likedBy: arrayUnion(userId)
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Unlike a post
export const unlikePost = async (postId, userId) => {
  try {
    const postRef = doc(db, 'communityPosts', postId);
    await updateDoc(postRef, {
      likes: increment(-1),
      likedBy: arrayRemove(userId)
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Add comment to post
export const addCommentToPost = async (postId, userId, userName, text) => {
  try {
    const postRef = doc(db, 'communityPosts', postId);
    const comment = {
      id: Date.now().toString(),
      userId,
      userName,
      text,
      createdAt: new Date().toISOString()
    };
    await updateDoc(postRef, {
      comments: arrayUnion(comment)
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// ==================== LEADERBOARD ====================

// Update user stats for leaderboard
export const updateLeaderboardStats = async (userId, userName, stats) => {
  try {
    const leaderboardRef = doc(db, 'leaderboard', userId);
    await setDoc(leaderboardRef, {
      userName,
      ...stats,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Get leaderboard
export const getLeaderboard = async (sortBy = 'totalXP', limitCount = 50) => {
  try {
    const leaderboardRef = collection(db, 'leaderboard');
    const q = query(leaderboardRef, orderBy(sortBy, 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    
    const leaders = [];
    querySnapshot.forEach((doc) => {
      leaders.push({ id: doc.id, ...doc.data() });
    });
    
    return { data: leaders, error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

// ==================== DATA EXPORT ====================

// Export all user data
export const exportUserData = async (userId) => {
  try {
    const userData = {};
    
    // Get main data
    const mainData = await getDataFromCloud(userId);
    if (mainData.data) {
      userData.appData = mainData.data;
    }
    
    // Get moods
    const moods = await getMoodHistory(userId, 1000);
    userData.moods = moods.data;
    
    // Get journal
    const journal = await getJournalEntries(userId, 1000);
    userData.journal = journal.data;
    
    // Get user profile
    const profile = await getUserProfile(userId);
    userData.profile = profile.data;
    
    return { 
      data: userData, 
      error: null,
      exportedAt: new Date().toISOString()
    };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

// ==================== DELETE USER DATA ====================

// Delete all user data (for account deletion)
export const deleteAllUserData = async (userId) => {
  try {
    const batch = writeBatch(db);
    
    // Delete main data
    batch.delete(doc(db, 'users', userId, 'appData', 'main'));
    
    // Delete user profile
    batch.delete(doc(db, 'users', userId));
    
    // Delete leaderboard entry
    batch.delete(doc(db, 'leaderboard', userId));
    
    await batch.commit();
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

export default {
  saveUserProfile,
  getUserProfile,
  subscribeToUserProfile,
  syncDataToCloud,
  getDataFromCloud,
  subscribeToDataChanges,
  saveMoodEntry,
  getMoodHistory,
  saveJournalEntry,
  getJournalEntries,
  getCommunityPosts,
  createCommunityPost,
  likePost,
  unlikePost,
  addCommentToPost,
  updateLeaderboardStats,
  getLeaderboard,
  exportUserData,
  deleteAllUserData
};
