import React from 'react'
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';

function Vegetables() {
  return (
    <>
      <h2 className='mt-4 ms-3'>Vegetables</h2>
      <div className="container my-5">
        <div className="row g-4">


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://images.ctfassets.net/0dkgxhks0leg/RKiZ605RAV8kjDQnxFCWP/b03b8729817c90b29b88d536bfd37ac5/9-Unusual-Uses-For-Potatoes.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Potato</Card.Title>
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
              <Card.Img variant="top" src="https://cdn.ecommercedns.uk/files/7/237157/3/39928843/fresh-okra-lady-finger.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Ladiesfinger</Card.Title>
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
              <Card.Img variant="top" src="https://www.growingproduce.com/wp-content/uploads/2024/07/w_Firebird-Tomato-Sakata_gallery-864x576.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Tomato</Card.Title>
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
              <Card.Img variant="top" src="https://5.imimg.com/data5/IY/BA/MY-19432744/green-chilly-250g-500x500.png" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Chilly</Card.Title>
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
              <Card.Img variant="top" src="https://image.tuasaude.com/media/article/ru/ny/beneficios-da-cebola_39481.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Onion</Card.Title>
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
              <Card.Img variant="top" src="https://www.jiomart.com/images/product/original/590003662/green-capsicum-500-g-product-images-o590003662-p590003662-0-202408132028.jpg?im=Resize=(1000,1000)" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">capsicum</Card.Title>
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
              <Card.Img variant="top" src="https://www.jiomart.com/images/product/original/590002370/cabbage-1-pc-approx-600-g-1000-g-product-images-o590002370-p590002370-0-202409171904.jpg?im=Resize=(420,420)" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Cabbage</Card.Title>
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
              <Card.Img variant="top" src="https://www.jiomart.com/images/product/original/590003546/carrot-orange-500-g-product-images-o590003546-p590003546-0-202408070949.jpg?im=Resize=(1000,1000)" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Carrot</Card.Title>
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

export default Vegetables