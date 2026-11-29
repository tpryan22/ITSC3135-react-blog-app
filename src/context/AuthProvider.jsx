import { useState } from "react";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("blogUser")
      );

      return savedUser?.username === "student"
        ? savedUser
        : null;
    } catch {
      return null;
    }
  });

  function login(username, password) {
    if (
      username.trim() !== "student" ||
      password !== "blog123"
    ) {
      return false;
    }

    const loggedInUser = { username: "student" };

    localStorage.setItem(
      "blogUser",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);
    return true;
  }

  function logout() {
    localStorage.removeItem("blogUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;