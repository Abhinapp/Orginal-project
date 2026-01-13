import React from 'react'

function Footer() {
  return (
    <>
    <div className=" container-fluid mt-5 bg-primary text-dark ">
        <div className="row text-start">

          {/* Column 1: Company Info */}
          <div className="col-12 col-md-3 mb-4  pe-md-4 border-end">
            <h5 className="text-uppercase text-danger">GroceryGo</h5>
            <p className="small">
              Your daily grocery needs delivered fast & fresh. Trusted by 1M+ homes.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="col-12 col-md-3 mb-4 pe-md-4 border-end">
            <h6 className="text-uppercase text-danger">Navigation</h6>
            <ul className="list-unstyled small ">
              <li><a href="#" className="text-decoration-none text-dark">Home</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Shop</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Offers</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="col-12 col-md-3 mb-4 pe-md-4 border-end">
            <h6 className="text-uppercase text-danger">Categories</h6>
            <ul className="list-unstyled small ">
              <li><a href="#" className="text-decoration-none text-dark">Fruits & Vegetables</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Dairy & Eggs</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Bakery</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Snacks</a></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="col-12 col-md-3 mb-4">
            <h6 className="text-uppercase text-danger">Support</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-decoration-none text-dark">Help Center</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Returns</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Track Order</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Report Issue</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="text-center small mt-4 border-top pt-3">
          © 2025 Door2Grocery. All rights reserved.
        </div>
      </div>
    </>
  )
}

export default Footer