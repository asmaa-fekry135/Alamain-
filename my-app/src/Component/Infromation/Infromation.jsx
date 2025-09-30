import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaMoon, FaSun } from "react-icons/fa";
import "./Infromation.css";

export default function Information() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <Container className="my-5">
        {/* Title */}
        <h1 className="info-title text-center">
          Discover Dining Times & Location in El Alamein Hotels
          <span
            className="dark-mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </span>
        </h1>

        {/* Content Section */}
        <Row className="align-items-center mt-4">
          {/* Left Side - Information */}
          <Col md={6} className="info-text animate-text">
            <h3>🌅 Breakfast</h3>
            <p>Start your day with a rich buffet between <b>7:00 AM – 10:00 AM</b>.</p>

            <h3>☀️ Lunch</h3>
            <p>Enjoy a wide variety of international dishes from <b>12:30 PM – 3:00 PM</b>.</p>

            <h3>🌙 Dinner</h3>
            <p>Delight in gourmet meals and local flavors between <b>7:00 PM – 10:30 PM</b>.</p>

            <h3>🏨 Additional Information</h3>
            <ul>
              <li>🛎️ 24/7 room service available.</li>
              <li>🥦 Special menus for kids and vegetarians.</li>
              <li>👨‍🍳 Live cooking stations for an unforgettable experience.</li>
            </ul>
          </Col>

          {/* Right Side - Google Maps */}
          <Col md={6} className="map-container animate-map">
            <iframe
              title="El Alamein Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55111.34884517396!2d28.058!3d30.8305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c9a8b7e8c0cf%3A0x123456789abcdef!2sEl%20Alamein!5e0!3m2!1sen!2seg!4v1695123456789"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </Col>
        </Row>
      </Container>
    </div>
  );
}