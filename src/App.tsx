import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { ShowDetail } from './pages/ShowDetail';
import { BrandDetail } from './pages/BrandDetail';
import { BrandList } from './pages/BrandList';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/show/:id" element={<ShowDetail />} />
          <Route path="/brand/:id" element={<BrandDetail />} />
          <Route path="/brands" element={<BrandList />} />
          <Route path="/about" element={
            <div className="pt-40 pb-40 container mx-auto px-6 text-center">
              <h1 className="text-7xl font-serif italic mb-8">À propos de prior</h1>
              <p className="max-w-2xl mx-auto text-lg text-black/60 leading-relaxed">
                Prior est une plateforme dédiée à la préservation et à l'exploration visuelle de la mode. 
                Notre mission est d'offrir une archive accessible et immersive des défilés qui ont marqué l'histoire.
              </p>
            </div>
          } />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
