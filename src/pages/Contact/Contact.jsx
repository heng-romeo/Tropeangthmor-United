
import { useState } from "react";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  CheckCircle,
  Globe,
  Camera,
  Play,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demo only
    console.log("Contact Form:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-content">

          <span className="contact-subtitle">
            GET IN TOUCH
          </span>

          <h1>
            CONTACT <strong>US</strong>
          </h1>

          <p>
            Have a question, partnership idea, or want to connect
            with TPT United? We would love to hear from you.
          </p>

          <div className="contact-breadcrumb">
            <span>Home</span>
            <span>/</span>
            <strong>Contact</strong>
          </div>

        </div>
      </section>


      {/* =====================================
          CONTACT MAIN SECTION
      ===================================== */}
      <section className="contact-main">
        <div className="contact-container">

          {/* Heading */}
          <div className="contact-heading">

            <span>LET'S CONNECT</span>

            <h2>
              WE'RE HERE TO <strong>HELP</strong>
            </h2>

            <p>
              Reach out to us anytime. Whether you're a fan,
              player, sponsor, or football enthusiast.
            </p>

          </div>


          <div className="contact-layout">

            {/* =====================================
                LEFT: CONTACT INFORMATION
            ===================================== */}
            <div className="contact-info">

              <div className="contact-info-header">

                <span>CONTACT INFORMATION</span>

                <h3>Get In Touch With Us</h3>

                <p>
                  Feel free to contact our team through any of
                  the following channels.
                </p>

              </div>


              {/* Contact Information List */}
              <div className="contact-info-list">

                {/* Location */}
                <div className="contact-info-item">

                  <div className="contact-icon">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <small>OUR LOCATION</small>

                    <h4>Phnom Penh, Cambodia</h4>

                    <p>Tropeangthmor United</p>
                  </div>

                </div>


                {/* Phone */}
                <div className="contact-info-item">

                  <div className="contact-icon">
                    <Phone size={23} />
                  </div>

                  <div>
                    <small>PHONE NUMBER</small>

                    <h4>
                      <a href="tel:+855969797660">
                        +855 96 979 7660
                      </a>
                    </h4>

                    <p>Call us for general inquiries</p>
                  </div>

                </div>


                {/* Email */}
                <div className="contact-info-item">

                  <div className="contact-icon">
                    <Mail size={23} />
                  </div>

                  <div>
                    <small>EMAIL ADDRESS</small>

                    <h4>
                      <a href="mailto:hengbemz092@gmail.com">
                        hengbemz092@gmail.com
                      </a>
                    </h4>

                    <p>Send us your questions anytime</p>
                  </div>

                </div>


                {/* Availability */}
                <div className="contact-info-item">

                  <div className="contact-icon">
                    <Clock size={23} />
                  </div>

                  <div>
                    <small>AVAILABILITY</small>

                    <h4>Monday - Saturday</h4>

                    <p>9:00 AM - 5:00 PM</p>
                  </div>

                </div>

              </div>


              {/* =====================================
                  SOCIAL LINKS
              ===================================== */}
              <div className="contact-social">

                <h4>FOLLOW OUR JOURNEY</h4>

                <div className="contact-social-links">

                  <a
                    href="https://web.facebook.com/TrpeangthmorUnited"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe size={19} />
                  </a>

                  <a
                    href="https://t.me/henngzz"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Camera size={19} />
                  </a>

                  <a
                    href="https://heng-portfolio-rho.vercel.app/"
                    aria-label="YouTube"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Play size={19} />
                  </a>

                </div>

              </div>

            </div>


            {/* =====================================
                RIGHT: CONTACT FORM
            ===================================== */}
            <div className="contact-form-wrapper">

              <div className="contact-form-heading">

                <span>SEND US A MESSAGE</span>

                <h3>Let's Talk Football</h3>

                <p>
                  Fill out the form below and we'll get back to you.
                </p>

              </div>


              {/* Success Message */}
              {submitted ? (

                <div className="contact-success">

                  <CheckCircle size={48} />

                  <h3>Thank You!</h3>

                  <p>
                    Your message has been submitted in this demo.
                    Connect a backend to receive messages.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>

                </div>

              ) : (

                /* Contact Form */
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                >

                  {/* Name & Email */}
                  <div className="contact-form-row">

                    <div className="contact-field">

                      <label htmlFor="contact-name">
                        Your Name *
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />

                    </div>


                    <div className="contact-field">

                      <label htmlFor="contact-email">
                        Email Address *
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>


                  {/* Subject */}
                  <div className="contact-field">

                    <label htmlFor="contact-subject">
                      Subject *
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder="What is this about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  {/* Message */}
                  <div className="contact-field">

                    <label htmlFor="contact-message">
                      Your Message *
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows="6"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="contact-submit"
                  >
                    Send Message
                    <Send size={18} />
                  </button>


                  <p className="contact-form-note">
                    We appreciate your interest in TPT United.
                  </p>

                </form>

              )}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          MAP SECTION
      ===================================== */}
      <section className="contact-map-section">

        <div className="contact-container">

          <div className="contact-map-heading">

            <span>FIND US</span>

            <h2>
              OUR <strong>LOCATION</strong>
            </h2>

            <p>
              Visit us in Phnom Penh, Cambodia.
            </p>

          </div>


          <div className="contact-map">

            <iframe
              title="TPT United Location - Phnom Penh Cambodia"
              src="https://maps.google.com/maps?q=Phnom%20Penh%2C%20Cambodia&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      </section>


      {/* =====================================
          CTA SECTION
      ===================================== */}
      <section className="contact-cta">

        <div className="contact-container contact-cta-content">

          <div>

            <span>ONE TEAM. ONE DREAM.</span>

            <h2>BE PART OF OUR JOURNEY.</h2>

            <p>
              Stay connected with TPT United and follow every
              moment of our football journey.
            </p>

          </div>


          <a href="mailto:hengbemz092@gmail.com">

            Get In Touch

            <ArrowUpRight size={20} />

          </a>

        </div>

      </section>

    </main>
  );
}

export default Contact;
