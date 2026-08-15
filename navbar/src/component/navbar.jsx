import {Link} from "react-router-dom"
export default function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo">my-logo</div>
            <div className="nav-links">
                <Link to="/">Home</Link>
                 <Link to="/about">About</Link>
                  <Link to="/contact">Contact</Link>
            </div>
        </nav>
    )
}