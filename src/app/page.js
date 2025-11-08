// 'use client';

// import React, { useState } from 'react';

// export default function Page() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className='bg-blue-300 min-h-screen flex justify-center items-center flex-col'>
//       <h2 className='text-5xl font-bold'>COUNTER PROGRAM</h2>
//       <h2 className='text-5xl font-bold mt-5'>{count}</h2>

//       <div className='flex gap-5 mt-5'>
//         <button
//           onClick={() => setCount(count + 1)}
//           className='text-2xl font-bold bg-green-500 px-5 py-3 rounded-md'
//         >
//           ADD
//         </button>

//         <button
//           onClick={() => setCount(count - 1)}
//           className='text-2xl font-bold bg-red-500 px-5 py-3 rounded-md'
//         >
//           SUBTRACT
//         </button>
//       </div>
//     </div>
//   );
// }
// code 2
'use client';
import React from 'react'
import Image from "next/image";
import { useRouter } from 'next/navigation'
import SectionPart from '@/components/section1';




function Page() {
  const router = useRouter();
  return (
    <div className='bg-gray-300 min-h-screen flex justify-center items-center flex-col gap-5'>
    <SectionPart 
    image={'/p1.jpg'}
    title={'Programming For Everyone'}
    date={'March/12/2003'}
    address={'London Bridge'}
    />
    <SectionPart
    image={'/p2.jpeg'}
    title={'Networking'}
    date={'April/23/2006'}
    address={'United Kindom'}
    />
    {/* <div className='bg-white w-[70%] h-[150px] rounded-md  '>  */}
      <SectionPart 
      image={'/p3.jpeg'}
      title={'For Networking'}
      date={'July/12/2000'}
      address={'Kindom'}
      />
      {/*<Image src={'/p1.jpg'} alt='pic'
      className=''
      width={200}
      height={100}
      /> */}
    {/* <div className='flex flex-col w-[70%]'>
      <h1 className='font-bold mt-4 ml-2 '>Programming For Everyone</h1>
      <p className='font-bold mt-2 ml-2'>30 May 2023</p>
      <p className='mt-2 ml-2'>Some Street December  of Day</p>
      <button
      onClick={() => router.push('/events')}
      className='bg-green-400 ml-auto px-3 py-1 rounded-md hover:bg-green-500 transition'
      >
      Explore Events
      </button>
    </div> */}
    {/* </div> */}
    {/* <div className='bg-white w-[70%] h-[150px] rounded-md flex'> */}
      {/*<Image src={'/p2.jpeg'} alt='pic'
      className=''
      width={200}
      height={100}
      />
      <div className='flex flex-col w-[70%]'>
      <h1 className='font-bold mt-4 ml-2 '>Networking Events</h1>
      <p className='font-bold mt-2 ml-2'>30 May 2023</p>
      <p className='mt-2 ml-2'>Some Street December  of Day</p>
      <button
      onClick={() => router.push('/events')}
      className='bg-green-400 ml-auto px-3 py-1 rounded-md hover:bg-green-500 transition'
      >
      Explore Events
      </button>
    </div> */}
    {/* </div> */}
    {/* <div className='bg-white w-[70%] h-[150px] rounded-md flex'> */}
      {/*<Image src={'/p3.jpeg'} alt='pic'
      className=''
      width={200}
      height={100}
      />
      <div className='flex flex-col w-[70%]'>
      <h1 className='font-bold mt-4 ml-2 '>Artifical Intellegence</h1>
      <p className='font-bold mt-2 ml-2'>30 May 2023</p>
      <p className='mt-2 ml-2'>Some Street December  of Day</p>
      <button
      onClick={() => router.push('/events')}
      className='bg-green-400 ml-auto px-3 py-1 rounded-md hover:bg-green-500 transition'
      >
      Explore Events
      </button>
    </div>*/}
    {/* </div>  */}
    </div>
  )
}

export default Page