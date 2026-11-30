import ProductCard from '../../components/product/ProductCard';
export default function ProductGrid({ products }) {
  if (!products || products.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-muted-foreground">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 pb-4 mx-auto lg:grid-cols-3 ">
      {products.map((product, index) => (
        <div key={product.id} className=''>
          <ProductCard product={product} index={index} />
        </div>
      ))}
    </div>
  );
}