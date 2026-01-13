import React from 'react'
import { Link } from 'react-router-dom';
import { Card } from 'react-bootstrap';


function Dashboard() {
  return (
    <>
      <div className="d-flex" style={{ minHeight: '100vh' }}>

        {/* Sidebar */}
        <div className="bg-success text-white p-3" style={{ width: '250px' }}>
          <h4 className="text-center">QuickGrocer</h4>
          <div className="d-flex flex-column mt-4 mb-5">
            <Link to={'/dash'} className="text-white mb-2 text-decoration-none" href="#">Dashboard</Link>
            <Link to={'/order'} className="text-white mb-2 text-decoration-none" href="#">My Orders</Link>
            {/* <Link className="text-white mb-2 text-decoration-none" href="#">Inventory</Link> */}



          </div>
          <div className="d-flex flex-column mt-5">
            <Link className="text-white text-decoration-none btn btn-danger  mt-5" href="#">
              <i className="fa-solid fa-right-from-bracket " ></i>
              Logout</Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 bg-light p-4">

          {/* Top Bar */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>Dashboard</h4>
            <div className="d-flex align-items-center gap-3">
              <input type="text" className="form-control" placeholder="Search..." style={{ maxWidth: '200px' }} />

            </div>
          </div>




          
          {/* Product Categories Section */}
          <div className="bg-white shadow rounded p-4 ">
            <h5 className="mb-4">Product Categories</h5>
            <div className="row g-3 ">
              <div className="col-md-4 ">
                <Link to={'/veg '} className='btn border border-warning p-3 rounded d-flex justify-content-between align-items-center '>
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none text-primary">vegitable

                    </Link><br />
                    <small className="text-muted">150 items</small>
                  </div>
                  <span className="badge bg-success">Fresh</span>

                </Link>

              </div>
              <div className="col-md-4">
                <Link to={'/fru'} className="btn  border border-warning p-3 rounded d-flex justify-content-between align-items-center">
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none ">Fruits</Link><br />
                    <small className="text-muted">90 items</small>
                  </div>
                  <span className="badge bg-danger">Seasonal</span>
                </Link>
              </div>

              <div className="col-md-4">
                <Link to={'/dai'} className="btn border p-3 rounded border-warning d-flex justify-content-between align-items-center">
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none ">Dairy</Link><br />
                    <small className="text-muted">60 items</small>
                  </div>
                  <span className="badge bg-warning text-dark">Chilled</span>
                </Link>
              </div>

              <div className="col-md-4">
                <Link to={'/ris'} className="btn border border-warning p-3 rounded d-flex justify-content-between align-items-center">
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none text-primary">rise and grains</Link><br />
                    <small className="text-muted">120 items</small>
                  </div>
                  <span className="badge bg-primary">Packed</span>
                </Link>
              </div>

              <div className="col-md-4">
                <Link to={'/bak'} className="btn border border-warning p-3 rounded d-flex justify-content-between align-items-center">
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none text-primary">Bakery</Link><br />
                    <small className="text-muted">70 items</small>
                  </div>
                  <span className="badge bg-info text-dark">Popular</span>
                </Link>
              </div>

              <div className="col-md-4">
                <Link to={'/oil'} className="btn border border-warning p-3 rounded d-flex justify-content-between align-items-center">
                  <div>
                    <Link href="#" className="fw-bold text-decoration-none text-primary">Oils & Ghee</Link><br />
                    <small className="text-muted">40 items</small>
                  </div>
                  <span className="badge bg-secondary">Essential</span>
                </Link>
              </div>
            </div>
          </div>


          {/* Dashboard Cards */}
          <div className="row g-4 mt-5">
            <h1>All Products</h1>
            <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://www.kartiksmithai.com/cdn/shop/products/Untitleddesign-2022-03-15T180913.382.png?v=1647355846"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">Peda</Card.Title>
                  <Card.Text className="text-dark">
                    rate:10
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>


            <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSILU5YcIi3EUgou6Lp7N62lcr-yMP0jcWoQ&s"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">lays</Card.Title>
                  <Card.Text className="text-dark">
                    rate:30
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>

          
               <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvJlWgt2pYOKkyJyC87ybiAV56fmylG05JZA&s"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">riec</Card.Title>
                  <Card.Text className="text-dark">
                    rate:100
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>


                 <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://freshmilloils.com/cdn/shop/files/Untitleddesign.zip-10.jpg?v=1735901429"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">oil</Card.Title>
                  <Card.Text className="text-dark">
                    rate:250
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>


                 <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwVe8A8EEaaVD0fTwIWblu9u9jLQYpjMYgQmCt5AQnMCtyHuod8N5rs6wjOhsnl3Pzgnw&usqp=CAU"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">bucket</Card.Title>
                  <Card.Text className="text-dark">
                    rate:100
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>
             <div className="col-md-2">
              <Card className="h-100 d-flex flex-column">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCQVgc8Z4MuUUMZRdNf0qGvDgWu016u02ARw&s"
                  height="250px"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-warning">Apple</Card.Title>
                  <Card.Text className="text-dark">
                    rate:65
                  </Card.Text>
                  <div>
                    <Link to={"/wish"} className="btn border p-2 border-warning my-3 text-light">
                      <i className="fa-solid fa-heart text-danger"></i>
                    </Link>
                    <Link to="/cart" className="btn border p-2 border-warning ms-3 text-light">
                      <i className="fa-solid fa-cart-shopping text-success"></i>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </div>


                
              

             

          </div>

      

        </div>
      </div>
    </>
  )
}

export default Dashboard