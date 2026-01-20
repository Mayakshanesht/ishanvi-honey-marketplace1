import { motion } from "framer-motion";
import { ShoppingCart, Sparkles, ExternalLink } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  weight: string;
  payment_link: string | null;
  image_url: string | null;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  // Generate placeholder gradient based on product id
  const gradients = [
    "from-amber-300 to-amber-500",
    "from-yellow-300 to-orange-400",
    "from-amber-400 to-amber-600",
    "from-orange-300 to-amber-500",
    "from-yellow-400 to-amber-400",
    "from-amber-300 to-orange-500",
  ];

  const index = product.id.charCodeAt(0) % gradients.length;
  const gradientClass = gradients[index];

  const handleBuyNow = () => {
    if (product.payment_link) {
      window.open(product.payment_link, '_blank');
    } else {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        weight: product.weight,
        image: product.image_url || "",
        description: product.description || "",
      });
    }
  };

  return (
    <div className="card-product group">
      {/* Product Image */}
      <div className={`relative h-48 md:h-56 bg-gradient-to-br ${gradientClass} overflow-hidden`}>
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-6xl md:text-7xl"
            >
              🍯
            </motion.div>
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Organic
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
            {product.weight}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-primary">₹{product.price}</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBuyNow}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium text-sm shadow-warm hover:shadow-hover transition-all"
          >
            {product.payment_link ? (
              <>
                <ExternalLink className="w-4 h-4" />
                Buy Now
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
