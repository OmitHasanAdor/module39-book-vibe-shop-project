import React, { use } from 'react';
import Book from './Book';
const AllBooksPromise =fetch('/booksData.json').then(res=>res.json())

const AllBooks = () => {
    const booksData =use(AllBooksPromise)
    console.log(booksData)
    return (
        <div>
            <h3  className=' text-center text-2xl font-bold'>Books</h3>
            <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5  max-w-[85%] mx-auto'>
                {
                    booksData.map((book,ind)=><Book key={ind} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default AllBooks;