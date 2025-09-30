import { useState } from "react";
import "./Reviews.css";
import { motion } from "framer-motion";
import { FaStar, FaMoon, FaSun } from "react-icons/fa";

function Reviews() {
  const [darkMode, setDarkMode] = useState(false);

  const reviews = [
    {
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Sarah Johnson",
      text: "The hotel is amazing, clean rooms and friendly staff!",
      stars: 5,
    },
    {
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Michael Smith",
      text: "Loved the sea view and the delicious breakfast.",
      stars: 4,
    },
    {
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      name: "Emily Davis",
      text: "A wonderful stay, I’ll definitely come back again.",
      stars: 5,
    },
    {
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      name: "David Brown",
      text: "Great service and very relaxing atmosphere.",
      stars: 4,
    },
  ];

  return (
    <div className={`reviews-container ${darkMode ? "dark" : ""}`}>
      {/* Title + Dark Mode */}
      <motion.div
        className="reviews-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="reviews-title">
          What Our Guests Say About Alamein Hotel
        </h2>
        <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </motion.div>

      {/* Cards */}
      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            className="review-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (index + 1) * 1, duration: 1 }}
          >
            <img src={review.img} alt={review.name} className="review-img" />
            <h4>{review.name}</h4>
            <p>{review.text}</p>
            <div className="stars">
              {Array(review.stars)
                .fill()
                .map((_, i) => (
                  <FaStar key={i} />
                ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Form */}
      <motion.div
        className="review-form"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 6, duration: 1 }}
      >
        <h3>Share Your Experience</h3>
        <form>
          <input type="text" placeholder="Your Name" required />
          <textarea placeholder="Your Comment" required></textarea>
          <select required>
            <option value="">Select Stars</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>
          <button type="submit">Submit</button>
        </form>
      </motion.div>
    </div>
  );
}

export default Reviews;
