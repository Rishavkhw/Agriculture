import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-b from-yellow-200 to-green-100 shadow-md py-2 px-5 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="text-3xl font-bold bg-gradient-to-r from-green-900 to-yellow-500 bg-clip-text text-transparent pl-4">AgroMart</div>

      {/* Center: Navigation Links */}
      <div className="space-x-6">
          <Link to='/home' className="text-1xl font-semibold text-gray-700 hover:text-red-600">Home</Link>
            <Link to='/products' className="text-1xl font-semibold text-gray-700 hover:text-red-600">Products</Link>
              <Link to='/login' className="text-1xl font-semibold text-gray-700 hover:text-red-600">Login</Link>
        <Link to='/about' className="text-1xl font-semibold text-gray-700 hover:text-red-600">About Us</Link>
      </div>

      {/* Right: Profile Icon */}
      <div>
        <Link
          to="/about"
          className="flex bg-blue-200 hover:bg-blue-300 rounded-xl p-2 px-3 mr-5"
        >
          <span className="pt-0.5">My Profile</span>
          <FaUserCircle className="ml-2 text-3xl text-gray-600 cursor-pointer" />
        </Link>
      </div>
  
    </nav>
  );
}

export default Navbar;
