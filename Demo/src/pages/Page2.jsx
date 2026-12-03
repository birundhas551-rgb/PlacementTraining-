
import { Link } from "react-router-dom";

function Page2() {
  const features = [
    {
      icon: "🎨",
      title: "Creative Design",
      description: "Beautiful layouts with modern visual experiences."
    },
    {
      icon: "⚡",
      title: "Fast Performance",
      description: "Smooth and efficient web experiences."
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "Works beautifully on mobile, tablet and desktop."
    },
    {
      icon: "🔒",
      title: "Security",
      description: "A focus on safe and reliable user experiences."
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Fresh ideas combined with modern technology."
    },
    {
      icon: "🌐",
      title: "Web Solutions",
      description: "Interactive experiences built for the web."
    }
  ];

  return (
    <div className="content-page">

      <section className="page-heading">
        <span className="tag">WHAT WE OFFER</span>

        <h1>
          Explore Our <span>Features.</span>
        </h1>

        <p>
          Discover the elements that make NOVA unique.
        </p>
      </section>

      <section className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">
              {feature.icon}
            </div>

            <h2>{feature.title}</h2>

            <p>{feature.description}</p>

            <span className="card-arrow">
              0{index + 1} ↗
            </span>
          </div>
        ))}
      </section>

      <section className="cta-section">
        <span className="tag">LET'S CREATE</span>

        <h2>Have an idea in mind?</h2>

        <p>
          Let's turn your ideas into something amazing.
        </p>

        <Link to="/page3" className="primary-btn">
          Get In Touch ↗
        </Link>
      </section>

    </div>
  );
}

export default Page2;
