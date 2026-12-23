import { message } from "antd";
import React, { createContext, useState, useContext, ReactNode } from "react";

const AuthContext = createContext();

// Returns null instead of crashing when the stored value is not valid JSON
const readStoredJson = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || null;
  } catch {
    return null;
  }
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(readStoredJson("user"));

  const [fcmToken, setFcmToken] = useState(readStoredJson("fcmToken"));

  const getFcmToken = (newToken) => {
    setFcmToken(newToken);
    localStorage.setItem("fcmToken", JSON.stringify(newToken));
  };

  const getCurrentUser = (newUser) => {
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const login = (newToken) => {
    setToken(newToken);
    console.log("auth const", newToken);
    localStorage.setItem("token", newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
        getCurrentUser,
        user,
        getFcmToken,
        fcmToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
