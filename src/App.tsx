import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Hero from './components/Hero/Hero'
import NavBar from './components/NavBar/NavBar'
import NewsPage from './pages/NewsPage/NewsPage'
import NewsDetail from './components/News/NewsDetail'
import PhotosPage from './pages/PhotosPage/PhotosPage'
import RoomsPage from './pages/RoomsPage/RoomsPage'
import FansitesPage from './pages/FansitesPage/FansitesPage'
import StaffPage from './pages/StaffPage/StaffPage'
import MainContent from './components/MainContent/MainContent'
import Footer from './components/Footer/Footer'
import Loader from './components/Loader/Loader'

function App() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setIsFading(false);

    const loadTimer = setTimeout(() => {
      setIsFading(true);

      const unmountTimer = setTimeout(() => {
        setIsLoading(false);
      }, 500);

      return () => clearTimeout(unmountTimer);
    }, 800);

    return () => clearTimeout(loadTimer);
  }, [location.pathname]);

  return (
    <div className="app">
      {isLoading && <Loader isFading={isFading} />}

      <Hero />
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/photos" element={<PhotosPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/fansites" element={<FansitesPage />} />
          <Route path="/habbo/staff" element={<StaffPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
