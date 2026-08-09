import React from 'react';
import bookPng from '../../assets/pngwing 1.png'

const Banner = () => {
    return (
       <div className="hero bg-base-200 max-w-[85%] mx-auto my-10 rounded-2xl py-10 px-5">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between items-center">
    <img
      src={bookPng}
      className=''
    />
    <div className=' space-y-7'>
      <h1 className="text-5xl font-bold lg:text-center">Books to freshen up <br /> your bookshelf</h1>
    
     <div className='lg:text-center'> <button className="btn btn-primary ">View The List</button></div>
    </div>
  </div>
</div>
    );
};

export default Banner;