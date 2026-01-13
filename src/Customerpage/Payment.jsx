import React from 'react'

function Payment() {
  return (
    <>
    <div className="mb-5 fw-bold fs-5 text-center mt-3 text-primary">Payment Method</div>
       <div className="container my-3">
      <div className="row">
        {/* Payment Method Section */}
        <div className="col-md-7">
          

          {/* Cash on Delivery */}
          <div className="d-flex justify-content-between align-items-center border rounded border-success px-3 py-2 mb-2 bg-success bg-opacity-25">
            <div className="d-flex align-items-center gap-2">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm8TKfN-eIK3trFu6O-Zp06bI6iOq7KoEuiQ&s"
                alt="Cash"
                width="25"
              />
              <span className="small">Cash on Delivery</span>
            </div>
            <input type="radio" name="paymentMethod" />
          </div>

          {/* UPI Payment */}
          <div className="d-flex justify-content-between align-items-center border rounded border-success px-3 py-2 mb-3 bg-success bg-opacity-25">
            <div className="d-flex align-items-center gap-2">
              <img
                src="https://images.seeklogo.com/logo-png/43/2/united-press-international-upi-logo-png_seeklogo-433414.png"
                alt="UPI"
                width="25"
              />
              <span className="small">UPI Payment</span>
            </div>
            <input type="radio" name="paymentMethod" />
          </div>

          {/* Compact Address Section */}
          <div className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0">Select Delivery Address</h6>
              <div className="text-danger fw-semibold small" style={{ cursor: 'pointer' }}>
                +ADD NEW ADDRESS  
              </div>
            </div>

            <div className="border rounded p-2 bg-success bg-opacity-25">
              <div className="fw-semibold small">Aman</div>
              <div className="text-muted small">Los Angeles, 22-Electronic City, Washington</div>
              <div className="text-muted small">State - 69896</div>
              <div className="text-muted small mb-2">6282694500</div>

              {/* Smaller Google Map iframe */}
              <div className="mb-2">
                <div className="ratio ratio-16x9" style={{ height: '120px' }}>
                  <iframe
                    title="Aman Location"
                    src="https://maps.google.com/maps?q=Los%20Angeles%20Electronic%20City&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              <div className="text-center">
                <div
                  className="btn text-white w-100 py-1 small"
                  style={{ backgroundColor: '#4e997bff', fontSize: '13px' }}
                >
                  Deliver to this Address
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Price Details Section */}
        <div className="col-md-5">
          <div className="border rounded border-success p-3 shadow-sm bg-white mt-5">
            <div className="fw-bold fs-5 mb-3">Price Details</div>

            <div className="d-flex justify-content-between mb-2">
              <span>Total Product Price :</span>
              <span>₹1376</span>
            </div>

            <div className="d-flex justify-content-between mb-2 text-success">
              <span>Total Discounts :</span>
              <span>₹137.6</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Order Total :</span>
              <span>₹1238.4</span>
            </div>

            <div className="alert alert-success p-2 small" role="alert">
              ✅ Yay! Your total discount is ₹137.6
            </div>

            <button className="btn w-100 btn-success">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Payment