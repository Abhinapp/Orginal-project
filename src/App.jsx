import { useState } from 'react'
import './bootstrap.min.css'

import { Route,Routes } from 'react-router-dom'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Login from './Customerpage/Login'
import Register from './Customerpage/Register'
import Home from './Customerpage/Home'
import Dashboard from './Customerpage/Dashboard'
import Vegetables from './Products/Vegetables'
import SpicesMasala from './Products/SpicesMasala'
import Fruits from './Products/Fruits'
import RiseGrains from './Products/RiseGrains'
import Oilghee from './Products/Oilghee'
import Dairyeggs from './Products/Dairyeggs'
import Bakerysnacks from './Products/Bakerysnacks'
import Cleaning from './Products/Cleaning'
import Cart from './Customerpage/Cart'
import Orders from './Customerpage/Orders'
import Admindash from './Adminpage/Admindash'
import Addstaff from './Deliverystaff/Addstaff'
import Stafftbl from './Deliverystaff/stafftbl'
import Payment from './Customerpage/Payment'
import Wishlist from './Customerpage/Wishlist'
import AdmOrder from './Adminpage/AdmOrder'
import Inventory from './Adminpage/Inventory '
import Profile from './Customerpage/Profile'
import Deliverypage from './Staffpage/Deliverypage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={< Home/>}/>
      <Route path='/reg' element={< Register/>}/>
      <Route path='/log' element={< Login/>}/>
      <Route path='/dash' element={< Dashboard/>}/>
      
      <Route path='/veg' element={< Vegetables/>}/>
      <Route path='/spc' element={< SpicesMasala/>}/>
      <Route path='/fru' element={< Fruits/>}/>
      <Route path='/ris' element={< RiseGrains/>}/>
      <Route path='/oil' element={< Oilghee/>}/>
      <Route path='/dai' element={< Dairyeggs/>}/>
      <Route path='/bak' element={< Bakerysnacks/>}/>
      <Route path='/cle' element={< Cleaning/>}/>
      <Route path='/cart' element={< Cart/>}/>
      <Route path='/order' element={< Orders/>}/>
      <Route path='/admin' element={< Admindash/>}/>
      <Route path='/add' element={< Addstaff/>}/>
      <Route path='/staff' element={< Stafftbl/>}/>
      <Route path='/pay' element={< Payment/>}/>
      <Route path='/wish' element={< Wishlist/>}/>
      <Route path='/Adord' element={< AdmOrder/>}/>
      <Route path='/inv' element={< Inventory/>}/>
      <Route path='/pro' element={< Profile/>}/>
      <Route path='/stdeli' element={< Deliverypage/>}/>




      
    </Routes>
    <Footer/>
     
    </>
  )
}

export default App
