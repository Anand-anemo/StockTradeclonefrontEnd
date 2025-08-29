import { Link } from "react-router-dom";

function NavBar() {
  return (
    <>
      <nav  className="navbar navbar-expand-lg border-bottom bg-body-tertiary p-3 ">
        <div  className="container-fluid">
          <Link  className="navbar-brand" to="/">
            <img src="media/images/logo.svg" alt="logo"  style={{width:"25% "}} />
          </Link>
          <button
             className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span  className="navbar-toggler-icon"></span>
          </button>
          <div  className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
            
            <form  className="d-flex " role="search">

                <ul  className="navbar-nav me-auto mb-2 mb-lg-0 gap-5 ">
              <li  className="nav-item">
                <Link  className="nav-link " aria-current="page" to="/signup">
                  SignUp
                </Link>
              </li>
              <li  className="nav-item">
                <Link  className="nav-link" to="/about">
                  About
                </Link>
              </li>
               <li  className="nav-item">
                <Link  className="nav-link" to="/pricing">
                  Pricing
                </Link>
              </li>

               <li  className="nav-item">
                <Link  className="nav-link" to="/products">
                  Products
                </Link>
              </li>

               <li  className="nav-item">
                <Link  className="nav-link" to="/support">
                  Support
                </Link>
              </li>
              
            </ul>
             
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
