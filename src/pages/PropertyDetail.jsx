import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PropertyDetail = () => {
  const { id } = useParams();
  const property = useSelector((state) =>
    state.listings.allListings.find((p) => p.id === Number(id))
  );

  if (!property) return <p>Property not found.</p>;

  return (
    <section style={{ padding: '2rem' }}>
      <img src={property.image} alt={property.title} style={{ width: '100%' }} />
      <h2>{property.title}</h2>
      <p>Location: {property.location}</p>
      <p>Price: ${property.price}</p>
      <p>{property.description}</p>
    </section>
  );
};

export default PropertyDetail;
