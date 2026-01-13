import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Cleaning() {
  return (
    <>
      <h2 className='mt-4 ms-3'>Cleaning & Household</h2>
      <div className="container my-5">
        <div className="row g-4">


          <div className="col-md-3">
            <Card className="h-100 d-flex flex-column">
              <Card.Img variant="top" src="https://5.imimg.com/data5/SELLER/Default/2023/11/359848416/IN/HI/ZO/1071016/regular-water-bucket.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Bucket</Card.Title>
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
              <Card.Img variant="top" src="https://media-uk.landmarkshops.in/cdn-cgi/image/h=750,w=750,q=85,fit=cover/homecentre/1000012548039-1000012548038_01-2100.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Toilet brush </Card.Title>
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
              <Card.Img variant="top" src="https://images-cdn.ubuy.co.in/660d3f5f79c0fa349234337d-tide-liquid-laundry-detergent-original.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Ditergent </Card.Title>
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
              <Card.Img variant="top" src="https://images-cdn.ubuy.co.in/634cfe5b9902fb631850dd6b-broom-and-dustpan-set-folews-55-inch.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Dustpan </Card.Title>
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
              <Card.Img variant="top" src="https://images-cdn.ubuy.co.in/64ea682ba0079f442c6d4c4d-dove-shea-butter-beauty-cream.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Soap </Card.Title>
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
              <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrMgsl1iTPVb7JlVdk5XvYeUtGachgmeT3i-MjzHZID3QxWBNvOM7CMLysBQgJFMFycZU&usqp=CAU" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Dish Wash  </Card.Title>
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
              <Card.Img variant="top" src="https://thumbs.dreamstime.com/b/knife-fork-spoone-business-cards-d-rendering-white-table-86176456.jpg" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">spoone </Card.Title>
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
              <Card.Img variant="top" src="https://www.jiomart.com/images/product/original/rvxlt52car/la-tableware-u-shaped-multicolour-tea-coffee-cup-150-ml-set-of-4-product-images-orvxlt52car-p590818359-0-202110091948.jpg?im=Resize=(1000,1000)" height="250px" />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-warning">Cup  </Card.Title>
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

export default Cleaning