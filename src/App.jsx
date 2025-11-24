import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reservation from './components/Reservation';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Menu />
      <Reservation />
      <Gallery />
      <Testimonials />
      <About />
      <Footer />
      <FloatingButtons />
      <ThemeToggle />
    </div>
  );
}

export default App;
