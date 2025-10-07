import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import FurnitureCard from './FurnitureCard';

const AllCard = () => {
    const data=useLoaderData()
    const [search, setSearch]=useState('')
    const term=search.trim().toLocaleLowerCase()
    const featuredSearch= term ? data.filter(item=>item.name.toLocaleLowerCase().includes(term)) : data

    console.log(featuredSearch)
    return (
        <div>
              <div className="flex justify-between items-center">
                
         
                <input value={search} onChange={(e)=>setSearch(e.target.value)} className='input mx-auto' type="search" name="" id="" placeholder='Search Products' />
             
           
              </div>
               <h3 className='text-3xl font-semibold p-5'>All Products</h3>
              <div className='grid grid-cols-3 gap-6'>
                {
                    featuredSearch.map(card=><FurnitureCard card={card}></FurnitureCard>)
                }
              </div>
             
            {/* <div className='grid grid-cols-3 gap-6'>
              {
data.map(card=><FurnitureCard key={card.id} card={card}></FurnitureCard>)
            }
          </div> */}
        </div>
    );
};

export default AllCard;