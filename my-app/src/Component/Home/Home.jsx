import { useState } from "react";
import { Container, Row, Col, Card,Button,  Nav } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaShoppingCart, FaHotel } from "react-icons/fa";
import { Link } from "react-router-dom";


function Home() {
  const [darkMode, setDarkMode] = useState(false);

  const cards = [
    { title: "Alamein Hotel 1",  text: "Beautiful view and excellent service." },
    { title: "Alamein Hotel 2", text: "Comfort and elegance with five-star service." },
    { title: "Alamein Hotel 3", text: "Perfect location and amazing sessions." },
    { title: "Alamein Hotel 4", text: "Unforgettable experience for tourists." },
  ];

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="d-flex justify-content-between align-items-center p-3 shadow"
        style={{ backgroundColor: darkMode ? "#333" : "#f8f9fa" }}
      >
        <h3  style={{color:"purple"}} className="d-flex align-items-center gap-2">
          < FaHotel  /> Alamein Hotels 
        </h3>

        <div className="d-flex align-items-center gap-3">
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/" className="hover-red">Home</Nav.Link>
            <Nav.Link as={Link} to="/BestFoods" className="hover-red">BestFoods</Nav.Link>
            <Nav.Link as={Link} to="/Drinks" className="hover-red">Drinks</Nav.Link>
            <Nav.Link as={Link} to="/Sweet" className="hover-red">Sweet</Nav.Link>
            <Nav.Link as={Link} to="/Infromation" className="hover-red">Infromation</Nav.Link>
            <Nav.Link as={Link} to="/Reviews" className="hover-red">Reviews</Nav.Link>
            <Nav.Link as={Link} to="/AboutDeveloper" className="hover-red">AboutDeveloper</Nav.Link>

          </Nav>
 

          <Button as={Link} to="/login" variant="primary" size="sm">
            Login
          </Button>
          <Button as={Link} to="/register" variant="success" size="sm">
            Register
          </Button>

          <Button size="sm" variant={darkMode ? "light" : "dark"} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </Button>

          <Link to="/cart">
            <FaShoppingCart size={25} style={{ cursor: "pointer", marginLeft: "10px" }} />
          </Link>
        </div>
      </motion.nav>
        <br />
      

      {/* Header Image & Text */}
      <div style={{ textAlign: "center" }}>
  {/* <img src="data:image/jpeg;base64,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" alt="" /> */}
</div>
      <Container className="text-center my-4">
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{color:'Highlight'}}
        >
          Enjoy a Luxury Stay at the Best Alamein Hotels
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{color:'Highlight'}}
        >
          Experience comfort and excellent service with a stunning sea view.
        </motion.p>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}

        >
          <Link to="/Restaurants" className="btn btn-primary">
            Discover Restaurants
          </Link>
        </motion.div>
      </Container>

      {/* About Us Section */}
      <Container className="my-5">
        <Row className="align-items-center mb-4">
          <Col md={12}>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
                         style={{color:'firebrick'}}
            >
              <h2>About Us</h2>
              <p>
                We provide the finest hotels and tourist services for visitors, 
                ensuring an unforgettable experience with luxury and comfort.
              </p>
            </motion.div>
          </Col>
        </Row>

        {/* Hotel Info Cards */}
        <Row>
          {cards.map((card, index) => (
            <Col md={6} className="mb-4" key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.5, duration: 4 }}
              >
                <Card className="shadow h-100">
                  <Card.Body>
                    <Card.Title style={{color:"purple"}}>{card.title}</Card.Title>
                    <Card.Text style={{color:"navy"}}>{card.text}</Card.Text>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Home;


