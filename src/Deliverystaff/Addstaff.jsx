import React from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { Button } from 'react-bootstrap';

function Addstaff() {
  return (
    <>
       <div className='my-5 container '>
      <h1 className=' mb-4 text-success'>Add Staff Profile 
       <i className="fa-solid fa-address-card"></i>
      </h1>
       <Form>
      <Row className='my-3'>
        <Col >
          <Form.Control   placeholder="Name" />
        </Col>
        <Col>
          <Form.Control  placeholder="position" />
        </Col>

                
      </Row>
      <Row>
        <Col >
          <Form.Control  placeholder="City" />
        </Col>
        <Col>
          <Form.Control  placeholder="State" />
        </Col>

      </Row>
      <Row className='my-3'>
        <Col>
          <Form.Control type='number'  placeholder="Phone number" />
        </Col>
        <Col>
          <Form.Control  placeholder="Zip" />
        </Col>

      </Row>
      <Row>
        <Col>
          <Form.Control placeholder=" image Url" />
        </Col>
        <Col>
          <Form.Control type='date'  placeholder="DOB" />
        </Col>
      </Row>
    </Form>
    <Button className='btn btn-success my-5' >Submit</Button>
    </div>
    
    
    </>
  )
}

export default Addstaff