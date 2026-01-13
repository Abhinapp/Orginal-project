import React from 'react'
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';

function SpicesMasala() {
  return (
    <>
      <h2 className='mt-4 ms-3'>Spices&Masala</h2>
      <div className="container my-5">
        <div className="row g-4">


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://goodness-farm.com/wp-content/uploads/2021/04/image-Red_Chilli_Karam_Podi-1590824175448.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Chilly Powder</Card.Title>
                <Card.Text className="text-dark">
                  Vegetables are edible plant parts, including roots, stems, leaves, flowers, and seeds. They are a crucial part of a healthy diet, providing vitamins, minerals, and fiber.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://m.media-amazon.com/images/I/51MV9JUTOIL._UF1000,1000_QL80_.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Turmeric Powder</Card.Title>
                <Card.Text className="text-dark">
                  Spices and masalas are essential in Indian cuisine. Spices are derived from seeds, roots, and bark, while masalas are blends of these spices.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://www.ippobuy.com/cdn/shop/files/aachi-chicken-powder-10rs.jpg?v=1685026775" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Chiken Masala</Card.Title>
                <Card.Text className="text-dark">
                  Fruits are rich in vitamins, antioxidants, and fiber. They are often sweet or sour and consumed raw in most cases.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://m.media-amazon.com/images/I/81bpAlCsq2L.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Sambar Masala</Card.Title>
                <Card.Text className="text-dark">
                  Grains are the seeds of grasses cultivated for food, including rice, wheat, oats, and more. They are staples in many diets.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://m.media-amazon.com/images/I/61lUEwHVqmL.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Fish Masala</Card.Title>
                <Card.Text className="text-dark">
                  Ghee is clarified butter, while oils are fats from seeds or plants. Both are used in Indian cooking for flavor and richness.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://5.imimg.com/data5/SELLER/Default/2024/7/433498374/KV/BU/DR/225644287/black-pepper-powder.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Papper Powder</Card.Title>
                <Card.Text className="text-dark">
                  Dairy products like milk, cheese, and eggs are protein-rich essentials in daily meals, offering calcium and other vital nutrients.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://aachifoods.com/cdn/shop/files/garam-masala-100g-masalas-240.webp?v=1747132377" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Garam Masala</Card.Title>
                <Card.Text className="text-dark">
                  Bakery and snack items include bread, cakes, chips, and packaged treats that are ready to eat or quick to prepare.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://static.wixstatic.com/media/c7c732_a0449e2c49e74175b90bfe4b92942ed2~mv2.jpg/v1/fill/w_520,h_351,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c7c732_a0449e2c49e74175b90bfe4b92942ed2~mv2.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Coriander Powder</Card.Title>
                <Card.Text className="text-dark">
                  Household items include cleaners, detergents, brushes, and other tools used to keep homes clean and hygienic.
                </Card.Text>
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
                </div>
              </Card.Body>
            </Card>
          </div>

        </div>
      </div>
    </>
  )
}

export default SpicesMasala