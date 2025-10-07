import React, { useEffect, useState } from 'react';
import { getData } from '../Utility';
import { useLoaderData } from 'react-router';
import FurnitureCard from './FurnitureCard';

const WishList = () => {
    const data=useLoaderData()
    const[wishList, setWishList]=useState([])
    const[sort, setSort]=useState('')
    const removeCard=(id)=>{
        const filteredbtn=wishList.filter(c=>c.id!==id)
        setWishList(filteredbtn)

    }

    useEffect(()=>{
        const storedData=getData()
        const convertInNum=storedData.map(id=>parseInt(id))
        const myWishList=data.filter(cards=>convertInNum.includes(cards.id))
        setWishList(myWishList)
    },[data])
    const handleSort=(type)=>{
        
        setSort(type)
        if(type==="Price-asc"){
const sorting=[...wishList].sort((a,b)=>a.price-b.price)
        setWishList(sorting)
        }
         if(type==="Price-des"){
            const sorting=[...wishList].sort((a,b)=>b.price-a.price)
        setWishList(sorting)
        }
    }
    console.log(sort)
    return (
        <div>
            <h3 className='text-3xl font-semibold'>WishList: products <span  className=' text-gray-500'>({wishList.length})</span> are found</h3>
             <details className="dropdown">
  <summary className="btn m-1">Sort by : {sort? sort : ""}</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("Price-asc")}>Price-asc</a></li>
    <li><a onClick={()=>handleSort("Price-des")}>Price-des</a></li>
  </ul>
</details>
            {
                wishList.map(card=><div className=" bg-base-100  shadow-sm">
 <div className='flex justify-between'>
     <figure>
    <img
     className='w-20' src={card.image}
      alt="Shoes" />
  </figure>
    <h2 className="card-title">{card.name}</h2>
    <div className='flex justify-between gap-20'>
        <p className='btn btn-xs btn-dash btn-success'>{card.category}</p>
        <p className='btn btn-xs'>${card.price}</p>
    </div>
  <div className="">
  
    <div className="card-actions justify-end">
     <button onClick={()=>removeCard(card.id)} className='btn'>Remove</button>
    </div>
  </div>
 </div>
</div>)
            }
        </div>
    );
};

export default WishList;