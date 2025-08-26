import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import AboutHeader from '../../components/AboutHeader/AboutHeader';
import AboutSectionTwo from '../../components/AboutSectionTwo/AboutSectionTwo';
import AboutCoreSection from '../../components/AboutCoreSection/AboutCoreSection';

const AboutUs = () => {
  const missionRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#our-mission' && missionRef.current) {
      missionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  return (
    <div>
      <AboutHeader />
      <AboutSectionTwo ref={missionRef} />
      <AboutCoreSection />
    </div>
  );
};

export default AboutUs;
