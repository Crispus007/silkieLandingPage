import './index.css'; 
import Nav from './assets/structure/nav.tsx';
import Hero from './assets/structure/hero.tsx';
import Product from './assets/structure/products.tsx';
import Favorites from './assets/structure/favarites.tsx';



export default function App() {
  return (
    <>
      <Nav /> 
      <Hero />
      <main className="p-6">
        <Product />
        <Favorites />
        <Card />
      </main>
    </>
  );
}
 export function Card() {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-2">Card Title</h2>
      <p>This is a card component. You can use it to display content in a nice format.</p>
    </div>
  );
}