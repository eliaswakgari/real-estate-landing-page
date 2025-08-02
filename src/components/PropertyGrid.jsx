import { useSelector } from 'react-redux';
import PropertyCard from './PropertyCard';
import { useEffect, useRef } from 'react';
import '../styles/PropertyGrid.css';

const PropertyGrid = () => {
  const listings = useSelector((state) => state.listings.filtered);
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      const width = sliderRef.current.offsetWidth;
      sliderRef.current.scrollBy({ left: -width, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      const width = sliderRef.current.offsetWidth;
      sliderRef.current.scrollBy({ left: width, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const autoScroll = setInterval(() => {
      scrollRight();
    }, 5000);

    return () => clearInterval(autoScroll);
  }, []);

  if (!Array.isArray(listings)) {
    return <p>Error loading listings</p>;
  }

  return (
    <div className="property-slider-wrapper">
      <h2 className="slider-heading">Featured Listings</h2>

      <div className="slider-controls">
        <button className="scroll-btn" onClick={scrollLeft}>&larr;</button>
        <button className="scroll-btn" onClick={scrollRight}>&rarr;</button>
      </div>

      <div className="property-slider" ref={sliderRef}>
        {[...listings, ...listings].map((property, index) =>
          property?.id ? (
            <div className="card-wrapper" key={`${property.id}-${index}`}>
              <PropertyCard property={property} />
            </div>
          ) : null
        )}
      </div>
    </div>
  );
};

export default PropertyGrid;
