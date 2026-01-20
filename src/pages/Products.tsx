import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Skeleton } from "@/components/ui/skeleton";

const Products = () => {
  const { data: products, isLoading, error } = useProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 section-padding honeycomb-pattern">
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                Our <span className="text-gradient-honey">Honey Collection</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Explore our range of premium organic honey, each carefully sourced from trusted beekeepers across India.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="section-padding">
          <div className="container-custom px-4">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-card rounded-2xl overflow-hidden">
                    <Skeleton className="h-56 w-full" />
                    <div className="p-5 space-y-3">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                      <div className="flex justify-between">
                        <Skeleton className="h-8 w-20" />
                        <Skeleton className="h-10 w-24 rounded-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-destructive">Failed to load products. Please try again.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products?.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}

            {products?.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <span className="text-6xl mb-4 block">🍯</span>
                <p className="text-muted-foreground">No products available at the moment.</p>
              </div>
            )}
          </div>
        </section>

        {/* Info Banner */}
        <section className="bg-muted/50 py-12 px-4">
          <div className="container-custom">
            <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="text-4xl">📦</div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Home Delivery Available
                  </h3>
                  <p className="text-muted-foreground">
                    We deliver fresh honey across India. Call us at <a href="tel:+919763339595" className="text-primary font-semibold">97633 39595</a> for orders.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="badge-trust">COD Available</div>
                  <div className="badge-trust">Secure Packaging</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
