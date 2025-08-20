interface Product {
  name: string;
  brand: string;
  price: string;
  description: string;
  image?: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-400">
      <div className="flex">
        {product.image && (
          <div className="w-110 h-100 bg-gray-100 flex-shrink-0">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="flex-1 p-10">
          <div className="flex justify-between items-start mb-8">
            <span className="text-xl text-gray-600 font-medium">{product.brand}</span>
            <span className="text-3xl font-semibold text-gray-900">{product.price}</span>
          </div>
          
          <h3 className="text-3xl font-semibold text-gray-900 mb-6 leading-tight">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-lg leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}