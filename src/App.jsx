import React from 'react'
import { useState,useEffect } from 'react'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import Home from "./assets/components/home"
import DrawerAppBar from "./assets/components/navbar"
import Products from "./assets/components/products"
import About from "./assets/components/about"
import Contact from "./assets/components/contact"
import Login from "./assets/components/login"

function App() {
   let [data,setData]=useState(null)
  
    useEffect(()=>{
       fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setData(data));
      
    },[])
   const router=createBrowserRouter([
        {
        path:"/",
        element:<><DrawerAppBar/><Home/></>
      },
       {
        path:"/products",
        element:<><DrawerAppBar/><Products product={data} /></>
      },
      {
        path:"/about",
        element:<><DrawerAppBar/><About/></>
      },
      {
        path:"/contact",
        element:<><DrawerAppBar/><Contact/></>
      },
      {
        path:"/login",
        element:<><DrawerAppBar/><Login/></>
      }
    ])
    
  return (
    <RouterProvider router={router}/>
  )
}

export default App
