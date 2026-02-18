import "./Card.css";

function Card({ img, title, description }) {
  return (
    <div className="card">
      <img src={img} alt={title} />

      <h2>{title}</h2>

      <p>{description}</p>

      <button>Learn More</button>
    </div>
  );
}

export default Card;
