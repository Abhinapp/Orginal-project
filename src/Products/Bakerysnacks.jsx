import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'


function Bakerysnacks() {
  return (
    <> 
 <h2 className="mt-4 ms-3">Oil and Ghee</h2>
<div className="container my-5">
  <div className="row g-4">

    {/* Card 1 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://www.cookwithkushi.com/wp-content/uploads/2019/09/IMG_2038_.jpg"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Chips</Card.Title>
          <Card.Text className="text-dark">
            Vegetables are edible plant parts, including roots, stems, leaves, 
            flowers, and seeds. They are a crucial part of a healthy diet, 
            providing vitamins, minerals, and fiber.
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

    {/* Card 2 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://www.jiomart.com/images/product/original/490000331/lay-s-india-s-magic-masala-potato-chips-40-g-product-images-o490000331-p490000331-0-202410251815.jpg?im=Resize=(420,420)"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Lays</Card.Title>
          <Card.Text className="text-dark">
            Spices and masalas are essential in Indian cuisine. Spices are 
            derived from seeds, roots, and bark, while masalas are blends of 
            these spices.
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

    {/* Card 3 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://tiimg.tistatic.com/fp/1/007/510/red-colour-traditional-yummy-delicious-taste-fresh-laddu-1-kg-with-1-days-shelf-life-793.jpg"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Laddu</Card.Title>
          <Card.Text className="text-dark">
            Fruits are rich in vitamins, antioxidants, and fiber. They are often 
            sweet or sour and consumed raw in most cases.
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

    {/* Card 4 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://www.fnp.com/images/pr/usa/l/v20221123120317/assorted-cup-cakes-12_2.jpg"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Cup Cake</Card.Title>
          <Card.Text className="text-dark">
            Grains are the seeds of grasses cultivated for food, including rice, 
            wheat, oats, and more. They are staples in many diets.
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

    {/* Card 5 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://www.foodandwine.com/thmb/DI29Houjc_ccAtFKly0BbVsusHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Burger</Card.Title>
          <Card.Text className="text-dark">
            Ghee is clarified butter, while oils are fats from seeds or plants. 
            Both are used in Indian cooking for flavor and richness.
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

    {/* Card 6 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://rukminim2.flixcart.com/image/704/844/xif0q/cookie-biscuit/i/v/j/-original-imahahtprf4vpnee.jpeg?q=90&crop=false"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Biscuit</Card.Title>
          <Card.Text className="text-dark">
            Dairy products like milk, cheese, and eggs are protein-rich essentials 
            in daily meals, offering calcium and other vital nutrients.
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

    {/* Card 7 */}
    <div className="col-md-3">
      <Card className="h-100 d-flex flex-column">
        <Card.Img 
          variant="top"
          src="https://content.jdmagicbox.com/v2/comp/bangalore/t7/080pxx80.xx80.170928163834.p8t7/catalogue/budaram-jalebi-sweet-electronic-city-bangalore-sweet-shops-sjtv9ydvtp.jpg"
          height="250px"
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-warning">Jalebi</Card.Title>
          <Card.Text className="text-dark">
            Bakery and snack items include bread, cakes, chips, and packaged 
            treats that are ready to eat or quick to prepare.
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

    {/* Card 8 */}
    <div className="col-md-3">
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

  </div>
</div>
    </>
  )
}

export default Bakerysnacks