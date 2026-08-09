import React, { useContext } from 'react';
import { BookContext } from '../context/Context';
import { FaUsers } from 'react-icons/fa';
import { LuNotepadText } from 'react-icons/lu';

const ListedWishList = () => {
          const {readBook,wishList} =useContext(BookContext)
            console.log(wishList,readBook)

            if(wishList.length === 0){
                return <div className=" flex justify-center items-center py-20 bg-base-300 rounded-2xl"><h2 className=' text-3xl font-bold text-center'>No book in your wish list</h2></div>
            }
    return (
       <div>
                 {
                  wishList.map((book,ind)=> <div key={ind}>
                      <div className="card flex-col sm:flex-row bg-base-100 shadow-xl gap-5 mb-5 border border-gray-400 rounded-md">
                      <div className="left p-5 bg-base-300 flex items-center justify-center m-5 rounded-md">
                          <img src={book.image} alt=""  className=' w-25'/>
                      </div>
                      <div className="right m-5 space-y-3">
                        <div className="space-y-3">
                            <h3 className=" text-2xl font-bold">{book.bookName}</h3>
                          <p className="text-gray-600">{book.author}</p>
                        </div>
                  <div className="space-y-3">
                      <div className=" flex gap-5 items-center"> <span className="text-xl font-bold">tag</span>
                  {book.tags.map((tag, ind) => <div key={ind} className="badge badge-soft badge-success">#{tag}</div>)}
                      <span className=' text-gray-600'>Year of Publishing: {book.yearOfPublishing}</span>
                      </div>
                      <div className=" flex gap-5 ">
                          <p className=" text-gray-600 flex gap-5 items-center"><FaUsers /> Publisher: {book.publisher}</p>
                          <p className=" text-gray-600 flex gap-5 items-center"><LuNotepadText /> Pages: {book.totalPages}</p>
                      </div>
                     <div className=" flex gap-5 items-center">
                      <div className="badge badge-soft badge-info">Category: {book.category}</div>
                      <div className="badge badge-soft badge-warning">Rating: {book.rating}</div>
                      <div className=" btn btn-success text-white">View Details</div>
                     </div>
      
                  </div>
                      </div>
                      </div>
                  </div>)
                 }
              </div>
    );
};

export default ListedWishList;