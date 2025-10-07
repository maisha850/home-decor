
import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root';
import Home from '../Pages/Home';
import Details from '../Pages/Details';
import AllCard from '../Pages/AllCard';
import WishList from '../Pages/WishList';

const router = createBrowserRouter([
   {
      path:'/',
      Component: Root,
      children:[
         {
            index:true,
            loader:()=>fetch('/homeDec.json'),
            Component: Home
         },
         {
            path: '/allProducts',
             loader:()=>fetch('/homeDec.json'),
             Component:AllCard

         },
         {
            path:'/details/:id',
           loader:()=>fetch('/homeDec.json'),
           Component: Details
         },
          {
            path:'/wishList',
           loader:()=>fetch('/homeDec.json'),
           Component: WishList
         }
      ]

   }
])

export default router;