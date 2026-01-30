import bouquets from '../bouquets.json'
import axios from 'axios';
import '../Product.css'

function ProductPage() {
  const handleAdd = async (item) => {
    try {
      await axios.post('http://localhost:5000/api/cart/add', item);
      alert("Added to cart");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div className='body'>
    <div className='product-grid  ' >
      {Object.keys(bouquets).map((flowerType) => (
        <div key={flowerType} >
          <h2>{flowerType}</h2>
          {bouquets[flowerType].map((p) => (
            <div key={p.name} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 10px'}} >
              <h4>{p.name}</h4>
              <p>{p.description}</p>
              <p>₹{p.price}</p>
              <img src={p.image} alt={p.name} style={{height:'200px'}} />
              <button onClick={() => handleAdd(p)} className=''>Add to Cart</button>
            </div>
          ))}
        </div>
      ))}
    </div>
    </div>
  );
}

export default ProductPage;
