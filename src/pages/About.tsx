import { motion } from "framer-motion";
import { Leaf, Heart, Users, Award, MapPin, Target } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "No chemicals, no artificial processing. Just pure honey as nature intended.",
    },
    {
      icon: Heart,
      title: "Farmer First",
      description: "We work directly with beekeepers, ensuring fair prices and sustainable practices.",
    },
    {
      icon: Users,
      title: "Community Impact",
      description: "Supporting over 10,000 farmer families across rural India.",
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Every batch is tested for purity before reaching your home.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-accent/5 via-background to-primary/5 section-padding honeycomb-pattern">
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Story of <span className="text-gradient-honey">Pure Honey</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                From the flower fields of Maharashtra to your breakfast table — discover how Ishanvi Honey brings nature's sweetest gift to your home.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-6xl opacity-30">🐝</div>
                  <Target className="w-12 h-12 text-primary mb-6" />
                  <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                    Our Mission
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    At Ishanvi Honey, we believe everyone deserves access to pure, unadulterated honey. Our mission is to bridge the gap between hardworking beekeepers in rural India and health-conscious consumers in cities — creating a fair, transparent, and sustainable honey ecosystem.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Based in Pune, Maharashtra
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Our processing facility in Katraj, Pune ensures that honey reaches you fresh and pure, directly from the hives of Western Ghats and beyond.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Government Supported FPO
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Proud participant in the Central Sector Scheme for Formation and Promotion of 10,000 Farmer Producer Organizations (Honey FPOs).
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Core Values
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                The principles that guide everything we do at Ishanvi Honey.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-2xl shadow-card text-center group hover:shadow-hover transition-all"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey Section */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
                From Hive to Home
              </h2>

              <div className="space-y-8">
                {[
                  { step: "01", title: "Sourcing", desc: "We partner directly with beekeepers in Maharashtra, Gujarat, and Karnataka who follow traditional, chemical-free beekeeping methods.", emoji: "🌻" },
                  { step: "02", title: "Collection", desc: "Honey is collected at the peak of the season when nectar content is highest, ensuring maximum flavor and nutritional value.", emoji: "🍯" },
                  { step: "03", title: "Testing", desc: "Every batch undergoes rigorous purity testing at our FSSAI-certified facility to ensure zero adulteration.", emoji: "🔬" },
                  { step: "04", title: "Packaging", desc: "Minimal processing preserves natural enzymes. Glass jars protect flavor while being eco-friendly.", emoji: "📦" },
                  { step: "05", title: "Delivery", desc: "Direct-to-consumer delivery ensures freshness. Your honey arrives exactly as nature made it.", emoji: "🚚" },
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-6"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shrink-0 text-3xl shadow-warm">
                      {item.emoji}
                    </div>
                    <div>
                      <div className="text-xs text-primary font-semibold mb-1">STEP {item.step}</div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
