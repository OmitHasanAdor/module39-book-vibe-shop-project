import React, { createContext, useState } from 'react';

const BookContext =createContext()


const Context = ({children}) => {
        const [readBook,setReadBook]=useState([])
    const handleReadBtn=(newBook)=>{
        const isExist = readBook.find(book=>book.bookId==newBook.bookId)
        if (isExist) {
            alert(`${newBook.bookName} is already Exist `)
        } else {
            setReadBook([...readBook,newBook])
            alert(`${newBook.bookName} is added to read list `)
        }
        console.log(readBook)
    }

    const [wishList,setWishList]=useState([])
    const handleWishListBtn=(newbook)=>{
        const isExist =wishList.find(book=>book.bookId==newbook.bookId)
        if (isExist) {
             alert(`${newbook.bookName} is already Exist `)
        } else {
            setWishList([...wishList,newbook])
        }
    }

    const bookData ={
        handleReadBtn ,
        readBook ,
        setReadBook,
        handleWishListBtn,
        wishList,
        setWishList
    }
    return <BookContext.Provider value={bookData}>
        {children}
    </BookContext.Provider>
    
};

export default Context;