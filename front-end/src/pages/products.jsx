import axios from 'axios';
import React, { useEffect, useState} from 'react'


const Products = () => {

  const [products, setProducts] = useState([]);

useEffect(() => {
 axios.get("http://localhost:5000/product/get")
    .then(res => {
      setProducts(res.data.product);
    })
    .catch(err => {
      console.error(err);
    });
}, []);
  return (
    <div className='flex flex-wrap gap-4 mt-4'>
      {products.map(product => (
        <div key={product._id} className=' border p-3 m-3 rounded shadow-md w-40'>
          <h2 className='text-lg font-bold'>{product.name}</h2>
          <p className='text-sm'>{product.description}</p>
          <p className='text-sm text-green-600'>{product.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Products