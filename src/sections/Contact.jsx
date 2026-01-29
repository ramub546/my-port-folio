import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact</h2>

      <div className="contact-container">
        <div className="contact-item">
          <FaPhoneAlt />
          <span>+91 9886845332</span>
        </div>

        <div className="contact-item">
          <FaEnvelope />
          <span>ramub9634@gmail.com</span>
        </div>

        <div className="contact-item">
          <FaMapMarkerAlt />
          <span>Mysore, Karnataka</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
