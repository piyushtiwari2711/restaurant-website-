import { useState } from 'react';
import { menuItems } from '../data/menuData';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('starters');
  const [quantities, setQuantities] = useState({});
  const [lastAddedItem, setLastAddedItem] = useState('');
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [processingMethod, setProcessingMethod] = useState(null);
  const [paymentMethodView, setPaymentMethodView] = useState(null);

  const categories = [
    { id: 'starters', name: 'Starters' },
    { id: 'main', name: 'Main Course' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ];

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  const totalItems = Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = menuItems.reduce((sum, item) => {
    const qty = quantities[item.id] || 0;
    return sum + qty * item.price;
  }, 0);

  const updateQuantity = (item, delta) => {
    setQuantities((prev) => {
      const current = prev[item.id] || 0;
      const next = Math.max(0, current + delta);
      const nextQuantities = { ...prev, [item.id]: next };
      return nextQuantities;
    });

    if (delta > 0) {
      setLastAddedItem(item.name);
      setTimeout(() => setLastAddedItem(''), 2000);
    }
  };

  const handleCheckout = (method) => {
    if (totalItems === 0) return;

    const label = method === 'razorpay' ? 'Razorpay' : 'UPI';

    // Show a short processing state (especially for Razorpay)
    setProcessingMethod(method);
    setCheckoutMessage('');

    setTimeout(() => {
      setCheckoutMessage(`Payment of ₹${totalAmount.toFixed(2)} via ${label} successful. Thank you for your order!`);
      setQuantities({});
      setLastAddedItem('');
      setProcessingMethod(null);
      setPaymentMethodView(null);

      setTimeout(() => setCheckoutMessage(''), 3000);
    }, method === 'razorpay' ? 1500 : 500);
  };

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Our Menu</h2>
            <p className="text-gray-600 text-lg max-w-2xl">
              Explore our carefully curated selection of exquisite dishes
            </p>
          </div>

          {totalItems > 0 && (
            <div className="self-center md:self-auto bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow flex items-center gap-3">
              <span>
                Cart: <span className="font-semibold">{totalItems}</span> item{totalItems > 1 ? 's' : ''}
              </span>
              <span className="text-amber-400 font-semibold">₹{totalAmount.toFixed(2)}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-500 text-gray-900 shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {(lastAddedItem || checkoutMessage) && (
          <div className="mb-6 space-y-2">
            {lastAddedItem && (
              <p className="text-center text-sm text-green-600">
                <span className="font-semibold">{lastAddedItem}</span> added to cart successfully.
              </p>
            )}
            {checkoutMessage && (
              <p className="text-center text-sm text-blue-600 font-medium">{checkoutMessage}</p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const qty = quantities[item.id] || 0;

            return (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500 text-gray-900 px-3 py-1 rounded-full font-bold">
                    ₹{item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Quantity</span>
                    <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-700 text-lg font-semibold hover:bg-gray-200 transition-colors"
                      >
                        -
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold text-gray-800">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-500 text-white text-lg font-semibold hover:bg-amber-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {totalItems > 0 && (
          <>
            <div className="mt-10 max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              <div className="flex items-center justify-between mb-2 text-sm text-gray-700">
                <span>Total items</span>
                <span className="font-semibold">{totalItems}</span>
              </div>
              <div className="flex items-center justify-between mb-4 text-base text-gray-900">
                <span>Total amount</span>
                <span className="font-bold text-amber-600">₹{totalAmount.toFixed(2)}</span>
              </div>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethodView('razorpay')}
                  disabled={!!processingMethod}
                  className={`w-full bg-gray-900 text-white py-3 rounded-full font-semibold transition-colors ${
                    processingMethod ? 'opacity-70 cursor-not-allowed' : 'hover:bg-gray-800'
                  }`}
                >
                  {processingMethod === 'razorpay' ? 'Processing Razorpay payment...' : 'Pay with Razorpay'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCheckout('upi')}
                  disabled={!!processingMethod}
                  className={`w-full bg-amber-500 text-gray-900 py-3 rounded-full font-semibold transition-colors ${
                    processingMethod ? 'opacity-70 cursor-not-allowed' : 'hover:bg-amber-600'
                  }`}
                >
                  {processingMethod === 'upi' ? 'Processing UPI payment...' : 'Pay with UPI'}
                </button>
              </div>
            </div>

            {paymentMethodView === 'razorpay' && (
              <div className="mt-10 max-w-xl mx-auto bg-gray-900 text-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Razorpay Payment</h3>
                <p className="text-sm text-gray-200 mb-4">
                  This is your Razorpay-style payment screen. Review your order details and confirm the payment.
                </p>
                <div className="flex items-center justify-between mb-2 text-sm">
                  <span>Total items</span>
                  <span className="font-semibold">{totalItems}</span>
                </div>
                <div className="flex items-center justify-between mb-6 text-base">
                  <span>Total amount</span>
                  <span className="font-bold text-amber-400">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => handleCheckout('razorpay')}
                    disabled={!!processingMethod}
                    className={`w-full bg-amber-500 text-gray-900 py-3 rounded-full font-semibold transition-colors ${
                      processingMethod ? 'opacity-70 cursor-not-allowed' : 'hover:bg-amber-400'
                    }`}
                  >
                    {processingMethod === 'razorpay' ? 'Processing Razorpay payment...' : 'Confirm Razorpay Payment'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethodView(null)}
                    disabled={!!processingMethod}
                    className="w-full bg-transparent border border-gray-500 text-gray-200 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
                  >
                    Back to Menu
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Menu;
