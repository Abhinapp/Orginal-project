import React from 'react'
import { Button } from 'react-bootstrap'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

function Edit() {
  return (
    <>
     <div className='my-5 container'>
      <h1 className=' mb-4 text-success'>Add Profile 
       <i className="fa-solid fa-address-card"></i>
      </h1>
       <Form>
      <Row className='my-3'>
        <Col >
          <Form.Control   placeholder="Name" defaultValue={add.name}  />
        </Col>
        <Col>
          <Form.Control  placeholder="Course" defaultValue={add.course}  />
        </Col>

                
      </Row>
      <Row>
        <Col >
          <Form.Control  placeholder="City" defaultValue={add.city}  />
        </Col>
        <Col>
          <Form.Control  placeholder="State" defaultValue={add.state}  />
        </Col>

      </Row>
      <Row className='my-3'>
        <Col>
          <Form.Control type='number'  placeholder="Phone number"defaultValue={add.phone}  />
        </Col>
        <Col>
          <Form.Control  placeholder="Zip" defaultValue={add.zip}  />
        </Col>

      </Row>
      <Row>
        <Col>
          <Form.Control  placeholder=" image Url" defaultValue={add.imageUrl}  />
        </Col>
        <Col>
          <Form.Control type='date'  placeholder="DOB" defaultValue={add.DOB}  />
        </Col>
      </Row>
    </Form>
    <Button className='btn btn-success my-5' >Submit</Button>
    </div>
    
    </>
  )
}

export default Edit