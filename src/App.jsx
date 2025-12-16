import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    drop: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBooking = () => {
    if (!form.name || !form.phone || !form.pickup || !form.drop || !form.date) {
      alert("Please fill all details.");
      return;
    }

    const message = `New Booking Request:
Name: ${form.name}
Phone: ${form.phone}
Pickup: ${form.pickup}
Drop: ${form.drop}
Date: ${form.date}`;

    const whatsappURL =
      "https://wa.me/917906043375?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="container">
      {/* 🔥 NAVBAR */}
      <nav className="navbar">
        <div className="logo">Shikha Tour & Travels</div>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#book">Book Ride</a></li>
          <li>
            <a
              href="https://wa.me/917906043375?text=Hi%20I%20want%20to%20book%20a%20car%20from%20Shikha%20Tour%20and%20Travels"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>

      {/* 🔥 HOME */}
      <section id="home" className="home-section">
        <h1>Reliable Car Rentals with Shikha Tour & Travels</h1>
        <p>Book your cab anytime, anywhere — safe, fast and affordable!</p>
      </section>

      {/* 🔥 SERVICES */}
      <section id="services" className="services-section">
        <h2>Our Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>Local Rides</h3>
            <p>Affordable rides inside the city.</p>
          </div>

          <div className="service-card">
            <h3>Outstation Trips</h3>
            <p>Comfortable long-distance travel.</p>
          </div>

          <div className="service-card">
            <h3>Airport Pickup & Drop</h3>
            <p>On-time & hassle-free service.</p>
          </div>

          <div className="service-card">
            <h3>Tour Packages</h3>
            <p>Enjoy travel packages at affordable prices.</p>
          </div>
        </div>
      </section>

      {/* 🔥 BOOKING */}
      <section id="book" className="booking-section">
        <h2>Book Your Ride</h2>

        <div className="booking-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pickup"
            placeholder="Pickup Location"
            value={form.pickup}
            onChange={handleChange}
          />

          <input
            type="text"
            name="drop"
            placeholder="Drop Location"
            value={form.drop}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <button onClick={handleBooking} className="book-btn">
            Confirm Booking
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;
