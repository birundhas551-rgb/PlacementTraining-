
import { useState } from "react";

function Page3() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="contact-page">

      <section className="page-heading">
        <span className="tag">GET IN TOUCH</span>

        <h1>
          Let's Start a <span>Conversation.</span>
        </h1>

        <p>
          Have a question or an idea? We'd love to hear from you.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <span className="tag">CONTACT NOVA</span>

          <h2>Let's connect.</h2>

          <p>
            Every great project begins with a conversation.
            Send us a message and let's create something special.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <h3>Email</h3>
              <p>hello@nova.example</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>🌐</span>
            <div>
              <h3>Website</h3>
              <p>www.nova.example</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>Send us a message</h2>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="primary-btn">
            Send Message ↗
          </button>

          {submitted && (
            <p className="success-message">
              ✓ Message submitted successfully!
            </p>
          )}

        </form>
      </section>
    </div>
  );
}

export default Page3;
