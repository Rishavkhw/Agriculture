import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Home() {
  return (
    <main>
      <div
        className="h-120 w-full bg-cover bg-center flex flex-col items-center justify-center text-white px-4"
        style={{ backgroundImage: "url('./pic1.jpg')" }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 mt-320 text-center drop-shadow-md">
          Fresh from the Farm
        </h1>
        <p className="text-lg md:text-2xl mb-6 text-center drop-shadow-sm max-w-2xl">
          Discover organic fruits, vegetables, and more grown with care and
          delivered with love.
        </p>
        <Link
          to="/products"
          className="inline-block bg-green-600 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-full transition duration-300"
        >
          Start Shopping
        </Link>
        {/* first cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4 mt-25 w-6xl">
          <div className="w-full  bg-gradient-to-b from-emerald-50 to-emerald-300 p-4 rounded-xl shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-gray-700">
              100% Fresh & Organic
            </h2>
            <p className="text-gray-700">
              Naturally grown produce, free from chemicals — directly from local
              farms to your doorstep.
            </p>
          </div>

          <div className="w-full   bg-gradient-to-b from-emerald-50 to-emerald-300 p-4 rounded-xl shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-gray-700">
              Fast & Reliable Delivery
            </h2>
            <p className="text-gray-700">
              Timely delivery to your home with freshness guaranteed.
            </p>
          </div>

          <div className="w-full bg-gradient-to-b from-emerald-50 to-emerald-300 p-4 rounded-xl shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-gray-700">
              Affordable Prices
            </h2>
            <p className="text-gray-700">
              Get the best quality at the most affordable prices.
            </p>
          </div>

          <div className="w-full  bg-gradient-to-b from-emerald-50 to-emerald-300 p-4 rounded-xl shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-gray-700">
              Support Local Farmers
            </h2>
            <p className="text-gray-700">
              Every purchase supports small-scale local farmers.
            </p>
          </div>
        </div>

        {/* features product cards */}

        <div className="p-4 max-w-7xl mx-auto pt-6 bg-emerald-300 rounded-2xl">
          <h2 className="text-3xl font-bold mb-6 text-center text-green-700">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img
                src="https://t4.ftcdn.net/jpg/05/37/04/61/360_F_537046123_s8JVn2NrClPQDOryhSm8jonYZPfIzPRX.jpg"
                alt="Fresh Tomatoes"
                className="h-50 w-full object-cover mb-8"
              />
              <div className="px-4 pb-4 flex flex-col flex-grow">
                <h3 className="text-lg text-gray-600 font-semibold mb-2">
                  Fresh Tomatoes
                </h3>
                <p className="text-gray-600 flex-grow">
                  Juicy, organic tomatoes directly from local farms.
                </p>
                <button className="mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                  Start Shopping
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img
                src="https://www.shutterstock.com/image-photo/fresh-sweet-strawberry-isolated-on-260nw-106641707.jpg"
                alt="Organic Carrots"
                className="h-58 w-full object-cover"
              />
              <div className="px-4 pb-4 flex flex-col flex-grow">
                <h3 className="text-lg text-gray-600 font-semibold mb-2">
                  Organic Carrots
                </h3>
                <p className="text-gray-600 flex-grow">
                  Crunchy and sweet carrots harvested fresh daily.
                </p>
                <button className="mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                  Start Shopping
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img
                src="https://www.shutterstock.com/image-photo/fresh-sweet-strawberry-isolated-on-260nw-106641707.jpg"
                alt="Fresh Spinach"
                className="h-59 w-full object-cover"
              />
              <div className="px-4 pb-4 flex flex-col flex-grow">
                <h3 className="text-lg text-gray-600 font-semibold mb-2">
                  Fresh Spinach
                </h3>
                <p className="text-gray-600 flex-grow">
                  Leafy greens packed with nutrients and flavor.
                </p>
                <button className="mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                  Start Shopping
                </button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img
                src="https://www.shutterstock.com/image-photo/fresh-sweet-strawberry-isolated-on-260nw-106641707.jpg"
                alt="Fresh Strawberries"
                className="h-50 w-full object-cover mt-4"
              />
              <div className="px-4 pb-4 flex flex-col flex-grow">
                <h3 className="text-lg text-gray-600 font-semibold mb-2">
                  Fresh Strawberries
                </h3>
                <p className="text-gray-600 flex-grow">
                  Sweet, ripe strawberries perfect for snacks or desserts.
                </p>
                <button className="mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                  Start Shopping
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* farmers info */}

        <div className="p-8 max-w-5xl mx-auto space-y-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-green-700">
            Our Farmers
          </h2>

          {/* Farmer 1 */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="John Patel"
              className="w-32 h-32 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl text-gray-600 font-semibold mb-2">
                John Patel
              </h3>
              <p className="text-gray-700 max-w-xl">
                John has been farming organic vegetables for over 20 years,
                dedicating his life to cultivating healthy, chemical-free
                produce. His passion for sustainable agriculture stems from a
                deep respect for nature and a strong belief in feeding
                communities with fresh, locally-grown food.
              </p>
            </div>
          </div>

          {/* Farmer 2 (reverse layout) */}
          <div className="flex flex-col md:flex-row-reverse items-center md:items-start space-y-4 md:space-y-0 md:space-x-8 md:space-x-reverse">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Maria Gomez"
              className="w-32 h-32 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl text-gray-600 font-semibold mb-2">
                Maria Gomez
              </h3>
              <p className="text-gray-700 max-w-xl">
                Maria is a dedicated organic fruit farmer who has brought
                innovation and inspiration to her village through her commitment
                to sustainable agriculture. Specializing in growing fresh,
                chemical-free fruits, she has introduced a range of eco-friendly
                farming techniques.
              </p>
            </div>
          </div>

          {/* Farmer 3 */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
            <img
              src="https://randomuser.me/api/portraits/men/58.jpg"
              alt="Raj Singh"
              className="w-32 h-32 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl text-gray-600 font-semibold mb-2">
                Raj Singh
              </h3>
              <p className="text-gray-700 max-w-xl">
                Raj is widely respected for cultivating some of the freshest and
                most vibrant leafy greens in the region. Rooted in age-old
                farming wisdom, he remains committed to traditional,
                chemical-free methods that honor both the land and the people it
                nourishes.
              </p>
            </div>
          </div>
        </div>
      </div>
       <footer className="bg-gradient-to-b from-green-500 to-green-300  text-gray-700 mt-298">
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
    </main>
  );
}

export default Home;
