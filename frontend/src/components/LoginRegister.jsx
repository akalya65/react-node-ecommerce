import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../LoginRegister.css';
import ProductPage from './ProductPage';

const LoginRegister = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'register';
     

    try {
      const apiBase = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ? import.meta.env.VITE_API_URL : 'http://localhost:5000/api';
      const res = await axios.post(`${apiBase}/${endpoint}`, {
        email,
        password,
      });

      if (isLogin) {
        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
          if (setIsLoggedIn) setIsLoggedIn(true);
          navigate('/HomePage');
        } else {
          alert('No token received. Please try logging in.');
        }
      } else {
        alert('Registration successful. Please log in.');
        setIsLogin(true);
        navigate('/');
      }
    } catch (err) {
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert('Something went wrong. Please try again.');
      }
    }
  };

  return (
    
   <div style={{
        backgroundImage: "url('/images/login.jpg')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",   
        justifyContent: "center",
        color: "#dcdcd9ff",
        textAlign: "center",}}>
     <div className='login-container'>
      <div className="login-box">
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required/>
          <br/>
          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br/>
          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        </form>
        <p
          onClick={() => setIsLogin(!isLogin)}
          style={{ cursor: 'pointer', color: 'blue', marginTop: '10px' }}
        >
          {isLogin ? 'Need to Register?' : 'Already have an account? Login'}
        </p>
      </div>
    </div>
   </div>
  );
};

export default LoginRegister;
