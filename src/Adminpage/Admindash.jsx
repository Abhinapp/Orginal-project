import React from 'react'
import { Link } from 'react-router-dom'

function Admindash() {
  return (
    <>
      <div className="d-flex" style={{ minHeight: '100vh' }}>
        {/* Sidebar */}
        <div className="bg-success text-white p-3" style={{ width: '250px' }}>
          <div className="text-center mb-4">
            <h4>Admin Panel</h4>
          </div>
          <div className="d-flex flex-column">
            <Link to={'/admin'} href="#" className="text-white mb-2 text-decoration-none">Dashboard</Link>
            <Link to={"/inv"} href="#" className="text-white mb-2 text-decoration-none">Inventory</Link>
            <Link to={"/Adord"} href="#" className="text-white mb-2 text-decoration-none">Orders</Link>
            <Link to={'/staff'} href="#" className="text-white mb-2 text-decoration-none">Delivery Staff</Link>

          </div>

          <div className="d-flex flex-column mt-5">
            <Link className="text-white text-decoration-none btn btn-danger  mt-5" href="#">
              <i className="fa-solid fa-right-from-bracket " ></i>
              Logout</Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1">
          {/* Top Navbar */}
          <div className="bg-light p-3 d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Dashboard</h5>
            <div>
              <span className="me-2">Signed in as:</span>
              <strong>Admin</strong>
            </div>
          </div>

          {/* Dashboard Cards */}
          <div className="container-fluid p-4 mt-5">
            <div className="row mb-4">
              <div className="col-md-3">
                <div className="p-3 shadow-sm bg-white rounded border border-warning">
                  <h6>Total Orders</h6>
                  <h3>128</h3>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 shadow-sm bg-white rounded border border-warning ">
                  <h6>Items in Stock</h6>
                  <h3>532</h3>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 shadow-sm bg-white rounded border border-warning">
                  <h6>Active Users</h6>
                  <h3>74</h3>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 shadow-sm bg-white rounded border border-warning">
                  <h6>Pending Deliveries</h6>
                  <h3>19</h3>
                </div>
              </div>
            </div>

            {/* Placeholder for Recent Orders */}
            <div className="row">
              <div className="col-md-12">
                <div className="p-4 shadow-sm bg-white rounded border border-secondary mt-4">
                  <h5>Recent Orders</h5>
                  <p>Order management and history will be displayed here.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Admindash