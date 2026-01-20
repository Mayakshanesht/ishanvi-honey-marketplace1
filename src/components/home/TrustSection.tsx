import { motion } from "framer-motion";
import { Shield, Leaf, Users, Award, Truck, Heart } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Pure & Organic",
    description: "No additives, no preservatives. Just pure honey from nature.",
  },
  {
    icon: Users,
    title: "Direct from Beekeepers",
    description: "Supporting 10,000+ farmer producers across India.",
  },
  {
    icon: Award,
    title: "FSSAI Certified",
    description: "Meeting all government food safety standards.",
  },
  {
    icon: Shield,
    title: "Quality Tested",
    description: "Every batch tested for purity and authenticity.",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
    description: "Fresh honey delivered to your doorstep.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Crafted with care in Pune, Maharashtra.",
  },
];

const TrustSection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Ishanvi Honey?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We believe in delivering nature's purest gift to your table, straight from our trusted beekeepers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Government Scheme Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-accent/5 border border-accent/20 rounded-2xl p-6 md:p-8 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <span className="text-2xl">🏛️</span>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <span className="text-2xl">🐝</span>
            </div>
          </div>
          <h3 className="font-display text-lg md:text-xl font-semibold text-accent mb-2">
            Government Supported Initiative
          </h3>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto">
            Proudly part of the <strong>Central Sector Scheme for Formation and Promotion of 10,000 Farmer Producer Organizations (Honey FPOs)</strong> — supporting Indian beekeepers and sustainable honey production.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;
