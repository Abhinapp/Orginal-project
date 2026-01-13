import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
function Oilghee() {
  return (
    <>
      <h2 className='mt-4 ms-3'>Fruits</h2>
      <div className="container my-5">
        <div className="row g-4">


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://m.media-amazon.com/images/I/51dAFGjEDqL._UF894,1000_QL80_.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Sun flower oil</Card.Title>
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
              <Card.Img variant="top" src="https://purenutrition.in/cdn/shop/files/Olive-Pomace-Oil-1L-_FOP_1.jpg?v=1723799877&width=1946" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">oliv oil  </Card.Title>
                <Card.Text className="text-dark">
                  Spices and masalas are essential in Indian cuisine. Spices are derived from seeds, roots, and bark, while masalas are blends of these spices.
                </Card.Text>
                <div>
                  <Link  to={"/wish"} className='btn border p-2 border border-warning my-3 text-light ' >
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
              <Card.Img variant="top" src="https://thedesifood.com/media/Amul%20Cow%20Ghee-Tuppa,%20500%20ml%20Pouch-1.webp" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Amul cow ghee  </Card.Title>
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
              <Card.Img variant="top" src="https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2025/6/4/19f98994-12a5-4beb-86fe-8cdba6869e66_92424_1.png" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Aashirvaad  </Card.Title>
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
              <Card.Img variant="top" src="https://freshmilloils.com/cdn/shop/files/Untitleddesign.zip-13.jpg?v=1735904207&width=1946" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Fresh mill oil  </Card.Title>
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
              <Card.Img variant="top" src="https://nathabit.in/_nat/images/1_ff516b2a9c.jpg?format=auto&width=1920&quality=75" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Gold pressed Castor oil </Card.Title>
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
              <Card.Img variant="top" src="https://5.imimg.com/data5/SELLER/Default/2022/10/QY/BH/ZZ/135755176/6273ff2a4e34d-gold-winner-500x500.jpeg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Gold winner  </Card.Title>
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
              <Card.Img variant="top" src="https://www.jiomart.com/images/product/original/490005648/saffola-gold-multisource-blended-refined-edible-oil-5-l-can-1-l-free-pouch-product-images-o490005648-p490005648-0-202407121730.jpg?im=Resize=(1000,1000)" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Saffola Gold  </Card.Title>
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

export default Oilghee