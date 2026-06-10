import "./Card.css";

const Card = ({ image, title, genre, infoUrl }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <h5 className="card-genre">{genre}</h5>
        
        <a
          href={infoUrl}
          className="card-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Information
        </a>
      </div>
    </div>
  );
};

export default Card;