import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import PopularDestinations from './components/PopularDestinations';
import TravelPackages from './components/TravelPackages';
import Testimonials from './components/Testimonials';
import TravelGuides from './components/TravelGuides';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <SearchForm />
      <PopularDestinations />
      <TravelPackages />
      <Testimonials />
      <TravelGuides />
      <Footer />
    </div>
  );
}

export default App;