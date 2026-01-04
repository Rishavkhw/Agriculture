import Footer from "./Footer.jsx";

const products = [
  {
    id: 1,
    name: "Fresh Apples",
    price: "Rs. 150/kg",
    image: "/images/apple.jpg",
  },
  {
    id: 2,
    name: "Organic Bananas",
    price: "Rs. 100/dozen",
    image: "/images/banana.jpg",
  },
  {
    id: 3,
    name: "Leafy Spinach",
    price: "Rs. 50/bunch",
    image: "/images/spinach.jpg",
  },
  {
    id: 4,
    name: "Juicy Oranges",
    price: "Rs. 120/kg",
    image: "/images/orange.jpg",
  },
  {
    id: 5,
    name: "Fresh Tomatoes",
    price: "Rs. 90/kg",
    image: "/images/tomato.jpg",
  },
  {
    id: 6,
    name: "Green Capsicum",
    price: "Rs. 130/kg",
    image: "/images/capsicum.jpg",
  },
  {
    id: 7,
    name: "Organic Carrots",
    price: "Rs. 110/kg",
    image: "/images/carrot.jpg",
  },
  {
    id: 8,
    name: "Cauliflower",
    price: "Rs. 80/pc",
    image: "/images/cauliflower.jpg",
  },
  {
    id: 9,
    name: "Broccoli",
    price: "Rs. 140/pc",
    image: "/images/broccoli.jpg",
  },
  { id: 10, name: "Potatoes", price: "Rs. 60/kg", image: "/images/potato.jpg" },
  {
    id: 11,
    name: "Broccoli",
    price: "Rs. 140/pc",
    image: "/images/broccoli.jpg",
  },
  { id: 12, name: "Potatoes", price: "Rs. 60/kg", image: "/images/potato.jpg" },
];

function Product() {
  return (
    <div>
      <div className="max-w-7xl mx-auto pt-10">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-600">
          Let’s Buy Something Healthy..
        </h2>

        <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-green-700 font-medium mt-2">
                  {product.price}
                </p>
                <button className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-full w-full transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Product;
