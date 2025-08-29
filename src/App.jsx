
import './App.css'
import HomePage from './landing_page/home/HomePage'
import OpenAccount from "./landing_page/OpenAccount";
import NavBar from "./landing_page/NavBar";
import Footer from "./landing_page/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Outlet } from 'react-router-dom';

function App() {


  return (
    <>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <OpenAccount></OpenAccount>
      <Footer></Footer>
    </>
  )
}

export default App
