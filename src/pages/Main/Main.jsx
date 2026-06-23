import React from 'react'
import { Link } from 'react-router'
import Back from './img/Back.png'

import img1 from './img/Rectangle 41.png';
import img2 from './img/Rectangle 41 (1).png';
import img3 from './img/Rectangle 41 (2).png';

export default function Main() {

  const products = [
    { id: 1, name: 'High-Back Bench', price: '$9,99', img: img1 },
    { id: 2, name: 'Utopia Sofa', price: '$39,95', img: img2 },
    { id: 3, name: 'Entertainment Center', price: '$29,98', img: img3 },
  ];

  return (
    <>
    <section 
      className="relative w-full h-screen flex items-center justify-start text-white px-20"
      style={{
        backgroundImage: `url(${Back})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 max-w-2xl">
        <h1 className="text-6xl md:text-7xl font-serif italic mb-6">
          Rest, Relax, Unwind
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Embrace your choices - we do
        </p>
        <Link 
          to="/yagala"
          className="inline-block border border-white px-8 py-3 hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
        >
          SHOW NOW
        </Link>
      </div>
    </section>

    <section className="py-20 px-6 max-w-8xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-12 flex justify-center items-center gap-2">
        <span className="text-[#b97d57]">/</span> Featured
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {products.map((product) => (
          <div key={product.id} className="group">
            <img 
              src={product.img} 
              alt={product.name} 
              className="w-full h-64 object-cover rounded-lg mb-4" 
            />
            <h3 className="text-lg font-medium text-gray-700">{product.name}</h3>
            <p className="text-gray-500">{product.price}</p>
          </div>
        ))}
      </div>

      <Link 
        to="/about"
        className="inline-block bg-[#b97d57] text-white px-6 py-2 rounded hover:bg-[#a66d4a] transition-colors"
      >
        ALL PRODUCTS
      </Link>
    </section>
    
    </>
  )
}