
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
import { FaSun } from "react-icons/fa";

function Login() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  // اللون الأساسي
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
        {/* العنوان */}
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
                Welcome Back! Please Login
              </h2>

              {/* أيقونة الشمس */}
              <motion.div
                style={{
                  cursor: "pointer",
                  fontSize: "30px",
                  color: "#FFD700",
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
          <Col md={5}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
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
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: mainColor }}>
                      Email address
                    </Form.Label>
                    <Form.Control type="email" placeholder="Enter email" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: mainColor }}>
                      Password
                    </Form.Label>
                    <Form.Control type="password" placeholder="Password" />
                  </Form.Group>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <Form.Check type="checkbox" label="Remember me" />
                    <a
                      href="#"
                      style={{
                        color: mainColor,
                        fontWeight: "bold",
                        fontSize: "14px",
                      }}
                    >
                      Forgot password?
                    </a>
                  </div>

                  {/* زرار login */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      className="w-100"
                      style={{
                        backgroundColor: mainColor,
                        border: "none",
                        fontWeight: "bold",
                        fontSize: "18px",
                        padding: "12px",
                        borderRadius: "10px",
                        boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
                        transition: "0.3s",
                      }}
                    >
                      Login
                    </Button>
                  </motion.div>
                </Form>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;