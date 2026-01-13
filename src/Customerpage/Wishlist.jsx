import React from 'react'
import { Link } from 'react-router-dom'


function Wishlist() {
    return (
        <>
        <h2 className="ms-4 text-success mb-4 mt-3">My Wishlist</h2>

            <div className="container my-5">
                

                <div className="row g-4">
                    {/* Item 1 */}
                    <div className="col-md-4">
                        <div className="border rounded border-success p-3 shadow-sm d-flex flex-column h-100">
                            <div className="text-center mb-3">
                                <img
                                    src="https://www.the-olivegrove.co.uk/cdn/shop/products/layschipsoregano.jpg?v=1680875818"
                                    alt="Fortune Sunflower Oil"
                                    className="img-fluid"
                                    style={{ height: '250px', objectFit: 'cover', borderRadius: '8px' }}
                                />
                            </div>
                            <h5 className="text-dark">Lays</h5>
                            <p className="text-muted">Price: ₹19</p>
                            <div className="mt-auto">
                                <div className="btn btn-danger w-100">Remove</div>
                            </div>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="col-md-4">
                        <div className="border rounded p-3 shadow-sm d-flex border-success flex-column h-100">
                            <div className="text-center mb-3">
                                <img
                                    src="https://www.murarisweets.com/cdn/shop/files/MotichoorLaddu4.png?v=1709528857"
                                    alt="Patanjali Ghee"
                                    className="img-fluid"
                                    style={{ height: '250px', objectFit: 'cover', borderRadius: '8px' }}
                                />
                            </div>
                            <h5 className="text-dark">Laddu</h5>
                            <p className="text-muted">Price: ₹49</p>
                            <div className="mt-auto">
                                <div className="btn btn-danger w-100">Remove</div>
                            </div>
                        </div>
                    </div>

       
                </div>
            </div>
        </>
    )
}

export default Wishlist