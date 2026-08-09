import React, { useContext }  from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/Context';


const BooksDetails = () => {
    const {handleReadBtn }=useContext(BookContext)
    const {handleWishListBtn}=useContext(BookContext)
    const { id } = useParams()
    const books = useLoaderData()
    const detailBook = books.find(book => book.bookId == id)
    // console.log(id);
    // console.log(books)
    // console.log(detailBook)

    return (
        <div className=' flex flex-col md:flex-row md:items-center  gap-5 max-w-[85%] mx-auto mt-10'>
            <div className='left flex-1 flex items-center justify-center bg-base-300'>
                <img src={detailBook.image} alt={detailBook.bookName} className='md:p-15 '/>
            </div>
            <div className="right flex-1 space-y-5 h-full">
                <h2 className=' text-3xl font-bold '>{detailBook.bookName}</h2>
                <p className="text-semibol">{detailBook.author}</p>
                <p className='py-3 border-y-2 border-gray-300 text-gray-600 font-semibold' >{detailBook.category}</p>
                <p className='text-gray-600 font-semibold'><span className=' font-bold text-black '>review: </span>{detailBook.review}</p>
                <div className="flex flex-wrap gap-2 "><span className='font-bold'>Tag</span> {detailBook.tags.map((tag, ind) => <div key={ind} className="badge badge-soft badge-success">{tag}</div>)}</div>
                <div>
                    <div className=" font-semibold flex justify-between items-center">
                        <p className=' text-gray-400'>Number of Pages:</p>
                        <p className=''>{detailBook.totalPages}</p>
                    </div>
                    <div className=" font-semibold flex justify-between items-center">
                        <p className=' text-gray-400'>Publisher:</p>
                        <p className=''>{detailBook.publisher}</p>
                    </div>
                    <div className=" font-semibold flex justify-between items-center">
                        <p className=' text-gray-400'>Year of Publishing:</p>
                        <p className=''>{detailBook.yearOfPublishing}</p>
                    </div>
                    <div className=" font-semibold flex justify-between items-center">
                        <p className=' text-gray-400'>Rating:</p>
                        <p className=''>{detailBook.rating}</p>
                    </div>
                    <div className=' flex gap-5 mt-5'>
                <button className="btn btn-outline btn-info" onClick={()=>handleReadBtn(detailBook)}>Read</button>
                <button className="btn btn-outline btn-info" onClick={()=>handleWishListBtn(detailBook)}>Wishlist</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default BooksDetails;