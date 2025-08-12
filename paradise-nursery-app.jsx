import React, { createContext, useReducer, useContext, useState, useEffect } from 'react';

// Assume lucide-react is available for icons
// import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

// --- 1. Redux-related files and code (Simulated with Context API and useReducer) ---

// Placeholder for GitHub repository (as I cannot provide a real one)
// GitHub Repository Public URL: [https://github.com/nishantgite101/paradise-nursery-app]

// Action Types
const ADD_TO_CART = 'ADD_TO_CART';
const INCREMENT_QUANTITY = 'INCREMENT_QUANTITY';
const DECREMENT_QUANTITY = 'DECREMENT_QUANTITY';
const DELETE_ITEM = 'DELETE_ITEM';

// Initial State for the Cart
const initialCartState = {
  items: [], // Array of { plant, quantity }
  totalQuantity: 0,
  totalCost: 0,
};

// Helper function to calculate total cost and quantity
const calculateCartTotals = (items) => {
  let totalQuantity = 0;
  let totalCost = 0;
  items.forEach(item => {
    totalQuantity += item.quantity;
    totalCost += item.plant.price * item.quantity;
  });
  return { totalQuantity, totalCost };
};

// Reducer function for cart state
const cartReducer = (state, action) => {
  let updatedItems;
  switch (action.type) {
    case ADD_TO_CART:
      const existingItemIndex = state.items.findIndex(item => item.plant.id === action.payload.id);
      if (existingItemIndex > -1) {
        // If item already in cart, just increment quantity
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new item to cart
        updatedItems = [...state.items, { plant: action.payload, quantity: 1 }];
      }
      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems),
      };

    case INCREMENT_QUANTITY:
      updatedItems = state.items.map(item =>
        item.plant.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );
      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems),
      };

    case DECREMENT_QUANTITY:
      updatedItems = state.items.map(item =>
        item.plant.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
      ).filter(item => item.quantity > 0); // Remove if quantity drops to 0
      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems),
      };

    case DELETE_ITEM:
      updatedItems = state.items.filter(item => item.plant.id !== action.payload);
      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems),
      };

    default:
      return state;
  }
};

// Cart Context
const CartContext = createContext();

// Cart Provider Component
const CartProvider = ({ children }) => {
  const [cartState, dispatch] = useReducer(cartReducer, initialCartState);

  return (
    <CartContext.Provider value={{ cart: cartState, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
const useCart = () => {
  return useContext(CartContext);
};

// --- Product Data ---
const plants = [
  { id: 'p1', name: 'Monstera Deliciosa', price: 35.00, thumbnail: 'https://placehold.co/100x100/A8DADC/212121?text=Monstera', category: 'Tropical' },
  { id: 'p2', name: 'Snake Plant', price: 25.50, thumbnail: 'https://placehold.co/100x100/F7CAC9/212121?text=Snake', category: 'Low Light' },
  { id: 'p3', name: 'Fiddle Leaf Fig', price: 55.00, thumbnail: 'https://placehold.co/100x100/D4E6F1/212121?text=Fiddle', category: 'Tropical' },
  { id: 'p4', name: 'ZZ Plant', price: 28.00, thumbnail: 'https://placehold.co/100x100/B3CDE0/212121?text=ZZ', category: 'Low Light' },
  { id: 'p5', name: 'Pothos', price: 18.75, thumbnail: 'https://placehold.co/100x100/C3E6CB/212121?text=Pothos', category: 'Vining' },
  { id: 'p6', name: 'Peace Lily', price: 30.00, thumbnail: 'https://placehold.co/100x100/EAD2AC/212121?text=Lily', category: 'Flowering' },
];

// --- Components ---

// Header Component
const Header = ({ currentPage, onNavigate }) => {
  const { cart } = useCart();
  const totalItemsInCart = cart.totalQuantity;

  return (
    <header className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-4 shadow-md rounded-b-lg flex justify-between items-center fixed w-full top-0 z-10">
      <h1 className="text-2xl font-bold">🌿 Plant Paradise</h1>
      <nav className="flex items-center space-x-4">
        <button
          onClick={() => onNavigate('products')}
          className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
            currentPage === 'products' ? 'bg-green-700' : 'hover:bg-green-700'
          }`}
        >
          Products
        </button>
        <button
          onClick={() => onNavigate('cart')}
          className={`px-4 py-2 rounded-lg transition-colors duration-200 relative ${
            currentPage === 'cart' ? 'bg-green-700' : 'hover:bg-green-700'
          }`}
        >
          {/* Shopping Cart Icon (using inline SVG for robustness) */}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Cart
          {totalItemsInCart > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {totalItemsInCart}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
};

// Landing Page Component
const LandingPage = ({ onGetStarted }) => {
  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white p-4"
      style={{ backgroundImage: "url('https://placehold.co/1920x1080/4CAF50/FFFFFF?text=Lush+Green+Plants')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay for readability */}
      <div className="relative z-10 text-center bg-white bg-opacity-20 backdrop-blur-sm p-8 rounded-xl shadow-2xl">
        <h1 className="text-5xl font-extrabold mb-4 text-emerald-100">GreenThumb Emporium</h1>
        <p className="text-lg mb-8 max-w-2xl">
          Discover a curated collection of houseplants that bring life, beauty, and tranquility to your home or office. From vibrant tropicals to resilient low-light varieties, find your perfect green companion.
        </p>
        <button
          onClick={onGetStarted}
          className="bg-emerald-500 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

// Product Listing Page Component
const ProductListingPage = ({ onAddToCart }) => {
  const { cart } = useCart();
  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div className="container mx-auto p-4 pt-20"> {/* pt-20 to account for fixed header */}
      <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Our Plant Collection</h2>
      {categories.map(category => (
        <div key={category} className="mb-10">
          <h3 className="text-3xl font-semibold text-emerald-700 mb-6 border-b-2 border-emerald-300 pb-2">
            {category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {plants.filter(plant => plant.category === category).map(plant => (
              <div key={plant.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center p-6 transform transition-transform duration-300 hover:scale-105">
                <img src={plant.thumbnail} alt={plant.name} className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-emerald-200" />
                <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">{plant.name}</h4>
                <p className="text-emerald-600 text-lg font-bold mb-4">${plant.price.toFixed(2)}</p>
                <button
                  onClick={() => onAddToCart(plant)}
                  disabled={cart.items.some(item => item.plant.id === plant.id)}
                  className={`w-full py-3 px-6 rounded-full text-white font-semibold transition-colors duration-300 ${
                    cart.items.some(item => item.plant.id === plant.id)
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-emerald-500 hover:bg-emerald-600'
                  }`}
                >
                  {cart.items.some(item => item.plant.id === plant.id) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Shopping Cart Page Component
const ShoppingCartPage = ({ onContinueShopping }) => {
  const { cart, dispatch } = useCart();

  const handleIncrease = (id) => {
    dispatch({ type: INCREMENT_QUANTITY, payload: id });
  };

  const handleDecrease = (id) => {
    dispatch({ type: DECREMENT_QUANTITY, payload: id });
  };

  const handleDelete = (id) => {
    dispatch({ type: DELETE_ITEM, payload: id });
  };

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon!'); // Using alert as per instructions for temporary messages
  };

  return (
    <div className="container mx-auto p-4 pt-20"> {/* pt-20 to account for fixed header */}
      <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Your Shopping Cart</h2>

      {cart.totalQuantity === 0 ? (
        <div className="text-center text-gray-600 text-xl py-10">
          <p className="mb-4">Your cart is empty. Time to add some green!</p>
          <button
            onClick={onContinueShopping}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-colors duration-300"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="space-y-6 mb-8">
            {cart.items.map(item => (
              <div key={item.plant.id} className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center space-x-4 mb-4 sm:mb-0 w-full sm:w-auto">
                  <img src={item.plant.thumbnail} alt={item.plant.name} className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{item.plant.name}</h4>
                    <p className="text-emerald-600 font-medium">${item.plant.price.toFixed(2)} / unit</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 w-full sm:w-auto justify-center sm:justify-end">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleDecrease(item.plant.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors duration-200"
                    >
                      {/* Minus Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                    </button>
                    <span className="px-4 text-lg font-medium">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrease(item.plant.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors duration-200"
                    >
                      {/* Plus Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    </button>
                  </div>
                  <button
                    onClick={() => handleDelete(item.plant.id)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200"
                  >
                    {/* Trash Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center bg-emerald-50 p-6 rounded-lg mb-8 shadow-inner">
            <div className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">
              Total Items: <span className="text-emerald-700">{cart.totalQuantity}</span>
            </div>
            <div className="text-2xl font-bold text-emerald-800">
              Total Cost: <span className="text-emerald-900">${cart.totalCost.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={handleCheckout}
              className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-300"
            >
              Checkout (Coming Soon)
            </button>
            <button
              onClick={onContinueShopping}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-300"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'products', 'cart'

  const handleGetStarted = () => {
    setCurrentPage('products');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const { dispatch } = useCart();

  const handleAddToCart = (plant) => {
    dispatch({ type: ADD_TO_CART, payload: plant });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      {currentPage !== 'landing' && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
      <main>
        {currentPage === 'landing' && <LandingPage onGetStarted={handleGetStarted} />}
        {currentPage === 'products' && <ProductListingPage onAddToCart={handleAddToCart} />}
        {currentPage === 'cart' && <ShoppingCartPage onContinueShopping={() => handleNavigate('products')} />}
      </main>
    </div>
  );
};

// Wrap the App with CartProvider for global state
const WrappedApp = () => (
  <CartProvider>
    <App />
  </CartProvider>
);

export default WrappedApp;
