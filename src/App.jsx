import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  // High-Quality Product Data
  const productsData = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: "$120.00",
      description:
        "Premium noise cancelling headphones with deep bass and crystal clear sound.",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "MacBook Pro",
      price: "$1,999.00",
      description:
        "Supercharged by M2 Pro chip. The ultimate pro laptop for creative workflows.",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "iPhone 15 Pro",
      price: "$1,199.00",
      description:
        "Titanium design. A17 Pro chip. The most powerful iPhone ever.",
      image:
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Smart Watch",
      price: "$399.00",
      description:
        "The most advanced health and fitness smartwatch with precision tracking.",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      title: "DJI Drone",
      price: "$1,299.00",
      description:
        "Capture stunning 4K aerial footage with this lightweight, foldable drone.",
      image:
        "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      title: "Sony Camera",
      price: "$2,499.00",
      description:
        "Full-frame mirrorless camera with exceptional image quality and speed.",
      image:
        "https://images.unsplash.com/photo-1516724562728-afc824a36e84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Clean Navigation Bar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Shop<span className="text-indigo-600">Hub</span>
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer transition">
              Home
            </span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer transition">
              Products
            </span>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">
            Our Collection
          </h2>
          <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight">
            Featured Products
          </p>
          <p className="mt-5 max-w-xl mx-auto text-lg text-gray-500">
            Handpicked tech essentials for modern living.
          </p>
        </div>

        {/* Product Grid */}
        <div className="product-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 justify-items-center">
            {productsData.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                description={product.description}
                image={product.image}
              >
                Add to Cart
              </ProductCard>
            ))}
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto py-12 px-6 text-center">
          <p className="text-base text-gray-400">
            © 2024 ShopHub. React Props Assignment.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
