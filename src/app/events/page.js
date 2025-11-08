'use client';
import React from 'react';
import Image from "next/image";
export default function EventsPage() {
  return (
    <div className='relative '>
        <div className='bg-green-500 h-[150px] font-bold text-3xl text-white pt-4 flex justify-center'>Programming For Everyone</div>
        <div className='bg-gray-300 h-[410px] flex items-center justify-center '>
            <p className='ml-[70px]'>Text refers to a written or printed work, the original wording of a text, a passage from a book, or a short message sent on a mobile device. More broadly, it can be any object with a readable structure</p>
        </div>
        <div className='absolute top-0 left-0 h-[210px] w-[700px] bg-blue-900 mt-[90px] ml-[280px] flex flex-row'>
        <div className='h-[210px] w-[40%] flex items-center justify-center'>
        <Image src={'/p2.jpeg'} alt='pic'
        width={200}
        height={200}
        className='rounded-full object-cover w-[180px] h-[180px]'
        />
        </div>
        <div className='h-[210px] w-[60%]'>
            <p className='text-white mt-[40px]'>20-04-2023</p>
            <p className='text-white mt-[20px]'>Somestreet newlookup London</p>
        </div>
        </div>
    </div>
  );
}
