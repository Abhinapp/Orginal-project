import React from 'react'
import { Card, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <> 
  
   <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: '80vh',
        background: 'linear-gradient(135deg, #5ad39bff, #4b4b4b)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Card
        style={{
          width: '22rem',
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
            }}
          >
            📷
          </div>
        </div>

        <Form>
          <Form.Group controlId="formUsername" className="mb-3">
            <Form.Control type="text" placeholder="Username" />
          </Form.Group>

          <Form.Group controlId="formPassword" className="mb-3">
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>

  <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
      <div className="d-flex flex-wrap gap-3">
        <Form.Check
          type="radio"
          name="role"
          label="Admin"
          id="admin"
        />
      
        <Form.Check
          type="radio"
          name="role"
          label="User"
          id="user"
        />
      </div>

      <a
        href="#"
        className="text-white-50 text-decoration-none"
        style={{ fontSize: '0.875rem', whiteSpace: 'nowrap' }}
      >
        Forgot Password?
      </a>
    </div>


          <Link to={'/dash'}  className="w-100 mb-2 btn btn-light">
            LOGIN
          </Link>
          <Link to={'/reg'} className="w-100 btn border-light">
            REGISTER
          </Link>
        </Form>
      </Card>
    </div>
    </>
  )
}

export default Login