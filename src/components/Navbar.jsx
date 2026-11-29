import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const { user, isAuthenticated, logout } =
    useContext(AuthContext);

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <nav className="site-nav">

      <NavLink to="/" end>
        Home
      </NavLink>

      <NavLink to="/posts">
        Blog Posts
      </NavLink>

      <NavLink to="/contact">
        Contact
      </NavLink>

      {isAuthenticated ? (
        <>
          <span className="nav-user">
            Hi, {user.username}!
          </span>

          <button
            type="button"
            className="theme-toggle"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <NavLink to="/login">
          Login
        </NavLink>
      )}

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

    </nav>
  );
}

export default Navbar;