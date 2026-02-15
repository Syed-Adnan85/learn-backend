import React from 'react';
import { Routes, Route  } from 'react-router-dom';
import Login from './pages/login';
import Signup from './pages/signup';
import CreatePost from './pages/createPost';
import Posts from './pages/posts';
import Users from './pages/users';
import Navbar from './pages/navbar';
import AddProduct from './pages/addProduct';
import Products from './pages/products';
import Upload from './pages/fileupload';

const App = () => {

  return (
  <>
    <Navbar />
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/create-post' element={<CreatePost/>}/>
           <Route path='/edit-post/:id' element={<CreatePost/>}/>
      <Route path='/posts' element={<Posts/>}/>
      <Route path='/users' element={<Users/>}/>
      <Route path='/add-product' element={<AddProduct/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/uplaod' element={<Upload/>}/>
    </Routes>
  </>
  );
};

export default App;