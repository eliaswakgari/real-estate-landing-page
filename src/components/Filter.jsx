import { useDispatch } from 'react-redux';
import { setFilters } from '../features/listings/listingsSlice';
import { useState, useEffect } from 'react';
import '../styles/Filter.css';

const Filter = () => {
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const delay = setTimeout(() => {
      dispatch(setFilters({ location: searchText }));
    }, 500);
    return () => clearTimeout(delay);
  }, [searchText]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'search') {
      setSearchText(value);
    } else {
      dispatch(setFilters({ [name]: name === 'priceRange' ? Number(value) : value }));
    }
  };

  return (
    <div className="filter">
      <input name="search" placeholder="Search location..." onChange={handleChange} />
      <select name="type" onChange={handleChange}>
        <option value="">All</option>
        <option value="sale">Sale</option>
        <option value="rent">Rent</option>
      </select>
      <input name="priceRange" type="range" min="500" max="300000" step="500" onChange={handleChange} />
    </div>
  );
};

export default Filter;
