function Footer() {
    return (
        <footer className="footer" id="about">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>FoodRescue ♻</h2>
                    <p>
                        Connecting surplus food with communities in need.
                        Together, we can reduce food waste and make
                        a difference.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#home">Home</a>
                    <a href="#available-food">Available Food</a>
                    <a href="#how-it-works">How It Works</a>
                </div>

                <div className="footer-links">
                    <h3>Join Us</h3>
                    <a href="/login">Login</a>
                    <a href="/register">Register as NGO</a>
                    <a href="/register">Register as Restaurant</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 FoodRescue. Made to reduce food waste.</p>
            </div>
        </footer>
    );
}

export default Footer;