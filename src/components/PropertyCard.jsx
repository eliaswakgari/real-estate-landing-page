import { Link } from 'react-router-dom';
import '../styles/PropertyCard.css';

const PropertyCard = ({ property }) => {
  if (!property) return null; // 🛡️ prevent crash

  return (
    <div className="property-card">
      <Link to={`/property/${property.id}`}>
        <div className="image-wrapper">
          <img src={property.image} alt={property.title} />
          <div className="price-badge">${property.price.toLocaleString()}</div>
        </div>
        <div className="card-content">
          <h3 className="property-title">{property.title}</h3>
          <p className="location">{property.location}</p>
          <p className="description">{property.description}</p>
        </div>
      </Link>
    </div>
  );
};


export default PropertyCard;
