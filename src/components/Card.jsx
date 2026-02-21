import "./Card.css";

const Card = ({ name, emoji }) => {
  return (
    <div className="card">
      <div className="card__img">{emoji}</div>
      <p className="card__title">{name}</p>
    </div>
  );
};

export default Card;