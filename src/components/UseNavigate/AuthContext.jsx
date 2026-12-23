import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Demo default user; starts with Lakshman if nothing was registered yet
  const [registeredUser, setRegisteredUser] = useState({
    username: "Lakshman",
    password: "abc@123",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const registerUser = (username, password) => {
    setRegisteredUser({ username: username.trim(), password });
  };

  const loginUser = (username, password) => {
    const isValid =
      registeredUser &&
      username.trim() === registeredUser.username &&
      password === registeredUser.password;

    setIsLoggedIn(isValid);
    return isValid;
  };

  return (
    <AuthContext.Provider
      value={{ registeredUser, isLoggedIn, registerUser, loginUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
