import React from 'react'
import { Link } from 'react-router-dom'

function Inventory() {
    return (
        <div className="d-flex" style={{ minHeight: '100vh' }}>

            {/* Sidebar */}
            <div className="bg-success text-white p-3" style={{ width: '250px' }}>
                <h4 className="text-center">Admin Panel</h4>
                <div className="mt-4 d-flex flex-column">
                    <Link to={"/admin"} className="my-2 text-white text-decoration-none" href="#">Dashboard</Link>
                    <Link to={"/inv"} className="my-2 text-white text-decoration-none" href="#">Inventory</Link>
                    <Link to={"/Adord"} className="my-2 text-white text-decoration-none" href="#">Orders</Link>
                </div>

                <div className="d-flex flex-column mt-5">
                    <Link className="text-white text-decoration-none btn btn-danger  mt-5" href="#">
                        <i className="fa-solid fa-right-from-bracket " ></i>
                        Logout</Link>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1 p-4">
                <h3 className="mb-4 text-primary">Inventory Table</h3>

                {/* Table Header */}
                <div className="d-flex bg-success text-white fw-bold p-2 border border-success">
                    <div className="col-1">#</div>
                    <div className="col-2">Item</div>
                    <div className="col-2">Image</div>
                    <div className="col-2">Stock</div>
                    <div className="col-2">Price</div>
                    <div className="col-3">Actions</div>
                </div>

                {/* Item 1 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">1</div>
                    <div className="col-2">Rice 5kg</div>
                    <div className="col-2">
                        <img src="https://m.media-amazon.com/images/I/81WS21nrloL._UF1000,1000_QL80_.jpg" alt="Rice"
                            className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">120 units</div>
                    <div className="col-2">₹450</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">2</div>
                    <div className="col-2">Sunflower Oil 1L</div>
                    <div className="col-2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7mb0Mt9szS8GORkziuJin1SLQqTKUslt92g&s"
                            alt="Oil" className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">75 units</div>
                    <div className="col-2">₹140</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">3</div>
                    <div className="col-2">Wheat Flour 10kg</div>
                    <div className="col-2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh5Dwz3r2mkDynaCGbbBfBbGd1M-ZiaC6pnA&s"
                            alt="Flour" className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">90 units</div>
                    <div className="col-2">₹510</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

                {/* Item 4 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">4</div>
                    <div className="col-2">Sugar 1kg</div>
                    <div className="col-2">
                        <img src="https://m.media-amazon.com/images/I/41XDxFG9WzL._UF1000,1000_QL80_.jpg"
                            alt="Sugar" className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">60 units</div>
                    <div className="col-2">₹45</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

                {/* Item 5 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">5</div>
                    <div className="col-2">Tea Powder 500g</div>
                    <div className="col-2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCB31XSqgOP3EKSHEX1qsWrouf-dLUSH1rsQ&s"
                            alt="Tea" className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">40 units</div>
                    <div className="col-2">₹120</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

                {/* Item 6 */}
                <div className="d-flex align-items-center border-bottom p-2 border-primary">
                    <div className="col-1">6</div>
                    <div className="col-2">Milk 1L Pack</div>
                    <div className="col-2">
                        <img src="https://5.imimg.com/data5/SELLER/Default/2022/4/XN/XO/GT/48185030/milk-packaging-box.jpg"
                            alt="Milk" className="img-fluid" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-2">150 units</div>
                    <div className="col-2">₹60</div>
                    <div className="col-3">
                        <button className="btn btn-warning btn-sm me-2">Edit</button>
                        <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Inventory 