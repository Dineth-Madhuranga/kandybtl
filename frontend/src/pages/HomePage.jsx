import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import Clients from '../sections/Clients';
import Services from '../sections/Services';
import News from '../sections/News';
import Contact from '../sections/Contact';

const HomePage = () => {
  return (
    <main>
      <Hero />
      <Stats />
      <Clients />
      <Services />
      <News />
      <Contact />
    </main>
  );
};

export default HomePage;
