import { useContext } from "react";
import { NavLink } from "react-router";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="site-nav">
      <NavLink to="/" end>
        Home
      </NavLink>

      <NavLink to="/contact">
        Contact
      </NavLink>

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
