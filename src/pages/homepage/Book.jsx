import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const Book = ({book}) => {
    return (
        <Link to={`/books/${book.bookId}`} className=' mt-10'>
            <div className="card bg-base-100 shadow-sm">
  <figure className=' bg-base-200 flex justify-center items-center p-5'>
    <img
      src={book.image}
      alt="books" className=' h-50 '/>
  </figure>
  <div className="card-body">
    <div className=" flex gap-10">
{  book.tags.map((tag , ind)=>   <div key={ind} className="badge badge-soft badge-success">{tag}</div>)}
    </div>
    <h2 className="card-title">{book.bookName}</h2>
    <p className=' border-b-2 border-gray-300 border-dotted pb-5 font-semibold '>By : {book.author}</p>
    <div className="card-actions flex justify-between">
      <div className=" font-semibold">{book.category}</div>
      <div className=" flex items-center gap-2 font-semibold">{book.rating} <CiStar className='text-xl'></CiStar> </div>
    </div>
  </div>
</div>
        </Link>
    );
};

export default Book;