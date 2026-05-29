import { useState } from 'react';

const FavoriteList = () => {
  // Initialize state with your products array
  const [products, setProducts] = useState([
    { name: 'Silkie Hatching Eggs', price: 'Ksh.150', rating: 4.5, image: './IMAGES/chicken-eggs-hatch.webp', like: false },
    { name: 'Silkie Chicks', price: 'Ksh.450', rating: 4.0, image: './IMAGES/chicks.webp', like: true },
    { name: 'Bearded Silkie Hen', price: 'Ksh.1,600', rating: 5.0, image: './IMAGES/hen.jpg', like: false },
    { name: 'Silkie Rooster', price: 'Ksh.2,500', rating: 5.0, image: './IMAGES/hen.jpg', like: false },
  ]);

  // Function to safely toggle the like status
  const toggleLike = (indexToToggle: number) => {
    const updatedProducts = products.map((product, index) => {
      if (index === indexToToggle) {
        return { ...product, like: !product.like }; // Toggle matching item
      }
      return product;
    });
    setProducts(updatedProducts); // Trigger re-render
  };

  return (
    // Changed flex to grid so items display cleanly as cards rather than a single squished line
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-gray-100 rounded-lg shadow-md">
      {products.map((product, index) => (
        <li key={index} className="bg-white p-4 rounded-lg shadow-sm flex flex-col justify-between">
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-2" />
          <h3 className="font-semibold text-lg">{product.name}</h3>
          
          <div className="flex items-center justify-between mt-2">
            <p className="font-bold text-green-700">{product.price}</p>
            
            {/* Clickable button wrapping the heart emoji */}
            <button onClick={() => toggleLike(index)} className="text-xl focus:outline-none hit-zone">
              {product.like ? '❤️' : '🤍'}
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">Rating: {product.rating} ⭐</p>
        </li>
      ))}
    </ul>
  );
};

export default function Favorites() {
  return (
    <div className="favorites p-6">
      <h2 className="text-2xl font-bold mb-4">Favorites</h2>
      <FavoriteList />
    </div>
  );
}
