import React from 'react';
import {  useLoaderData, useParams } from 'react-router';
import { addData } from '../Utility';

const Details = () => {
    const {id}=useParams()
    const productData=useLoaderData()
    const card=productData.find(item=>item.id===Number(id))
      const{name,image,category, price,description,material,stock}=card
      const handleWishlist=(id)=>{
        addData(id)
      }
      

    return (
        <div>
               <div className="card bg-base-100 w-220 shadow-sm mx-auto">
  <figure className='h-60 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body space-y-4">
    <h2 className="card-title">{name}</h2>
    <p>{description} </p>
    <div className='flex justify-between gap-100'>
        <p className='btn btn-xs btn-dash btn-success'>{category}</p>
        <p className='text-slate-600 font-semibold '>${price}</p>
    </div>
    <div className='flex justify-between'>
        <p className='font-medium text-slate-500'>Material:{material}</p>
    <p className='btn btn-xs  btn-circle btn-accent w-5'>{stock ? "Available" : "Stock Out"}</p>

    </div>

    <div className="card-actions justify-end">
<button onClick={()=>handleWishlist(id)} className='btn'>Wish List</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Details;