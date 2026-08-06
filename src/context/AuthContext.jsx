import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        setIsGuest(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Register with Email & Password + Send Email Verification
  const registerWithEmailPassword = async (email, password, fullName) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      // Update display name
      await updateProfile(res.user, {
        displayName: fullName,
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      });
      // Send Email Verification
      await sendEmailVerification(res.user);
      addToast('Account created! A verification link has been sent to your email address.', 'success');
      return res.user;
    } catch (error) {
      console.error('Registration error:', error);
      let errorMsg = error.message;
      if (error.code === 'auth/email-already-in-use') {
        errorMsg = 'An account with this email already exists.';
      } else if (error.code === 'auth/weak-password') {
        errorMsg = 'Password should be at least 6 characters long.';
      } else if (error.code === 'auth/invalid-email') {
        errorMsg = 'Please provide a valid email address.';
      }
      addToast(errorMsg, 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login with Email & Password
  const loginWithEmailPassword = async (email, password) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      addToast(`Welcome back, ${res.user.displayName || 'Student'}!`, 'success');
      return res.user;
    } catch (error) {
      console.error('Login error:', error);
      let errorMsg = error.message;
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMsg = 'Invalid email or password. Please check your credentials.';
      }
      addToast(errorMsg, 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Resend Email Verification
  const resendVerificationEmail = async () => {
    if (auth.currentUser) {
      try {
        await sendEmailVerification(auth.currentUser);
        addToast('Verification email resent! Check your inbox/spam folder.', 'success');
      } catch (error) {
        addToast(error.message || 'Failed to resend verification email.', 'error');
      }
    }
  };

  // Send Password Reset Link
  const sendResetEmail = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      addToast('Password reset link sent to your email!', 'success');
    } catch (error) {
      addToast(error.message || 'Failed to send password reset link.', 'error');
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      setIsGuest(false);
      addToast('Signed out successfully.', 'info');
    } catch (error) {
      addToast('Error signing out.', 'error');
    }
  };

  // Guest Demo Mode
  const loginAsGuest = () => {
    setIsGuest(true);
    addToast('Logged in as Guest Explorer.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isGuest,
        loading,
        registerWithEmailPassword,
        loginWithEmailPassword,
        resendVerificationEmail,
        sendResetEmail,
        logout,
        loginAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
