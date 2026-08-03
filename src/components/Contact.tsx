import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("Sending...");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Message sent successfully!");
        form.reset();
        setTimeout(() => setStatus(""), 5000);
      } else {
        setStatus(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.log(error, "error")
      setStatus("Error sending message.");
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-wrapper">
          <div className="contact-info glass animate-fade-in">
            <h3>Let's talk about your next project</h3>
            <p>I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>abhay83079@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Delhi/NCR</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="contact-form glass animate-fade-in" style={{ animationDelay: '0.2s' }}>

            {/* TODO: Replace with your actual Web3Forms Access Key */}
            <input type="hidden" name="access_key" value="61999d6f-6028-42fd-bc9b-6b05b4f16b6a" />

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" name="name" id="name" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" name="email" id="email" placeholder="john@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea name="message" id="message" rows={5} placeholder="Your message here..." required></textarea>
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={status === "Sending..."}>
              {status === "Sending..." ? "Sending..." : <>Send Message <Send size={18} /></>}
            </button>

            {status && status !== "Sending..." && (
              <div style={{ marginTop: '1rem', color: 'var(--accent-2)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                {status === "Message sent successfully!" && <CheckCircle size={18} />}
                {status}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
