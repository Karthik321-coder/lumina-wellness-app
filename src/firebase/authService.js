// Firebase Authentication Service
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  sendEmailVerification,
  updateEmail,
  updatePassword,
  deleteUser,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { auth, googleProvider } from './config';

// Check if Firebase is properly configured
const isFirebaseConfigured = () => {
  try {
    return auth && auth.app && auth.app.options.apiKey !== 'YOUR_API_KEY';
  } catch {
    return false;
  }
};

// Sign up with email and password
export const signUpWithEmail = async (email, password, displayName) => {
  if (!isFirebaseConfigured()) {
    // Fallback to local-only mode
    console.log('Firebase not configured, using local authentication');
    return { 
      success: true,
      user: { 
        uid: 'local_' + Date.now(), 
        email, 
        displayName,
        emailVerified: false 
      }, 
      error: null 
    };
  }
  
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile with display name
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }
    
    // Send email verification
    try {
      await sendEmailVerification(userCredential.user);
    } catch (e) {
      console.log('Email verification failed:', e);
    }
    
    return { success: true, user: userCredential.user, error: null };
  } catch (error) {
    return { success: false, user: null, error: getErrorMessage(error.code) };
  }
};

// Sign in with email and password
export const signInWithEmail = async (email, password) => {
  if (!isFirebaseConfigured()) {
    // Fallback to local-only mode
    console.log('Firebase not configured, using local authentication');
    return { 
      success: true,
      user: { 
        uid: 'local_' + Date.now(), 
        email, 
        displayName: email.split('@')[0],
        emailVerified: false 
      }, 
      error: null 
    };
  }
  
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user, error: null };
  } catch (error) {
    return { success: false, user: null, error: getErrorMessage(error.code) };
  }
};

// Sign in with Google
export const signInWithGoogle = async () => {
  if (!isFirebaseConfigured()) {
    return { success: false, user: null, error: 'Firebase not configured. Google Sign-In requires Firebase setup.' };
  }
  
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { success: true, user: result.user, error: null };
  } catch (error) {
    return { success: false, user: null, error: getErrorMessage(error.code) };
  }
};

// Sign out
export const logOut = async () => {
  if (!isFirebaseConfigured()) {
    return { success: true, error: null };
  }
  
  try {
    await signOut(auth);
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
};

// Reset password
export const resetPassword = async (email) => {
  if (!isFirebaseConfigured()) {
    return { success: false, error: 'Firebase not configured. Password reset requires Firebase setup.' };
  }
  
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
};

// Update user profile
export const updateUserProfile = async (displayName, photoURL) => {
  if (!isFirebaseConfigured()) {
    return { success: true, error: null };
  }
  
  try {
    const user = auth.currentUser;
    if (user) {
      await updateProfile(user, { displayName, photoURL });
      return { success: true, error: null };
    }
    return { success: false, error: 'No user logged in' };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
};

// Update user email
export const updateUserEmail = async (newEmail, currentPassword) => {
  try {
    const user = auth.currentUser;
    if (user && user.email) {
      // Re-authenticate first
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updateEmail(user, newEmail);
      return { error: null };
    }
    return { error: 'No user logged in' };
  } catch (error) {
    return { error: getErrorMessage(error.code) };
  }
};

// Update user password
export const updateUserPassword = async (currentPassword, newPassword) => {
  try {
    const user = auth.currentUser;
    if (user && user.email) {
      // Re-authenticate first
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      return { error: null };
    }
    return { error: 'No user logged in' };
  } catch (error) {
    return { error: getErrorMessage(error.code) };
  }
};

// Delete user account
export const deleteUserAccount = async (currentPassword) => {
  try {
    const user = auth.currentUser;
    if (user && user.email) {
      // Re-authenticate first
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await deleteUser(user);
      return { error: null };
    }
    return { error: 'No user logged in' };
  } catch (error) {
    return { error: getErrorMessage(error.code) };
  }
};

// Subscribe to auth state changes
export const subscribeToAuthChanges = (callback) => {
  if (!isFirebaseConfigured()) {
    // Return a no-op unsubscribe function
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

// Get current user
export const getCurrentUser = () => {
  if (!isFirebaseConfigured()) {
    return null;
  }
  return auth.currentUser;
};

// Helper function to get user-friendly error messages
const getErrorMessage = (errorCode) => {
  const errorMessages = {
    'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/operation-not-allowed': 'Email/password sign-in is not enabled.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
    'auth/popup-closed-by-user': 'Sign-in was cancelled.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/requires-recent-login': 'Please sign in again to complete this action.',
    'auth/invalid-credential': 'Invalid credentials. Please try again.',
  };
  
  return errorMessages[errorCode] || 'An error occurred. Please try again.';
};

export default {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  logOut,
  resetPassword,
  updateUserProfile,
  updateUserEmail,
  updateUserPassword,
  deleteUserAccount,
  subscribeToAuthChanges,
  getCurrentUser
};
