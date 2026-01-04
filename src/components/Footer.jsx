import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-green-500 to-green-300  text-gray-700">
      <div className="max-w-full mx-auto px-6 py-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div>
          <h2 className="text-2xl font-bold mb-3">AgroMart</h2>
          <p className="text-sm text-gray-100">
            Bringing farm-fresh produce directly to your doorstep. We support
            local farmers and sustainable practices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-1 text-gray-100 text-sm">
            <li><a href="/" className="hover:text-red-800">Home</a></li>
            <li><a href="/products" className="hover:text-red-800">Shop</a></li>
            <li><a href="/about" className="hover:text-red-800">About Us</a></li>
            {/* <li><a href="/contact" className="hover:text-red-800">Contact</a></li> */}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <p className="text-sm text-gray-100">Email: support@agromart.com</p>
          <p className="text-sm text-gray-100">Phone: +977 9800000000</p>
          <p className="text-sm text-gray-100">Address: Dharan, Nepal</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-blue-600 text-lg">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-rose-700 text-lg">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-800 text-lg">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-neutral-200 text-lg">
              <FaYoutube />
            </a>
          </div>
          
        </div>
       {/* <div className="text-center">
          &copy; {new Date().getFullYear()} AgroMart. All rights reserved.
       </div> */}
      </div>
    </footer>
  );
};

export default Footer;
