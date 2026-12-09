import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function Home() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await API.get("/donations");
        setDonations(response.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load food donations.");
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  const availableDonations = donations.filter(
    (donation) => donation.status === "AVAILABLE",
  );

  return (
    <div className="home-page">
      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">FOOD SHARING • BETTER TOMORROW</span>

          <h1>
            Share Food.
            <br />
            <span>Spread Happiness.</span>
          </h1>

          <p>
            Good food deserves a second chance. Connect surplus food from
            restaurants with NGOs and communities who need it the most.
          </p>

          <div className="hero-buttons">
            <a href="#available-food" className="hero-primary">
              Explore Available Food →
            </a>

            <Link to="/register" className="hero-secondary">
              Become a Partner
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>{donations.length}+</h3>
              <span>Food Donations</span>
            </div>

            <div>
              <h3>{availableDonations.length}+</h3>
              <span>Available Now</span>
            </div>

            <div>
              <h3>3</h3>
              <span>Simple Steps</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
              alt="Freshly prepared food ready to be shared"
            />

            <div className="floating-card">
              <span className="floating-icon">♡</span>
              <div>
                <strong>Food is precious</strong>
                <p>Share it, don't waste it.</p>
              </div>
            </div>
          </div>

          <div className="hero-circle"></div>
        </div>
      </section>

      {/* AVAILABLE FOOD SECTION */}

      <section className="food-section" id="available-food">
        <div className="section-heading">
          <div>
            <span className="section-tag">MAKE A DIFFERENCE</span>
            <h2>Food Available for Rescue</h2>
            <p>Discover fresh surplus food shared by local restaurants.</p>
          </div>

          <div className="food-count">
            {availableDonations.length} Donations Available
          </div>
        </div>

        {loading && (
          <div className="message-box">Loading available food...</div>
        )}

        {error && <div className="message-box error">{error}</div>}

        {!loading && !error && availableDonations.length === 0 && (
          <div className="message-box">
            <h3>No food donations available right now.</h3>
            <p>Please check back later for new donations.</p>
          </div>
        )}

        {!loading && !error && availableDonations.length > 0 && (
          <div className="food-grid">
            {availableDonations.map((donation) => (
              <div className="food-card" key={donation.id}>
                <div className="food-card-top">
                  <span className="food-badge">Available</span>

                  <span className="food-symbol">🍲</span>
                </div>

                <div className="food-card-content">
                  <h3>{donation.foodName}</h3>

                  <p className="food-description">{donation.description}</p>

                  <div className="food-info">
                    <div>
                      <span>Quantity</span>
                      <strong>{donation.quantity}</strong>
                    </div>

                    <div>
                      <span>Location</span>
                      <strong>{donation.location}</strong>
                    </div>
                  </div>

                  <div className="food-card-footer">
                    <span>Fresh food • Shared with care</span>
                    <Link to="/login" className="request-btn">
                      Request Food →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}

      <section className="steps-section" id="how-it-works">
        <div className="section-heading centered">
          <span className="section-tag">SIMPLE PROCESS</span>
          <h2>How FoodRescue Works</h2>
          <p>Three steps to turn surplus food into smiles.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon coral">01</div>
            <h3>Restaurants Share</h3>
            <p>
              Restaurants list surplus food that is fresh and ready to be
              shared.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon purple">02</div>
            <h3>NGOs Request</h3>
            <p>
              NGOs browse available donations and request food for their
              communities.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon yellow">03</div>
            <h3>Food Reaches People</h3>
            <p>
              Approved donations are collected and delivered to those who need
              them.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="cta-section">
        <div>
          <span>BE PART OF THE CHANGE</span>
          <h2>Small actions. Big impact.</h2>
          <p>
            Join restaurants and NGOs working together to make food waste a
            thing of the past.
          </p>
        </div>

        <Link to="/register" className="cta-button">
          Join FoodRescue →
        </Link>
      </section>
    </div>
  );
}

export default Home;