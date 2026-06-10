import { useEffect } from "react";
import axios from "axios";

function Home() {
  useEffect(() => {

  axios
    .get("https://fakestoreapi.com/products")
    .then((response) => {

      console.log(response.data);

    })
    .catch((error) => {

      console.log(error);

    });

}, []);
  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fa",
        padding: "40px",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
          borderRadius: "20px",
          color: "#fff",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "15px",
          }}
        >
          🍽️ Welcome to Food Store
        </h1>

        <p
          style={{
            fontSize: "1.3rem",
            maxWidth: "700px",
            margin: "auto",
          }}
        >
          Fresh Veg & Non-Veg Delicacies Delivered with Taste,
          Quality and Love.
        </p>
      </div>

      {/* Features Section */}
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
          marginBottom: "30px",
        }}
      >
        Why Choose Us?
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "250px",
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <h3>🥗 Fresh Ingredients</h3>
          <p>Prepared using high-quality fresh ingredients.</p>
        </div>

        <div
          style={{
            width: "250px",
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <h3>⚡ Fast Delivery</h3>
          <p>Quick and reliable service at your doorstep.</p>
        </div>

        <div
          style={{
            width: "250px",
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <h3>💰 Affordable Prices</h3>
          <p>Great food at pocket-friendly prices.</p>
        </div>
      </div>

      {/* Specials Section */}
      <h2
        style={{
          textAlign: "center",
          marginTop: "60px",
          marginBottom: "30px",
        }}
      >
        ⭐ Today's Specials
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#fff",
            width: "220px",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Paneer Tikka</h3>
          <p>₹100</p>
        </div>

        <div
          style={{
            background: "#fff",
            width: "220px",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Chicken Tikka</h3>
          <p>₹100</p>
        </div>

        <div
          style={{
            background: "#fff",
            width: "220px",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Fish Fingers</h3>
          <p>₹300</p>
        </div>
      </div>
    </div>
  );
}

export default Home;