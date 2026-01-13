import React from 'react'
import { Link } from 'react-router-dom'


function Profile() {
  return (
   <>
       <div
      className="container d-flex flex-column align-items-center p-0 mt-5"
      style={{
        maxWidth: '400px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div className="w-100 bg-primary" style={{  height: '100px' }}></div>

      {/* Profile Image */}
      <div className="text-center" style={{ marginTop: '-50px' }}>
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="Profile"
          className="rounded-circle border border-white"
          style={{ width: '100px', height: '100px', objectFit: 'cover' }}
        />
      </div>

      {/* Name */}
      <div className="text-center mt-2">
        <h5 className="fw-bold mb-1 text-dark">Rita Smith</h5>
      </div>

      {/* Static Input Fields */}
      <div className="w-100 text-start px-4 mt-3">
        <div className="mb-3">
          <label className="form-label text-dark">Phone</label>
          <input
            type="text"
            className="form-control "
            placeholder='enter phone number'
            
          />
        </div>
        <div className="mb-4">
          <label className="form-label text-dark">Mail</label>
          <input
            type="email"
            className="form-control"
            placeholder='enter email id'
            
          />
        </div>
      </div>

      {/* Divider */}
      <div className="w-100 border-top"></div>

      {/* Dark Mode Toggle */}
      <div className="w-100 d-flex justify-content-between align-items-center px-4 py-3">
        <div className="d-flex align-items-center">
          <i className="bi bi-moon me-2 text-dark"></i>
          <span className='text-dark'>Dark mode</span>
        </div>
        <div className="form-check form-switch m-0">
          <input
            className="form-check-input border-primary"
            type="checkbox"
            role="switch"
            id="darkModeSwitch"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="w-100 border-top border-primary "></div>

      {/* Menu Options */}
        <div className="mb-4">
          <label className="form-label text-dark border-primary">Address</label>
          <input
            type="text"
            className="form-control"
            placeholder='enter address'
          />
        </div>

      

      <div className="w-100 d-flex align-items-center px-4 py-3">
        <i className="bi bi-box-arrow-right me-3"></i>
       <Link to={'/log'} className='btn btn-danger text-light' >Logout</Link>
      </div>
    </div>
     
   
   </>
  )
}

export default Profile