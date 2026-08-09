import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Books from "../pages/books/Books";
import HomePage from "../pages/homepage/HomePage";
import ErrorPage from "../pages/errorPage/ErrorPage";
import BooksDetails from "../pages/homepage/BooksDetails";

export const router =createBrowserRouter([
  {
    path:'/',
    Component:MainLayout,
    children:[
      {index:true , Component: HomePage},
      { path:'/listedBooks',Component:Books},
      {
        path:'/books/:id',
        Component:BooksDetails,
        loader:()=>fetch(`/booksData.json`)
      }

    ],
    errorElement:<ErrorPage></ErrorPage>
  }
])