import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar/Navbar';
import Cursor from './components/Cursor/Cursor';
import Modal from './components/Modal/Modal';
import WhatsApp from './components/WhatsApp/WhatsApp';
import Home from './pages/Home/Home';
import CollectionsPage from './pages/CollectionsPage/CollectionsPage';
import AboutPage from './pages/AboutPage/AboutPage';
import './styles/globals.css';

function AppRoutes() {
  const { currentPage } = useApp();

  return (
    <>
      <Cursor />
      <Navbar />
      <Modal />
      <WhatsApp />
      <main>
        {currentPage === 'home'        && <Home />}
        {currentPage === 'collections' && <CollectionsPage />}
        {currentPage === 'about'       && <AboutPage />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
