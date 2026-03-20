import React from "react";

const ProductCard = ({ title, price, description, image, children }) => {
  return (
    <div
      className="product-card group bg-white rounded-2xl overflow-hidden 
                    w-full max-w-sm transition-all duration-300 ease-in-out
                    border border-gray-100 hover:border-gray-200 
                    hover:shadow-xl flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="product-image relative h-64 w-full overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-center 
                     transition-transform duration-500 group-hover:scale-105"
        />
        {/* Optional: Sale Badge Example */}
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-xs font-bold text-indigo-600">NEW</span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="product-title text-lg font-bold text-gray-900 mb-1">
          {title}
        </h3>

        {/* Price */}
        <p className="product-price text-xl font-extrabold text-gray-800 mb-3">
          {price}
        </p>

        {/* Description */}
        <p className="product-description text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Button (Children) */}
        <button
          className="product-button w-full inline-flex items-center justify-center 
                          bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full
                          transition-all duration-300 transform 
                          hover:bg-indigo-700 hover:shadow-lg 
                          active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <span>{children}</span>
          <svg
            className="ml-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Default Props
ProductCard.defaultProps = {
  title: "Product Name",
  price: "$0.00",
  description: "This is a placeholder description for this amazing product.",
  image: "https://via.placeholder.com/400",
  children: "View Details",
};

export default ProductCard;
