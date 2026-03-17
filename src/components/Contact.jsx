import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">
        {/* Google Map */}
        <div className="map-container">
          <iframe
          
            title="store-location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.9033628386082!2d73.69725871094012!3d24.55800137803673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967ef2e78ba727f%3A0x9eee3d7f6f9b696e!2sHC%20Mehta(Hiralal%20Chatarlal)%20Dryfruits%20store!5e0!3m2!1sen!2sin!4v1759601028890!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Details */}
        <div className="contact-details">
          <h3>Get in Touch</h3>
          <p><strong>Address:</strong> 76 , Van upaj Dome, Sector 11, Krishi Upaj Mandi, Udaipur, Rajasthan 313002</p>
          <p><strong>Phone:</strong> +91 8003299455</p>
          <p><strong>Email:</strong> contact@hcmstore.com</p>
          <p><strong>Store Hours:</strong> Mon - Sat, 10:00 AM - 8:00 PM</p>
        </div>
      </div>
    </section>
  );
}
