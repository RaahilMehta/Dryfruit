import "../styles/about.css";

export default function About() {
  return (
    <section className="about-section py-16 px-8 bg-amber-50 text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="text-lg text-gray-700 max-w-3xl mx-auto">
        At <span className="font-semibold">DryFruitHub</span>, we believe in delivering 
        the finest quality dry fruits directly from farms to your doorstep. 
        Our products are organic, handpicked, and packed with care to ensure 
        freshness and nutrition for your family.
      </p>
    </section>
  );
}
