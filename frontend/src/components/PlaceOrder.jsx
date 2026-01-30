import { useState, useEffect } from 'react';
import axios from 'axios';
import '../Cart.css'
function PlaceOrder() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({
    name: '',
    address: '',
    payment: 'Cash on Delivery',
  });

  useEffect(() => {
    const fetchCart = async () => {
      const res = await axios.get('http://localhost:5000/api/cart');
      setCart(res.data);
    };
    fetchCart();
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleConfirm = async () => {
  if (!form.name || !form.address) {
    alert("Please fill all details");
    return;
  }

  try {
    await axios.post("http://localhost:5000/api/orders/place-order", {
      name: form.name,
      address: form.address,
      payment: form.payment,
      items: cart,
      total,
    });

    alert(`Order placed successfully!\nThank you, ${form.name}`);
  } catch (err) {
    alert("Order failed");
    console.error(err);
  }
};

  return (
   <div className='page'>
     <div className='container'>
      <h2>Place Order</h2>
      {cart.map(item => (
      <div key={item._id} style={{ marginBottom: "10px", color:'white',padding:'70px' }} className='flex lg:flex-cols-2 sm:flex-cols-1 md:flex-cols-2 gap-4'>
        <div><img 
          src={item.image} 
          alt={item.name} 
          width="80" 
          style={{ marginRight: "10px" ,height: '300px ',width:'230px',borderRadius:'40px' }} /></div>
       <div style={{padding:'80px'}}>
         <span>
          {item.name} - ₹{item.price} × {item.quantity}
        </span>
       </div>
      </div>
    ))}
      <div className='' style={{ marginBottom: "10px", color:'white'}}>
        <label>Name: </label>
      <input name="name" value={form.name} onChange={handleChange} /><br />

      <label>Address: </label>
      <textarea name="address" value={form.address} onChange={handleChange}></textarea><br />

      <label>Payment Method: </label>
      <select name="payment" value={form.payment} onChange={handleChange}>
        <option value="Cash on Delivery">Cash on Delivery</option>
        <option value="UPI">UPI</option>
        <option value="Card">Card</option>
      </select><br /><br />

      <h3>Total: ₹{total}</h3>

      <button onClick={handleConfirm}>Confirm Order</button>
      </div>
    </div>
   </div>
  );
}

export default PlaceOrder;
