import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <>
      <div >
        <Navbar className="bg-body-tertiary ">
          <Container>
            <Navbar.Brand href="#home">
              <img
                alt=""
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7LM1FO0uKFI183vZTwLz4EXGzmP1SPdQtfw&s"
                width="30"
                height="30"
                className="d-inline-block align-top"
              />{' '}
              React Bootstrap
            </Navbar.Brand>
            <div>
              <Link to={"/wish"} className='btn border p-2 border border-warning my-3 text-light ' >
                <i className="fa-solid fa-heart  text-danger" ></i>{''}
                {/* Wishlist {' '} */}
                {/* <span className='badge bg-dark'>{wishlist.length}</span> */}
              </Link>


              <Link to='/cart' className='btn border p-2 border border-warning ms-3 text-light' >
                <i className="fa-solid fa-cart-shopping text-success"></i>
                {/* Cart {' '} */}
                {/* <span className='badge bg-dark'>{cart.length}</span> */}
              </Link>

              <Link to={'/pro'} className='btn border p-2 border border-warning ms-3 text-light' >
               <i class="fa-solid fa-user text-info"></i>
               
              </Link>

            </div>
          </Container>
        </Navbar>
      </div>
    </>
  )
}

export default Header