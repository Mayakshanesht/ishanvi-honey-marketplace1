import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 honeycomb-pattern opacity-20" />
      
      <div className="container-custom px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-6"
          >
            🐝
          </motion.div>
          
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Purity Is Our Surety
          </h2>
          
          <p className="text-primary-foreground/90 text-xl mb-2">
            Produce Pure and Natural Honey
          </p>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Home Delivery Available • Made in Shirur, Pune
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="bg-card text-foreground font-bold px-8 py-4 rounded-full shadow-warm hover:shadow-hover transition-all duration-300 hover:scale-105 flex items-center gap-2 group"
            >
              Order Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+919763339595"
              className="flex items-center gap-2 text-primary-foreground font-semibold hover:text-card transition-colors"
            >
              <Phone className="w-5 h-5" />
              +91 97633 39595
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-primary-foreground/20">
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
                10K+
              </div>
              <div className="text-primary-foreground/70 text-sm">Farmers</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
                50K+
              </div>
              <div className="text-primary-foreground/70 text-sm">Happy Customers</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
                100%
              </div>
              <div className="text-primary-foreground/70 text-sm">Pure & Organic</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
