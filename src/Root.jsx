import React from 'react';
import Navbar from './Components/Navbar';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
           <main className='max-w-screen-xl mx-auto py-12'>
             <Outlet></Outlet>
           </main>
            
        </div>
    );
};

export default Root;