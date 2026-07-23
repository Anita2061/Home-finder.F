import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './Components/Navbar'
import RoomCard from './Components/RoomCard'
import MainPage from './Pages/MainPage'
import SavedRooms from './Pages/SavedRooms'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import AddRooms from './AddRooms'
import SingleRoom from './Pages/SingleRoom'
import Profile from './Pages/Profile'
import ChatBot from './Components/ChatBot'
import Footer from './Components/Footer'

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
};

const AppLayout = () => {
  const { pathname } = useLocation();
  const hideFooter = pathname.startsWith('/room/');

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <ChatBot />
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/saved' element={<SavedRooms />} />
        <Route path='/roomCard' element={<RoomCard />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/add-room' element={<AddRooms />} />
        <Route path='/room/:id' element={<SingleRoom />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
      {!hideFooter && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
