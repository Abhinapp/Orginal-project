import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <> 
<header
  className="py-5 px-5"
  style={{
    backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/053/701/370/small_2x/paper-shopping-bag-full-of-groceries-with-a-large-3d-pin-and-map-above-the-bag-on-a-bright-yellow-background-picture-photo.jpg')",
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    color: "white",
    height: "600px", // adjust if needed to fit the image height
  }}
>
  <div className="container px-4 px-lg-5 h-100 d-flex mt-5 ">
    <div className=" text-white">
      <h1 className="display-4 fw-bolder">Door2Grocery</h1>
      <p className="lead fw-normal text-light mb-0">Grocery at Your Doorstep</p>
    </div>


  </div>



  
</header>






    
        {/* Hero Section */}
      <div className="bg-light ">
        <div className="container text-center">
          <h1 className="mb-3 text-secondary">Fresh Groceries Delivered Fast</h1>
          <p className="mb-4 text-muted">Your favorite grocery items at your doorstep. Simple, Fast, and Secure.</p>
          <Link to={'/log'} className="btn btn-warning btn-lg">Shop Now</Link>
        </div>
      </div>

      {/* Features */}
      <div className="container my-5">
        <div className="row text-center">
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm border-secondary">
              <h4>Simple</h4>
              <p>Easily search and order groceries from a user-friendly interface.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm border-secondary">
              <h4>Fast</h4>
              <p>Instant updates and real-time inventory tracking ensure rapid delivery.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm border-secondary">
              <h4>Secure</h4>
              <p>Safe payments and order history tracking protect your information.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-light border border-warning py-5">
        <div className="container text-center">
          <h2 className="text-secondary mb-4">Popular Categories</h2>
          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="border p-3 rounded border-warning ">
                <h5>Vegetables</h5>
                <small>150 items</small>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="border p-3 rounded border-warning">
                <h5>Fruits</h5>
                <small>120 items</small>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="border p-3 rounded border-warning">
                <h5>Dairy</h5>
                <small>80 items</small>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="border p-3 rounded border-warning">
                <h5>Snacks</h5>
                <small>60 items</small>
              </div>
            </div>
          </div>
        </div>
      </div>


     <div className='container border shadow border-3 mt-3'>
      <div className='row'>
        <div className='col'>
          <img src="https://assets-v2.lottiefiles.com/a/7167632e-1162-11ee-bde3-47574dc699dc/Dd5TfPkAiq.gif" alt="" className='w-100' />

        </div>
        <div className='col-8 d-flex flex-column p-3 justify-content-center'>
          <h3>Simple,Faste and Secure</h3>
          <p style={{textAlign:'justify'}}>Our grocery delivery app is designed with a focus on simplicity, speed, and security to enhance the customer experience. The user interface is intuitive and easy to navigate, allowing customers to quickly find and order their essentials without confusion. Speed is prioritized at every step—from fast loading times to real-time order tracking and quick delivery to your doorstep. Security is built into the system with encrypted payments, secure logins, and strict data privacy measures to protect customer information. Together, these principles ensure a smooth, reliable, and trustworthy grocery shopping experience from your phone.</p>
        </div>

      </div>

     </div>

    

    



</>

     
  )
}

export default Home














 