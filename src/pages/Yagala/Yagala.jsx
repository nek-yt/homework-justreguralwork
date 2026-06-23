import React, { useState, useMemo } from 'react';
import { NavLink } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '@mui/material';


const products = [
  { id: '1526374965328-7f61d4dc18c5', name: 'Alex S.', price: 12.58, company: 'Ikea' },
  { id: '1579546929518-9e396f3cc809', name: 'Vibrant Nebula', price: 12.58, company: 'Marcos' },
  { id: '1504384308090-c894fdcc538d', name: 'Tech Core', price: 12.58, company: 'Caressa' },
  { id: '1518770660439-4636190af475', name: 'Matrix Unit', price: 12.58, company: 'Liddy' },
  { id: '1563089145-599997674d42', name: 'Neon Pulse', price: 12.58, company: 'Ikea' },
  { id: '1550745165-9bc0b252726f', name: 'Hardware Lab', price: 12.58, company: 'Marcos' },
  { id: '1526374965328-7f61d4dc18c5', name: 'Cyber Grid', price: 12.58, company: 'Caressa' },
  { id: '1618005182384-a83a8bd57fbe', name: 'Abstract Flow', price: 12.58, company: 'Liddy' },
  { id: '1535223289827-42f1e9919769', name: 'Future Tech', price: 12.58, company: 'Ikea' },
];

const Products = () => {
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState('All');
  const [price, setPrice] = useState(80);

  const companies = ['All', 'Ikea', 'Marcos', 'Caressa', 'Liddy'];

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCompany = company === 'All' || p.company === company;
      const matchesPrice = p.price <= price;
      return matchesSearch && matchesCompany && matchesPrice;
    });
  }, [search, company, price]);

  return (
    <>
<div className="bg-[#F1F5F8] px-20 py-20">
  <p className='text-3xl text-[#235275]'>Home / Product</p>
</div>

    <div className="flex gap-12 p-12 max-w-8xl mx-auto mt-20">
      <aside className="w-64 flex flex-col gap-6">
        <input 
          type="text"
          placeholder="Search..." 
          className="bg-gray-100 p-2 rounded w-full"
          onChange={(e) => setSearch(e.target.value)}
        />
        <div>
          <h3 className="font-bold mb-3">Company</h3>
          {companies.map(c => (
            <button key={c} onClick={() => setCompany(c)} className={`block w-full text-left capitalize ${company === c ? 'font-bold underline' : 'text-gray-600'}`}>
              {c}
            </button>
          ))}
        </div>
        <div>
          <h3 className="font-bold mb-2">Price</h3>
          <input type="range" min="0" max="80" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full" />
          <p>Value : ${price}</p>
        </div>
      </aside>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
        {filtered.map(p => (
          <div key={p.id} className="group">
            <img 
              src={`https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=600&q=80`}  
              alt={p.name} 
              className="w-full h-48 object-cover rounded-lg mb-4" 
            />
            <h4 className="font-bold">{p.name}</h4>
            <p className="text-gray-500">${p.price}</p>
          </div>
        ))}
      </main>
    </div>
    
    </>
  );
};

export default Products;