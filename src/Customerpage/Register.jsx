import React from 'react'
import { Card, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <>
     <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: '100vh',
        background: 'linear-gradient(135deg, #5ad39bff, #4b4b4b)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Card
        style={{
          width: '25rem',
          padding: '2rem',
          borderRadius: '1rem',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          color: '#fff',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
        }}
      >
        <div className="text-center mb-4">
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.1)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '0 auto',
              fontSize: '1.5rem',
            }}
          >
            📝
          </div>
          <h4 className="mt-3 text-white">Create Account</h4>
        </div>

        <Form>
          <Form.Group controlId="formFullName" className="mb-3">
            <Form.Control type="text" placeholder="Full Name" />
          </Form.Group>

          <Form.Group controlId="formEmail" className="mb-3">
            <Form.Control type="email" placeholder="Email" />
          </Form.Group>

          <Form.Group controlId="formUsername" className="mb-3">
            <Form.Control type="text" placeholder="Username" />
          </Form.Group>

          <Form.Group controlId="formPassword" className="mb-3">
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>

          <Form.Group controlId="formConfirmPassword" className="mb-4">
            <Form.Control type="password" placeholder="Confirm Password" />
          </Form.Group>
           
          <Link to={'/log'}  className="w-100 btn btn-light">
            BACK TO LOGIN
          </Link>
        </Form>
      </Card>
    </div>
    </>
  )
}

export default Register