import logo from './logo.svg';
import './App.css';
import './index.css'
import Header from './components/Header';
// import Hero from './pages/Hero';
import Sample from './pages/Sample';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import CTA from './components/CTA'; 
import Portfolio from './components/Portfolio';
import QuoteScroll from './components/QuoteScroll';
import Footer from './components/Footer';




function App() {
  return (
    <>
    <Sample/>
    <Categories />
      {/* <FeaturedProducts /> */}
      <CTA />
      <Portfolio />
      <QuoteScroll />
      <Footer />
      {/* <Hero /> */}
    </>
  );
}

export default App;
