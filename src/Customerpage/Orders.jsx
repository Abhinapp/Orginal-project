import React from 'react'


function Orders() {
  return (
    <>
      <div className="container my-5">
      <h4 className="mb-4">Order Details</h4>

      {/* Order Box 1 */}
      <div className=" p-4 rounded shadow-sm mb-4">
        <div className="row">
          <div className="col-md-8">
            <div className='text-dark'><strong>Order ID:</strong> #A2574TDSA0987</div>
            <div className='text-dark'><strong>Date:</strong> 1st January, 2023</div>
            <div className='text-dark'><strong>Payment Method:</strong> UPI</div>
            <div className='text-dark'>
              <strong>Order Status:</strong>
              <span className="badge bg-warning text-dark ms-2">Pending</span>
            </div>
          </div>
        </div>

        <hr />

        {/* Product 1 */}
        <div className="row align-items-center mb-3">
          <div className="col-md-1">
            <img src="https://5.imimg.com/data5/ECOM/Default/2024/7/431809902/WX/LH/HE/64569464/boondi-laddu-665537.jpg" alt="" className="img-fluid rounded" />
          </div>
          <div className="col-md-6">
            <div className='text-dark'><strong>Laddu </strong></div>
            <div className="text-muted small">Classic</div>
            <div className="mt-2">
              <a href="#" className="me-3 small text-decoration-none">View Product</a>
              <a href="#" className="small text-decoration-none">Similar Product</a>
            </div>
          </div>
          <div className="col-md-2 fw-bold text-dark">$19</div>
        </div>

        {/* Product 2 */}
        <div className="row align-items-center mb-3">
          <div className="col-md-1">
            <img src="https://images.albertsons-media.com/is/image/ABS/960312465-ECOM?$ng-ecom-pdp-desktop$&defaultImage=Not_Available" alt="" className="img-fluid rounded" />
          </div>
          <div className="col-md-6">
            <div className='text-dark'><strong>Lays</strong></div>
            <div className="text-muted small">Special Tag</div>
            <div className="mt-2">
              <a href="#" className="me-3 small text-decoration-none">View Product</a>
              <a href="#" className="small text-decoration-none">Similar Product</a>
            </div>
          </div>
          <div className="col-md-2 fw-bold text-dark">$49</div>
        </div>

        {/* Buttons */}
        <div className="mt-3">
          <button className="btn btn-outline-secondary me-2">View Order</button>
          <button className="btn btn-outline-secondary">View Invoice</button>
        </div>
      </div>

      {/* Order Box 2 */}
      <div className="bg-white p-4 rounded shadow-sm mb-4">
        <div className="row">
          <div className="col-md-8 ">
            <div className='text-dark'><strong>Order ID:</strong> #A2574TDSA0987</div>
            <div className='text-dark'><strong>Date:</strong> 1st January, 2023</div>
            <div className='text-dark'><strong>Payment Method:</strong> Razorpay</div>
            <div>
              <strong className='text-dark'>Order Status:</strong>
              <span className="badge bg-success ms-2 ">Delivered</span>
            </div>
          </div>
        </div>

        <hr />

        {/* Product 1 */}
        <div className="row align-items-center mb-3">
          <div className="col-md-1">
            <img src="https://5.imimg.com/data5/ECOM/Default/2024/7/431809902/WX/LH/HE/64569464/boondi-laddu-665537.jpg" alt="" className="img-fluid rounded" />
          </div>
          <div className="col-md-6">
            <div className='text-dark'><strong>Laddu</strong></div>
            <div className="text-muted small ">Classic</div>
            <div className="mt-2">
              <a href="#" className="me-3 small text-decoration-none">View Product</a>
              <a href="#" className="small text-decoration-none">Similar Product</a>
            </div>
          </div>
          <div className="col-md-2 fw-bold text-dark">$19</div>
        </div>

        {/* Product 2 */}
        <div className="row align-items-center mb-3">
          <div className="col-md-1">
            <img src="https://images.albertsons-media.com/is/image/ABS/960312465-ECOM?$ng-ecom-pdp-desktop$&defaultImage=Not_Available" alt="speaker" className="img-fluid rounded" />
          </div>
          <div className="col-md-6">
            <div className='text-dark'><strong>Lays</strong></div>
            <div className="text-muted small">Special Tag</div>
            <div className="mt-2">
              <a href="#" className="me-3 small text-decoration-none ">View Product</a>
              <a href="#" className="small text-decoration-none ">Similar Product</a>
            </div>
          </div>
          <div className="col-md-2 fw-bold text-dark">$49</div>
        </div>

        {/* Buttons */}
        <div className="mt-3">
          <button className="btn btn-outline-secondary me-2">View Order</button>
          <button className="btn btn-outline-secondary">View Invoice</button>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Orders