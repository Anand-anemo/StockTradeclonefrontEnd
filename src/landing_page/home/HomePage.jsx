import Award from "./Award";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Stats from "./Stats";
import Education from "./Education";
import OpenAccount from "../OpenAccount";
import NavBar from "../NavBar";
import Footer from "../Footer";
import 'bootstrap/dist/css/bootstrap.min.css';


function HomePage() {
    return ( 
    <>
      
      <Hero></Hero>
      <Award></Award>
      <Stats></Stats>
      <Pricing></Pricing>
      <Education></Education>
      
    </> 
    );
}

export default HomePage;