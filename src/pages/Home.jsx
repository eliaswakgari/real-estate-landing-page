import Hero from '../components/Hero';
import Filter from '../components/Filter';
import PropertyCard from '../components/PropertyCard';
import ContactForm from '../components/ContactForm';
import Testimonials from '../components/Testimonials';
import DarkModeToggle from '../components/DarkModeToggle'
import PropertyGrid from '../components/PropertyGrid'
//import { useSelector } from 'react-redux';

const Home = () => {
  

  return (
    <>
      <Hero />
      <div style={{display:"flex"}}>
         <DarkModeToggle />
      <Filter />
      </div>
     
     <PropertyGrid/>
      <Testimonials />
      <ContactForm />
    </>
  );
};

export default Home;
