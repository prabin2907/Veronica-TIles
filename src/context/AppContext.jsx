import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('home');
  const [modalStone, setModalStone]   = useState(null);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const gotoSection = useCallback((id) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 360);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentPage]);

  const openModal  = useCallback((stone) => setModalStone(stone), []);
  const closeModal = useCallback(() => setModalStone(null), []);

  return (
    <AppContext.Provider value={{ currentPage, navigate, gotoSection, modalStone, openModal, closeModal }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
