import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const addProduct = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/product/create", {
      name: e.target[0].value,
      category: e.target[1].value,
      description: e.target[2].value,
      price: e.target[3].value,
    })
    .then(res => {
      alert("Product added successfully");
    })
    .catch(err => {
      alert("Error adding product");
    });
  }

  return (
    <div className='bg-white p-3 rounded shadow-md'>
        <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
            <input type="text" placeholder='Product Name' />
            <input type="text" placeholder='Category' />
            <input type="text" placeholder='Description' />
            <input type="number" placeholder='Price' />
            <button type='submit' className='mt-4 w-fit bg-blue-500 text-white p-2 rounded'>Add Product</button>
        </form>
        <button className='mt-4 w-fit bg-blue-500 text-white p-2 rounded'
         onClick={() => navigate("/products")}>View Products</button>
    </div>
  )
}

export default addProduct