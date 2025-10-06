import React from 'react';
import { Link, useLoaderData } from 'react-router';
import FurnitureCard from './FurnitureCard';

const Home = () => {
    const data1=useLoaderData()
    const data=data1.slice(0,6)
    
    return (
        <div>
            <div className='flex justify-between'>
                <h3 className='text-3xl font-semibold p-5'>Featured Products</h3>
            <Link className='btn'to='/allProducts' >See all products</Link>
            </div>
          <div className='grid grid-cols-3 gap-6'>
              {
data.map(card=><FurnitureCard key={card.id} card={card}></FurnitureCard>)
            }
          </div>
          
        </div>
    );
};

export default Home;