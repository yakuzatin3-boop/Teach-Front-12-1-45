import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Mainlayout from './component/layout/Mainlayout'
import HomePage from './page/HomePage'
import Productdetail from './component/product/Productdetail'
import Shoppage from './page/Shoppage'

function App() {
  return (
    <BrowserRouter>
     <Routes>

       <Route path='/' element={<Mainlayout/>}>

       <Route path='/' element={<HomePage/>}/>

       <Route path='/product/:id' element={<Productdetail/>}/>

       <Route path='/shop' element={<Shoppage/>}/>
       </Route>

     </Routes>
    </BrowserRouter>
  )
}

export default App
