import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import LoginRegister from './components/LoginRegister';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import PlaceOrder from './components/PlaceOrder';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import Footer from './components/Footer';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        <Route path='/' element={<LoginRegister setIsLoggedIn={setIsLoggedIn} />} />
        <Route path='/HomePage' element={<HomePage/>}/>
        <Route path='/productPage' element={<ProductPage />} />
        <Route path='/CartPage' element={<CartPage />} />
        <Route path='/PlaceOder' element={<PlaceOrder />} />
       
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
