import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Custom hook — use this anywhere to get user info
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem("vislearn_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // SIGN UP — save new user to localStorage
  function signup(name, email, password) {
    // Get existing users list
    const users = JSON.parse(localStorage.getItem("vislearn_users") || "[]");

    // Check if email already exists
    const exists = users.find((u) => u.email === email);
    if (exists) {
      throw new Error("An account with this email already exists.");
    }

    // Check password length
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }

    // Create new user object
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
      progress: {},
      completedTopics: [],
      avatar: name[0].toUpperCase(),
    };

    // Save to users list
    users.push(newUser);
    localStorage.setItem("vislearn_users", JSON.stringify(users));

    // Log them in immediately
    const { password: _, ...safeUser } = newUser;
    localStorage.setItem("vislearn_user", JSON.stringify(safeUser));
    setUser(safeUser);
    return safeUser;
  }

  // SIGN IN — check credentials
  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("vislearn_users") || "[]");
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!found) {
      throw new Error("Incorrect email or password. Please try again.");
    }

    const { password: _, ...safeUser } = found;
    localStorage.setItem("vislearn_user", JSON.stringify(safeUser));
    setUser(safeUser);
    return safeUser;
  }

  // SIGN OUT
  function logout() {
    localStorage.removeItem("vislearn_user");
    setUser(null);
  }

  // UPDATE PROGRESS — called when user completes a topic
  function updateProgress(topic) {
    if (!user) return;
    const updatedUser = {
      ...user,
      completedTopics: [...new Set([...user.completedTopics, topic])],
    };
    localStorage.setItem("vislearn_user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    // Also update in users list
    const users = JSON.parse(localStorage.getItem("vislearn_users") || "[]");
    const index = users.findIndex((u) => u.id === user.id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedUser };
      localStorage.setItem("vislearn_users", JSON.stringify(users));
    }
  }

  const value = {
    user,
    signup,
    login,
    logout,
    updateProgress,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
