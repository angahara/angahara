import { useApp, AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Cart from './components/Cart';
import Home from './pages/Home';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';

function PageRenderer() {
  const { currentPage } = useApp();

  return (
    <div key={currentPage} className="page-fade">
      {currentPage === 'home' && <Home />}
      {currentPage === 'products' && <Products />}
      {currentPage === 'gallery' && <Gallery />}
      {currentPage === 'about' && <AboutUs />}
      {currentPage === 'contact' && <Contact />}
    </div>
  );
}

function AppShell() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory-50">
      <Navbar />
      <main className="flex-1">
        <PageRenderer />
      </main>
      <Footer />
      <AuthModal />
      <Cart />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
