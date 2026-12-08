import { useState } from "react";
import { googleLogout } from "@react-oauth/google";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    googleLogout();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <Login onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return <Home user={user} onLogout={handleLogout} />;
}

export default App;