import { useEffect, useState } from 'react';
import '../styles/DarkModeToggle.css';

const DarkModeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? 'dark-mode' : '';
  }, [dark]);

  return (
    <div className="toggle-wrapper">
      <label className="switch">
        <input type="checkbox" onChange={() => setDark(!dark)} />
        <span className="slider"></span>
      </label>
      <span>{dark ? 'Dark' : 'Light'}</span>
    </div>
  );
};

export default DarkModeToggle;
