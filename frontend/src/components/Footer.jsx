import React from 'react'
import { Link } from 'react-router-dom'
import logo from '/images/logo1.png'
import { useLocation } from 'react-router-dom'
function Footer() {
    const location = useLocation()
    return (
        <div>
            {(location.pathname !=='/')&&(
            <footer className='bg-dark sticky p-5'>
                <div className='grid lg:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-4'>
                    <div>
                        <img src={logo} alt="" style={{ height: '150px', width: '150px' }} />
                    </div>
                    <div style={{ display: 'grid', gap: '1' }}>
                        <Link to='/HomePage' >Home</Link>
                        <Link to='/ProductPage' >Product</Link>
                        <Link to='/CartPage' >Cart</Link>
                        <Link to='/PlaceOder' >Orders</Link>
                    </div>
                    <div style={{ color: 'white' }}>
                        <h4>Contact</h4>
                        <p> 123 Demo Blvd, Miami, FL 4567, United States</p>
                        <p>+11 9876543210</p>
                        <p>florora@gmail.com</p>

                    </div>
                </div>
            </footer>
)}
        </div>
    )
}

export default Footer
