import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function SectionPart({image, title, date, address}) {
  return (
    <div className='bg-white w-[700] h-[120] flex'>
      <div className=' bg-white w-[23%]'>
        <Image alt='a' src={image}
        width={190}
        height={180}
        
        />
      </div>
      <div className='bg-white w-[70%]'>
        <div className='bg-white h-[30] pl-5 font-bold'>{title}</div>
        <div className='bg-white h-[30] pl-5'>{date}</div>
        <div className='bg-white h-[30] pl-5'>{address}</div>
        <Link href={'/events'}
        className='font-bold bg-green-400 ml-85 rounded-md p-2'
        >Explore Events</Link>
      </div>
    </div>
  
    
  )
}

export default SectionPart