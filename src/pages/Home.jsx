
import { Link } from "react-router-dom";
import cropFeatureImage from "../assets/crop.jpg";
import weatherFeatureImage from "../assets/weather.jpg";
import communityFeatureImage from "../assets/community.jpg";
import "./Home.css";

const features = [
  {
    icon: "🌾",
    image: cropFeatureImage,
    imageAlt: "Healthy crop growing in a field",
    title: "Smart Crop Management",
    description:
      "Organise your farming activities and explore crop recommendations based on your farming conditions."
  },
  {
    icon: "🌦️",
    image: weatherFeatureImage,
    imageAlt: "Weather monitoring over agricultural farmland",
    title: "Weather Insights",
    description:
      "Access weather information and understand how changing conditions may affect your farming activities."
  },
  {
    icon: "📈",
    image: communityFeatureImage,
    imageAlt: "Farmers sharing agricultural knowledge",
    title: "Agricultural Insights",
    description:
      "Explore useful agricultural information and make more informed farming decisions."
  }
];

function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-label">
            🌱 SMART AGRICULTURE PLATFORM
          </span>

          <h1>
            Growing a Better
            <br />
            <span>Future Together.</span>
          </h1>

          <p>
            Empowering farmers with smarter tools, useful insights
            and technology to make every farming decision count.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="hero-primary-btn">
              Explore FarmOrbit →
            </Link>

            <a href="#features" className="hero-secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-note">
            Built for farmers. Designed for growth.
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="intro-section">
        <div className="intro-content">
          <span className="section-tag">WELCOME TO FARMORBIT</span>

          <h2>
            Bringing Technology
            <br />
            <span>Closer to Agriculture.</span>
          </h2>

          <p>
            Agriculture is the foundation of our future.
            FarmOrbit brings farming information and useful digital
            tools together in one accessible platform.
            Our goal is to make agricultural technology simpler
            and more accessible for everyone.
          </p>
        </div>

        <div className="intro-highlight">
          <div className="intro-icon">🌿</div>
          <h3>Smarter Farming Starts Here</h3>
          <p>
            One platform to explore your farm, understand conditions
            and discover better agricultural practices.
          </p>
        </div>
      </section>

      {/* FEATURES */}

      <section className="features-section" id="features">

        <div className="section-heading">
          <span className="section-tag">WHAT WE OFFER</span>

          <h2>
            Everything You Need
            <br />
            <span>To Grow Better.</span>
          </h2>

          <p>
            Explore tools designed to support everyday farming needs.
          </p>
        </div>

        <div className="feature-grid">

          {features.map((feature, index) => (
            <article className="feature-card" key={index}>
              <div className="feature-image">
                <img src={feature.image} alt={feature.imageAlt} />
              </div>

              <div className="feature-card-content">
                <div className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <Link to="/login" className="feature-link">
                  Explore feature <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* ABOUT */}

      <section className="about-section" id="about">

        <div className="about-image">
          <div className="about-image-label">
            <span>🌱</span>
            Agriculture meets innovation
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">OUR PURPOSE</span>

          <h2>
            Making Agriculture
            <br />
            <span>More Connected.</span>
          </h2>

          <p>
            FarmOrbit is designed to bridge the gap between
            traditional farming practices and modern technology.
            We aim to provide farmers with accessible information
            and digital tools that support informed decisions.
          </p>

          <div className="about-points">
            <div>✓ Easy-to-use digital tools</div>
            <div>✓ Useful agricultural information</div>
            <div>✓ Farmer-focused experience</div>
          </div>

          <Link to="/register" className="about-button">
            Join FarmOrbit →
          </Link>
        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="cta-section" id="contact">

        <span>🌿 YOUR FARMING JOURNEY STARTS HERE</span>

        <h2>
          Let's Grow Something
          <br />
          <span>Great Together.</span>
        </h2>

        <p>
          Take the next step towards a more informed
          and connected farming experience.
        </p>

        <Link to="/register" className="cta-button">
          Get Started Today →
        </Link>

      </section>

    </main>
  );
}

export default Home;
