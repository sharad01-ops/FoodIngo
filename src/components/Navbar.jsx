import React from 'react';
import { Link ,useNavigate} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure Bootstrap CSS is imported
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Ensure Bootstrap JS is imported
import Badge from 'react-bootstrap/Badge'

const Navbar = () => {

  const navigate=useNavigate();
const handleLogout=()=>{
  localStorage.removeItem("authToken")   
  navigate("/login")
}
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container-fluid">
        <Link className="navbar-brand fs-1 fst-italic" to="/">FoodIngo</Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNavAltMarkup" 
          aria-controls="navbarNavAltMarkup" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse " id="navbarNavAltMarkup">
         <ul className='navbar-nav me-auto mb-2'>
          <li className="navbar-nav ">
            <Link className="nav-link active fs-5" aria-current="page" to="/">Home</Link>
           </li>
           {(localStorage.getItem("authToken"))?
            <li className="navbar-nav ">
            <Link className="nav-link active fs-5" aria-current="page" to="/">My Orders</Link>
           </li>
           :""
           } 
           </ul>
           {(!localStorage.getItem("authToken"))?
           <div className='d-flex'>
            <Link className="btn bg-white text-success mx-1" to="/loginuser">Login</Link>
            <Link className="btn bg-white text-success mx-1" to="/createuser">Signup</Link>
          </div>
          :
          <div>
          <div className='btn bg-white text-success mx-2'>
            My Cart {" "}
            <Badge pill bg="danger">2</Badge>
          </div>
          
          <div className='btn bg-white text-danger mx-2' onClick={handleLogout}>
            Logout
          </div>
          </div> 
          
          }
        </div>
      </div>
    </nav>
  );
}

export default Navbar;