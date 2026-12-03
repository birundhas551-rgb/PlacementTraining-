
import { Link } from "react-router-dom";

function Page1() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="tag">
            ✦ WELCOME TO THE NEXT GENERATION
          </span>

          <h1>
            Design your
            <br />
            <span>Digital Future.</span>
          </h1>

          <p>
            Explore creativity, innovation and technology.
            We bring beautiful ideas to life through modern
            digital experiences.
          </p>

          <div className="hero-buttons">
            <Link to="/page2" className="primary-btn">
              Explore More ↗
            </Link>

            <Link to="/page3" className="secondary-btn">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="hero-circle">
            <span>✦</span>
            <h2>NOVA</h2>
            <p>THINK BEYOND</p>
          </div>

          <div className="floating-card card-one">
            ✨ Creative
          </div>

          <div className="floating-card card-two">
            🚀 Innovative
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <h2>100+</h2>
          <p>Creative Ideas</p>
        </div>

        <div>
          <h2>50+</h2>
          <p>Projects</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Innovation</p>
        </div>

        <div>
          <h2>100%</h2>
          <p>Passion</p>
        </div>
      </section>

      <section className="intro-section">
        <span className="tag">WHO WE ARE</span>

        <h2>
          Creativity meets <span>Technology.</span>
        </h2>

        <p>
          NOVA is a modern digital experience created to
          demonstrate the power of design, creativity and
          interactive web development.
        </p>

        <Link to="/page2" className="text-link">
          Discover our features →
        </Link>
      </section>

      <section className="home-cta">
        <h2>Ready to explore something new?</h2>
        <p>Discover the possibilities with NOVA.</p>
        <Link to="/page2" className="primary-btn">
          Explore NOVA ↗
        </Link>
      </section>

    </div>
  );
}

export default Page1;
