import { Link, UNSAFE_useFogOFWarDiscovery } from "react-router-dom";

function HomePage() {
  
  return (
    <div 
      style={{
        backgroundImage: "url('/images/bgimg4.jpg')", // put your image inside public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        backgroundAttachment:"fixed",
        display: "flex",
        alignItems: "center",   
        justifyContent: "center",
        color: "#e0ddd1ff",
        textAlign: "center",
      }}
    >
    
      <div style={{  padding: "40px",borderRadius: "12px" }}>
        <h1  style={{ marginTop: "15px", fontSize: "60px" }}>“Turn moments into memories <br/  >with flowers ”</h1>
        <p style={{ marginTop: "15px", fontSize: "20px" }}>
          Fresh flowers delivered to your doorstep with love and care.
        </p>
        <div style={{ marginTop: "25px" }}>
          <Link to="/ProductPage">
            <button style={{padding: "12px 25px",marginRight: "15px",backgroundColor: "#ff4d6d",color: "white",border: "none",borderRadius: "8px",cursor: "pointer",fontSize: "16px"}}>
              Shop Now
            </button>
          </Link>
          <Link to="/CartPage">
            <button style={{padding: "12px 25px", backgroundColor: "#fff",color: "#333", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px"}}>
              View Cart
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
