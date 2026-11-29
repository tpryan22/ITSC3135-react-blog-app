import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";

function HomePage() {
  const { user, isAuthenticated } = useContext(AuthContext);

  return (
    <div className="home-page">
      <section className="hero-section">

        <p className="hero-tagline">
          LEARN • CREATE • CONNECT
        </p>

        <h1>
          {isAuthenticated
            ? `Welcome back, ${user.username}!`
            : "Welcome to My Blog!"}
        </h1>

        <p>
          Explore a space dedicated to learning,
          programming, and web development. Discover
          posts, share your thoughts, and join the
          conversation.
        </p>

        <div className="hero-actions">
          {!isAuthenticated && (
            <Link to="/login" className="primary-button">
              Login
            </Link>
          )}

          <Link to="/posts" className="secondary-button">
            Explore Blog
          </Link>
        </div>
      </section>

      <section className="home-features">

        <article className="feature-card">
          <h2>Discover Posts</h2>
          <p>
            Explore articles and discover new ideas
            from our dynamic blog feed.
          </p>
          <Link to="/posts/1">
            Preview a post →
          </Link>
        </article>

        <article className="feature-card">
          <h2>Join the Conversation</h2>
          <p>
            Log in to leave comments and share
            your thoughts with others.
          </p>
        </article>

        <article className="feature-card">
          <h2>Make It Your Own</h2>
          <p>
            Switch between light and dark mode for
            a comfortable reading experience.
          </p>
        </article>

      </section>
    </div>
  );
}

export default HomePage;