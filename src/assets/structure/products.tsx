export default function Products() {
  return (
    <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white shadow-md rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <img src=".\IMAGES\chicken-eggs-hatch.webp" alt="Hatching Eggs" className="w-32 h-32 rounded-full object-cover" />
                <div className="mt-4">
                <h2 className="text-xl font-semibold mb-2">Hatching Eggs</h2>           
                <p>Fertile, high quality eggs from happy, healthy hens.</p>
                <button className="bg-cyan-500 text-white hover:bg-cyan-600 font-bold py-2 px-4 rounded-full transition-colors">Shop Now</button>
                </div>
            </div>
                <div className="bg-white shadow-md rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <img src=".\IMAGES\chicks.webp" alt="Hatching Eggs" className="w-32 h-32 rounded-full object-cover" />
                <div className="mt-4">
                <h2 className="text-xl font-semibold mb-2">Chicks</h2>           
                <p>Adorable and healthy baby chickens, perfect for raising or as pets.  </p>
                <button className="bg-cyan-500 text-white hover:bg-cyan-600 font-bold py-2 px-4 rounded-full transition-colors">Shop Now</button>
                </div>
            </div>
                <div className="bg-white shadow-md rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <img src=".\IMAGES\hen.jpg" alt="Hatching Eggs" className="w-32 h-32 rounded-full object-cover" />
                <div className="mt-4">
                <h2 className="text-xl font-semibold mb-2">Chickens</h2>           
                <p>Friendly, fluffy silkie chickens. Perfect for raising or as pets.  </p>
                <button className="bg-cyan-500 text-white hover:bg-cyan-600 font-bold py-2 px-4 rounded-full transition-colors">Shop Now</button>
                </div>
            </div>
                <div className="bg-white shadow-md rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <img src=".\IMAGES\bag.jpg" alt="Hatching Eggs" className="w-32 h-32 rounded-full object-cover" />
                <div className="mt-4">
                <h2 className="text-xl font-semibold mb-2">Farm Goods</h2>           
                <p>High-quality farm products, including fresh produce and artisanal goods.</p>
                <button className="bg-cyan-500 text-white hover:bg-cyan-600 font-bold py-2 px-4 rounded-full transition-colors">Shop Now</button>
                </div>
            </div>
          
        </div>
    </div>
  );
}