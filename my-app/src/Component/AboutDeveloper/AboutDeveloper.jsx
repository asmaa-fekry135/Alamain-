import { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaFacebook, FaGithub, FaLinkedin, FaMoon, FaSun } from "react-icons/fa";

export default function AboutDeveloper() {
  const [blueMode, setBlueMode] = useState(false);

  const skills = [
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Data Structure",
    "Python",
    "Problem Solving",
    "C++",
    
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:"url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: blueMode ? "white" : "black",
        backgroundColor: blueMode ? "#527783ff" : "rgba(67, 70, 139, 0.7)",
        transition: "0.5s ease",
      }}
    >
      <Container className="py-5 text-center">
        {/* Title + Blue Mode */}
        <div className="d-flex justify-content-center align-items-center mb-4">
          <h1 style={{ color: "red", fontWeight: "bold" }}>About Developer</h1>
          <Button
            variant="outline-light"
            onClick={() => setBlueMode(!blueMode)}
            className="ms-3"
          >
            {blueMode ? <FaSun /> : <FaMoon />}
          </Button>
        </div>

        {/* Catchy Intro */}
        <motion.h2
          className="mb-3"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          "Every great project starts with a single line of code "
        </motion.h2>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="lead">👩‍💻 My Name: <b>Aşama Mohamed Fekry</b></p>
          <p>🎓 Student at Faculty of Science – 3rd Year</p>
          <p>💻 Frontend Developer (React)</p>
          <p>
            This is my <b>Graduation Project</b> for the Frontend Diploma & my
            first React project.
          </p>
        </motion.div>

        {/* Skills */}
        <motion.h3
          className="mt-5 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          My Skills
        </motion.h3>
        <Row className="justify-content-center">
          {skills.map((skill, index) => (
            <Col key={index} xs={6} md={4} lg={2} className="mb-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + index * 0.2, duration: 0.6 }}
              >
                <Card
                  style={{
                    background: blueMode ? "#1E90FF" : "white",
                    color: blueMode ? "white" : "black",
                  }}
                  className="shadow-lg"
                >
                  <Card.Body>{skill}</Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Social Media */}
        <motion.div
          className="mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <h4 className="mb-3">Follow Me On</h4>
          <div className="d-flex justify-content-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook size={40} color={blueMode ? "white" : "blue"} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <FaGithub size={40} color={blueMode ? "white" : "black"} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin size={40} color={blueMode ? "white" : "#0e76a8"} />
            </a>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}