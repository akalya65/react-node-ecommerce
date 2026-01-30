import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const location = useLocation()
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    if (setIsLoggedIn) setIsLoggedIn(false); 
    navigate("/");
  };

  return (
    <>
   {(location.pathname !=='/')&&(
    <div className="bgImg">
      <nav style={{background:'rgba(255, 255, 255, 0.12)',
      backdropFilter:'blur(10px)',
      WebkitAlignContent:'blur(10px)',borderRadius:'15px',
border:'1px solid rgba(255,255,255,0.3'}} className=''>
        
        <div className="flex space-x-4 p-4">
          <h1>Florora</h1>
          <div className='ms-auto space-x-4'>
          <Link to="/HomePage" className="text-gray-300 hover:text-white linkStyle ">Home</Link>          
          <Link to="/ProductPage" className="text-gray-300 hover:text-white linkStyle">Product</Link>          
          <Link to="/CartPage" className="text-gray-300 hover:text-white linkStyle">Cart</Link>
          <Link to="/PlaceOder" className="text-gray-300 hover:text-white linkStyle">Orders</Link>

          {isLoggedIn ? (
            <button 
              onClick={handleLogout} 
              className="text-gray-300 hover:text-white bg-red-600 px-3 py-1 rounded">
              Logout
            </button>
          ) : (
            <Link to="/" className="text-gray-300 hover:text-white">Login</Link>
          )}
          </div>
        </div>
      </nav>
    </div>
)}
     </>
  );
}

export default Navbar;
