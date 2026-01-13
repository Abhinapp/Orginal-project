import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function RiseGrains() {
  return (
    <>
      <h2 className='mt-4 ms-3'>Fruits</h2>
      <div className="container my-5">
        <div className="row g-4">


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Pnwx7ZifO--GWe6Yorrl8zQWRaGpTK5afA&s" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Raw rise</Card.Title>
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
              <Card.Img variant="top" src="https://m.media-amazon.com/images/I/61j29HzAsJL.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Basmati Rise  </Card.Title>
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
              <Card.Img variant="top" src="https://image1.jdomni.in/product/29012021/9C/20/E6/F1D2C86834E2DDCC931B789652_1611923092923.jpg?fit=around|500:500" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Noor jahan rise  </Card.Title>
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
              <Card.Img variant="top" src="https://images.theconversation.com/files/389530/original/file-20210315-21-ajek7r.jpg?ixlib=rb-4.1.0&rect=37%2C0%2C4955%2C3330&q=45&auto=format&w=926&fit=clip" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Weet  </Card.Title>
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
              <Card.Img variant="top" src="https://t4.ftcdn.net/jpg/01/54/30/37/360_F_154303767_mmu8Pe9WssH3ewu4P7MPrfmB8SFQcybF.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Wild rise  </Card.Title>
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
              <Card.Img variant="top" src="https://test.gourmetgarden.in/cdn/shop/products/red_rice_cd6407f4-fe6a-4a31-bc64-c38d36355a4a.png?v=1708079606" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Red rise  </Card.Title>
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
              <Card.Img variant="top" src="https://upload.wikimedia.org/wikipedia/commons/7/78/Ab_food_06.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Corn  </Card.Title>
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
              <Card.Img variant="top" src="https://cdn.sanity.io/images/ruord509/production/e08ad90d86aaef415e7a7ad312614314b5094a2f-4752x3168.jpg?w=3840&q=75&fit=clip&auto=format" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Millet  </Card.Title>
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

export default RiseGrains