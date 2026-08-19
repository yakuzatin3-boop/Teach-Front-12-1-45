import React from 'react'
import { ProductData } from '../data/ProductData'
import Productcard from '../component/product/Productcard'
import Herosection from '../component/home/Herosection'
import Feature from '../component/home/Feature'

function HomePage() {
  const flashsale = ProductData
    .filter((item) => item.flashsale === true)
    .slice(0, 4)

  const bestseller = ProductData
    .filter((item) => item.bestseller === true)
    .slice(0, 4)
                        // Project Zin
  return (
    <div className="m-0 p-0 bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <Herosection />

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Feature Title */}
        <div className='bg-amber-700 text-white'><h1 className='text-6xl'>Hello from user clone</h1></div>
        {/* Flash Sale */}
        <section className="mt-8 sm:mt-10">

          <div className="flex items-center justify-between mb-4">
            <h1 className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-extrabold
            ">
              Flash Sale
            </h1>

            <button className="
              text-sm
              sm:text-base
              text-orange-600
              font-semibold
              hover:text-orange-700
            ">
              View All
            </button>
          </div>

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4
          ">
            {flashsale.map((item) => (
              <Productcard
                key={item.id}
                product={item}
              />
            ))}
          </div>

        </section>

        {/* Bestseller */}
        <section className="mt-10 sm:mt-14 pb-10">

          <div className="flex items-center justify-between mb-4">
            <h1 className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-extrabold
            ">
              Bestseller Products
            </h1>

            <button className="
              text-sm
              sm:text-base
              text-orange-600
              font-semibold
              hover:text-orange-700
            ">
              View All
            </button>
          </div>

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4
          ">
            {bestseller.map((item) => (
              <Productcard
                key={item.id}
                product={item}
              />
            ))}
          </div>

        </section>
<h1 className="
          text-center
          text-2xl
          sm:text-3xl
          md:text-4xl
          mt-6
          mb-6
          text-orange-600
          font-extrabold
        ">
          Feature of Our Techshop
        </h1>
        
        {/* Features */}
        <Feature />
      </div>
    </div>
  )
}

export default HomePage