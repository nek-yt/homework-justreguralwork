import React from 'react';
import { useParams } from 'react-router';
import img from './img/Rectangle 42.png'

const ProductDetails = () => {
  const product = {
    id: '1526374965328-7f61d4dc18c5', 
    name: 'Albany Table',
    company: 'MARCOS',
    price: '$79,99',
    description: 'Cloud bread VHS hell of banjo bicycle rights jianbing umami mumblecore etsy 8-bit pok pok +1 wolf. Vexillologist yr dreamcatcher waistcoat, authentic chillwave trust fund. Viral typewriter fingerstache pinterest pork belly narwhal. Schlitz venmo everyday carry kitsch pitchfork chillwave iPhone taiyaki trust fund hashtag kinfolk microdosing gochujang live-edge',
    colors: ['bg-red-500', 'bg-neutral-800'],
    img: img
  };

  return (
    <>
  <div className="bg-[#F1F5F8] px-20 py-20">
  <p className='text-3xl text-[#235275]'>Home / Albany Table</p>
</div>

    <section className="max-w-8xl mx-auto px-6 py-20 mt-10">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="w-full">
          <img 
            src={product.img} 
            alt={product.name} 
            className="w-full h-auto rounded-lg shadow-lg" 
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold text-gray-800">{product.name}</h1>
          <h2 className="text-xl italic text-gray-400 font-serif">BY {product.company}</h2>
          <p className="text-2xl font-bold text-[#b97d57]">{product.price}</p>
          
          <div className="flex gap-3 my-2">
            {product.colors.map((color, index) => (
              <div key={index} className={`w-8 h-8 rounded-full cursor-pointer ${color} border border-gray-300`} />
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed max-w-lg">
            {product.description}
          </p>

          <button className="bg-[#b97d57] text-white px-8 py-3 w-48 mt-4 hover:bg-[#a66d4a] transition-colors uppercase font-bold tracking-wider">
            Add To Cart
          </button>
        </div>
      </div>
    </section>
    </>
  );
};

export default ProductDetails;