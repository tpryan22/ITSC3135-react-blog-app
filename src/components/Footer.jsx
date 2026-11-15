import { Link } from "react-router";

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Have a question? <Link to="/contact">Contact Me</Link>
      </p>
      <p>© 2026 My Blog. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
