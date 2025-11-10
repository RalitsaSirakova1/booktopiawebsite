import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-logo">Booktopia</div>

            <div className="navbar-center">
                <Link to="/">Home</Link>

                <div
                    className="dropdown"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                >
                    <button className="dropdown-title">Shop ▼</button>

                    {dropdownOpen && (
                        <div className="dropdown-menu">
                            <Link to="/shop">All Products</Link>
                            <Link to="/shop#books">Books</Link>
                            <Link to="/shop#accessories">Accessories</Link>
                        </div>
                    )}
                </div>

                <Link to="/cart">Cart</Link>
            </div>

            <div className="navbar-search">
                <input type="text" placeholder="Search..." />
                <button className="search-btn">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        width="18"
                        height="18"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                        />
                    </svg>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
