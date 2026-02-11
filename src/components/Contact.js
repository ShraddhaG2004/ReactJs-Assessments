import React from "react";

function Contact() {
  return (
    <section id="contact" className="contact py-2">
      <div className="container">
        <h2 className="text-center mb-2">Contact Us</h2>

        <div className="row">
          {/* Contact Info */}
          <div className="col-md-5 mb-4">
            <div className="contact-info p-2 shadow rounded">
              <h4 className="mb-1">Get In Touch</h4>
              <p>
                <strong>Address:</strong> Mumbai, Maharashtra, India
              </p>
              <p>
                <strong>Phone:</strong> +91 9876543210
              </p>
              <p>
                <strong>Email:</strong> info@exploreindia.com
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <div className="contact-form-box p-1 shadow rounded">
              <form>
                <div className="mb-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="mb-2">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

                <div className="mb-2">
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary px-3">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
