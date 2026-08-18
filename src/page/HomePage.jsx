import React from 'react'
import { useProduct } from '../context/Productcontext'
import Productcard from '../component/product/Productcard';
import Herosection from '../component/home/Herosection';
import { ProductData } from '../data/ProductData';
import Feature from '../component/home/Feature';

function HomePage() {
  const flashsale = ProductData.filter((item)=>item.flashsale === true).slice(0,4);
  const bestseller = ProductData.filter((item)=>item.bestseller === true).slice(0, 4)
  return (
    <div className='m-0 p-0 bg-gray-100'>
      <Herosection/>
    <h1 className='text-center text-4xl mt-4 text-orange-600 font-extrabold'>Feature of Our Techshop</h1>
      <div className='m-auto w-7xl'>
    
      <Feature/>
      <h1 className='text-4xl font-extrabold  mb-4'>Flashsale Product</h1>
      <div className='grid md:grid-cols-3 lg:grid-cols-4 gap-2'>
        
        {flashsale.map((item)=>(
            <Productcard key={item.id} product={item}/>
        ))};
      </div>
      <h1 className='text-4xl font-extrabold  mb-4'>Bestsaller Product</h1>
      <div className='grid md:grid-cols-3 lg:grid-cols-4 gap-2'>
        
        {bestseller.map((item)=>(
            <Productcard key={item.id} product={item}/>
        ))};
      </div>
      <div>

      </div>
    </div>
    </div>
  )
}

export default HomePage
