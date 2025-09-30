import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";
import { motion } from "framer-motion";
import { FaApple, FaGoogle, FaSun } from "react-icons/fa"; // أيقونة الشمس

function Register() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  // الألوان統一
  const mainColor = darkMode ? "#03a9f4" : "#d32f2f"; // سماوي × أحمر

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#000" : "#f5f6fa",
        transition: "0.5s",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container>
        {/* العنوان ومعاه أيقونة الشمس الليمونة */}
        <Row className="justify-content-center mb-4">
          <Col md="auto">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <h2
                style={{
                  color: mainColor,
                  fontWeight: "bold",
                  margin: 0,
                }}
              >
                Create your Free Account
              </h2>

              {/* أيقونة الشمس */}
              <motion.div
                style={{
                  cursor: "pointer",
                  fontSize: "30px",
                  color: "#FFD700", // أصفر ليموني
                }}
                whileTap={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                onClick={toggleMode}
              >
                <FaSun />
              </motion.div>
            </motion.div>
          </Col>
        </Row>

        {/* الكارت */}
        <Row className="justify-content-center">
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Card
                style={{
                  padding: "30px",
                  borderRadius: "15px",
                  backgroundColor: darkMode ? "#121212" : "#fff",
                  color: mainColor,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                }}
              >
                <div className="d-flex justify-content-center mb-3">
                  <a
                    href="https://accounts.google.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline-danger" className="me-2">
                      <FaGoogle className="me-2" />
                      Sign up with Google
                    </Button>
                  </a>
                  <a
                    href="https://appleid.apple.com/account"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline-dark">
                      <FaApple className="me-2" />
                      Sign up with Apple
                    </Button>
                  </a>
                </div>

                <p className="text-center text-muted">or</p>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: mainColor }}>
                      Email address
                    </Form.Label>
                    <Form.Control type="email" placeholder="name@company.com" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: mainColor }}>Country</Form.Label>
                    <Form.Select>
                      <option>Choose a country</option>
                      <option>Egypt</option>
                      <option>USA</option>
                      <option>Germany</option>
                      <option>UK</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: mainColor }}>Password</Form.Label>
                    <Form.Control type="password" placeholder="••••••••" />
                  </Form.Group>

                  <Form.Text className="text-muted">
                    By signing up, you agree to Terms of Use & Privacy Policy.
                  </Form.Text>

                  <Button
                    className="w-100 mt-3"
                    style={{
                      backgroundColor: mainColor,
                      border: "none",
                    }}
                  >
                    Create an account
                  </Button>

                  <p className="text-center mt-3">
                    Already have an account?{" "}
                    <a
                      href="#"
                      style={{
                        color: mainColor,
                        fontWeight: "bold",
                      }}
                    >
                      Sign in here
                    </a>
                  </p>
                </Form>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <br />
      <br />
      <br />
    </div>
  );
}

export default Register;