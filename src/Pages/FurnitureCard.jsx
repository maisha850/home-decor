import React from 'react';
import { Link } from 'react-router';

const FurnitureCard = ({card}) => {
    const{name,image,category, price,description, id}=card
    return (

       <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p>{description} </p>
    <div className='flex justify-between gap-20'>
        <p className='btn btn-xs btn-dash btn-success'>{category}</p>
        <p className='btn btn-xs'>${price}</p>
    </div>
    <div className="card-actions justify-end">
      <Link className='btn btn-accent' to={`/details/${id}`}>View details</Link>
    </div>
  </div>
</div>

    );
};

export default FurnitureCard;