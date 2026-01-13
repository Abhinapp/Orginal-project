import React from 'react'
import { Link } from 'react-router-dom'

function AdmOrder() {
    return (
        <>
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
                    <h3 className="mb-4 text-success">Customer Orders</h3>

                    <div className="table-responsive">
                        <div className="table w-100 border">
                            {/* Table Header */}
                            <div className="d-flex bg-success text-white p-2 fw-bold ">
                                <div className="col-1">#</div>
                                <div className="col-2">Customer</div>
                                <div className="col-2">Date</div>
                                <div className="col-2">Total</div>
                                <div className="col-2">Status</div>
                                <div className="col-3">Actions</div>
                            </div>

                            {/* Order 1 */}
                            <div className="d-flex border-bottom p-2 align-items-center text-dark">
                                <div className="col-1">1</div>
                                <div className="col-2">John Doe</div>
                                <div className="col-2">2025-07-15</div>
                                <div className="col-2">₹1,250</div>
                                <div className="col-2">
                                    <span className="badge bg-warning text-dark">Pending</span>
                                </div>
                                <div className="col-3">
                                    <button className="btn btn-sm btn-success me-2">Approve</button>
                                    <button className="btn btn-sm btn-danger">Cancel</button>
                                </div>
                            </div>

                            {/* Order 2 */}
                            <div className="d-flex border-bottom p-2 align-items-center text-dark">
                                <div className="col-1">2</div>
                                <div className="col-2">Anjali S</div>
                                <div className="col-2">2025-07-14</div>
                                <div className="col-2">₹980</div>
                                <div className="col-2">
                                    <span className="badge bg-success">Delivered</span>
                                </div>
                                <div className="col-3">
                                    <button className="btn btn-sm btn-secondary me-2" disabled>Approve</button>
                                    <button className="btn btn-sm btn-danger">Cancel</button>
                                </div>
                            </div>

                            {/* Order 3 */}
                            <div className="d-flex border-bottom p-2 align-items-center text-dark">
                                <div className="col-1">3</div>
                                <div className="col-2">Raj Patel</div>
                                <div className="col-2">2025-07-13</div>
                                <div className="col-2">₹520</div>
                                <div className="col-2">
                                    <span className="badge bg-danger">Cancelled</span>
                                </div>
                                <div className="col-3">
                                    <button className="btn btn-sm btn-success me-2">Approve</button>
                                    <button className="btn btn-sm btn-danger" disabled>Cancel</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default AdmOrder