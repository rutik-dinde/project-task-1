
import React, { useState } from "react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
  e.preventDefault();

  setStatus("Sending message...");

  try {
    const response = await fetch("http://localhost:8080/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message
      })
    });

    if (response.ok) {
      const result = await response.text();
      setStatus(result);

      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } else {
      setStatus("Failed to send message. Please try again.");
    }

  } catch (error) {
    console.error("Error:", error);
    setStatus("Server error. Please try again later.");
  }
}

  return (
    <section className="contact section" id="contact">

      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            Have a project or opportunity in mind?
            Feel free to contact me.
          </p>

          <div className="contact-item">
            <strong>Email</strong>
            <span>your-email@example.com</span>
          </div>

          <div className="contact-item">
            <strong>Location</strong>
            <span>Pune, Maharashtra, India</span>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="primary-btn">
            Send Message
          </button>

          {status && <p className="form-status">{status}</p>}

        </form>

      </div>

    </section>
  );
}

export default Contact;
