import {
  createContext,
  useContext,
  useState,
} from "react";

import {
  getUsers,
  saveUsers,
  getCurrentUser,
  saveCurrentUser,
  removeCurrentUser,
} from "../utils/storage";


// Create Context
const AuthContext = createContext(null);


// Auth Provider
export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(
    getCurrentUser()
  );


  // =========================
  // SIGNUP
  // =========================

  const signup = (name, email, password) => {

    const users = getUsers();

    const existingUser = users.find(
      (item) => item.email === email
    );

    if (existingUser) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password,
    };

    users.push(newUser);

    saveUsers(users);

    return {
      success: true,
      message: "Account created successfully",
    };
  };


  // =========================
  // LOGIN
  // =========================

  const login = (email, password) => {

    const users = getUsers();

    const foundUser = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
    };

    saveCurrentUser(loggedInUser);

    setUser(loggedInUser);

    return {
      success: true,
      message: "Login successful",
    };
  };


  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    removeCurrentUser();

    setUser(null);
  };


  // =========================
  // PROVIDER
  // =========================

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


// =========================
// useAuth HOOK
// =========================

export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};