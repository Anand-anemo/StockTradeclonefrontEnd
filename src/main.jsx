import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  { RouterProvider,createBrowserRouter } from 'react-router-dom';
import HomePage from './landing_page/home/HomePage.jsx';
import SignUp from './landing_page/signup/SignUp.jsx';
import AboutPage from './landing_page/about/AboutPage.jsx';
import PricingPage from './landing_page/pricing/PricingPage.jsx';
import ProductPage from './landing_page/products/ProductPage.jsx';
import SupportPage from './landing_page/support/SupportPage.jsx';
import NotFound from './landing_page/NotFound.jsx';

const router=createBrowserRouter([
  {path:"/" , element:<App/>, children:[

    {path:'/', element:<HomePage/>},
    {path:"/signup" , element:<SignUp/>},
    {path:"/about", element:<AboutPage/>},
    {path:"/pricing", element:<PricingPage/>},
    {path:"/products", element:<ProductPage/>},
    {path:"/support", element:<SupportPage/>},
    {path:'*',element:<NotFound/>}

  ]},
  

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/> 
    
  </StrictMode>,
)
