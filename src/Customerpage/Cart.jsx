import React from 'react'
import { Link } from 'react-router-dom'

// import 'bootstrap/dist/css/bootstrap.min.css';


function Cart() {
  return (
    <>
    <div className="container my-5 text-dark">
      <h3 className="mb-4">Your Cart (4 items)</h3>

      {/* Table Header */}
      <div className="border border-secondary rounded">
        <div className="row fw-bold border-bottom p-2">
          <div className="col-5">Item</div>
          <div className="col-2">Price</div>
          <div className="col-3">Quantity</div>
          <div className="col-2">Total</div>
        </div>

        {/* Item 1 */}
        <div className="row border-bottom p-2">
          <div className="col-5">
            <strong>Laddu</strong><br />
            <span className="text-warning">Estimated Ship Date: June 6th</span><br />
            <small className="text-primary">Fuel Source: Wood Only</small>
          </div>
          <div className="col-2">$49.99</div>
          <div className="col-3">
            <div className="d-flex justify-content-center align-items-center">
              <button className="btn btn-sm btn-outline-secondary">-</button>
              <span className="mx-2">1</span>
              <button className="btn btn-sm btn-outline-secondary">+</button>
            </div>
          </div>
          <div className="col-2">$49.99</div>
        </div>

        {/* Item 2 */}
        <div className="row border-bottom p-2">
          <div className="col-5">
            <strong>Lays</strong><br />
            <span className="text-danger small">Add accident protection for $29.99</span>
          </div>
          <div className="col-2">$19.99</div>
          <div className="col-3">
            <div className="d-flex justify-content-center align-items-center">
              <button className="btn btn-sm btn-outline-secondary">-</button>
              <span className="mx-2">1</span>
              <button className="btn btn-sm btn-outline-secondary">+</button>
            </div>
          </div>
          <div className="col-2">$19.99</div>
        </div>

        {/* Item 3 */}
        <div className="row border-bottom p-2">
          <div className="col-5"><strong>Starters (4 pack)</strong></div>
          <div className="col-2">$0.00</div>
          <div className="col-3 text-center">1</div>
          <div className="col-2">$0.00</div>
        </div>

        {/* Item 4 */}
        <div className="row p-2">
          <div className="col-5"><strong>Charcoal Grill Pack</strong></div>
          <div className="col-2">$0.00</div>
          <div className="col-3 text-center">1</div>
          <div className="col-2">$0.00</div>
        </div>
      </div>

      {/* Totals Section */}
      <div className="row justify-content-end mt-4">
        <div className="col-md-6">
          <div className="border border-secondary rounded p-3">
            <div className="d-flex justify-content-between mb-2">
              <div>Subtotal:</div>
              <div>$69.98</div>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <div>Sales Tax:</div>
              <div>$5.00</div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <input type="text" className="form-control" placeholder="Coupon Code" />
              </div>
              <div className="col text-end">
                <button className="btn btn-link text-danger p-0">Add Coupon</button>
              </div>
            </div>
            <hr />
            <div className="d-flex justify-content-between">
              <strong>Grand Total:</strong>
              <strong>$74.98</strong>
            </div>
            <div className="mt-2 text-success small">
              Congrats, you're eligible for <strong>Free Shipping</strong>
            </div>
            <Link to={'/pay'} className="btn btn-dark w-100 mt-3 text-light">Check out</Link>
          </div>
        </div>
      </div>
    </div>
    
    
    </>
  )
}

export default Cart