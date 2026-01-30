import { useEffect, useState } from 'react';
import axios from 'axios';
import '../Cart.css'
function CartPage() {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    const res = await axios.get('http://localhost:5000/api/cart');
    setCart(res.data);
  };

  const updateQty = async (name, type) => {
    await axios.post('http://localhost:5000/api/cart/update', { name, type });
    fetchCart();
  };

  const removeItem = async (name) => {
    try {
      await axios.post('http://localhost:5000/api/cart/remove', { name });
      fetchCart();
    } catch (err) {
      console.error("Failed to remove item", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className='page'>
      <div className='container'>
      <h2 style={{color:'white'}}>Cart</h2>
      {cart.map(item => (
        <div key={item.name} style={{padding:'70px'}} className='flex lg:flex-cols-2 sm:flex-cols-1 md:flex-cols-2 gap-4'>
         <div> <img src={item.image} alt={item.name} style={{ height: '300px ',width:'220px',borderRadius:'40px' }} /></div>
         <div style={{padding:'80px'}}> <span style={{color:'white'}}>{item.name} - ₹{item.price} x {item.quantity}</span>
          <button onClick={() => updateQty(item.name, "inc")}>+</button>
          <button onClick={() => updateQty(item.name, "dec")}>-</button> 
          <button onClick={() => removeItem(item.name)} style={{color:'white'}}>Remove</button></div>
        </div>
      ))}
      <h3 style={{color:'white'}}>Total: ₹{total}</h3>
      <button onClick={() => navigate('/order')}>Place Order</button>
    </div>
    </div>
  );
}

export default CartPage;
