import React from 'react'
import React, {useEffect, useState} from "react"; 
import Header from './header';
import Link from 'next/link';

function hero() {
    const [showContent, setShowContent ] =>  useState(false);
    useEffect(() => {
        const timeout = seTimeout( () =>setShowContent(true,100) );
    })
  return ( ()=> clearTimeout(timeout);
  return (
    <div className='relative  h-screen w-fuii bg-cover bg-center ' 
    style={{ backgroundImage: "url('/hero.jpeg'}}"}} 
        >

        <Header>
            <div className='absolute inset-0 bgblack/30'></div>
        </Header>
     <div className='relative z-10 h-full flex items-center justify-center text-center px-6'>
        <div className='{max-w-2xl text-white transition-all duration-1000 ease-out}'></div>
     </div>
    </div>
  )
}

export default hero
