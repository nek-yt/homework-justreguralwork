import React from 'react'

export default function Card({img, price}) {
  return (
    <div>
        <div className="">
            <img 
              src={img} 
              alt='img'
              className="w-full h-64 object-cover rounded-lg mb-4" 
            />
            <h3 className="text-lg font-medium text-gray-700">{product.name}</h3>
            <p className="text-gray-500">{price}</p>
          </div>
    </div>
  )
}
