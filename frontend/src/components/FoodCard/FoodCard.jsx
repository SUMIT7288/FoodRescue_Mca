
import "./FoodCard.css";

function FoodCard({ food }) {
  return (
    <div className="food-card">
      <div className="food-image">
        <img src={food.image} alt={food.name} />
        <span className="food-badge">Available</span>
      </div>

      <div className="food-card-content">
        <h3>{food.name}</h3>
        <p className="food-description">{food.description}</p>

        <div className="food-details">
          <span>🍱 {food.quantity}</span>
          <span>📍 {food.location}</span>
        </div>

        <div className="food-card-bottom">
          <span className="food-restaurant">{food.restaurant}</span>
          <button className="food-request-btn">Request Food</button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
