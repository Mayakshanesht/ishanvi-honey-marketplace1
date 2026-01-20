import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Instagram } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Thank you! We'll get back to you soon.");
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Ranjangaon Sandas", "Tal: Shirur, Dist: Pune", "Maharashtra - 412211"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 97633 39595"],
      link: "tel:+919763339595",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["satsahebhoney@gmail.com"],
      link: "mailto:satsahebhoney@gmail.com",
    },
    {
      icon: Instagram,
      title: "Follow Us",
      details: ["@tambenikhill"],
      link: "https://instagram.com/tambenikhill",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 section-padding honeycomb-pattern">
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                Get in <span className="text-gradient-honey">Touch</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Have questions about our honey? Want to place a bulk order? We'd love to hear from you!
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-card rounded-3xl shadow-card p-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                    Send us a Message
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Your Name
                        </label>
                        <Input
                          type="text"
                          placeholder="John Doe"
                          required
                          className="bg-background"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          placeholder="+91 98765 43210"
                          required
                          className="bg-background"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="bg-background"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Subject
                      </label>
                      <Input
                        type="text"
                        placeholder="Bulk order inquiry"
                        required
                        className="bg-background"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Your Message
                      </label>
                      <Textarea
                        placeholder="Tell us how we can help you..."
                        rows={5}
                        required
                        className="bg-background resize-none"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full btn-honey"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card rounded-2xl p-6 shadow-card hover:shadow-hover transition-all"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      {item.details.map((detail, i) => (
                        item.link ? (
                          <a 
                            key={i} 
                            href={item.link}
                            target={item.link.startsWith('http') ? '_blank' : undefined}
                            rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="block text-muted-foreground text-sm hover:text-primary transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p key={i} className="text-muted-foreground text-sm">
                            {detail}
                          </p>
                        )
                      ))}
                    </motion.div>
                  ))}
                </div>

                {/* Map */}
                <div className="bg-card rounded-2xl shadow-card overflow-hidden h-64 md:h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30229.41513456!2d74.1!3d18.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7c9b8f8b8b7%3A0x3bc2c7c9b8f8b8b7!2sRanjangaon%20Sandas%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Ishanvi Honey Location - Ranjangaon Sandas"
                  />
                </div>

                {/* Taglines Banner */}
                <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-center">
                  <h3 className="font-display text-xl font-bold text-primary-foreground mb-2">
                    Purity Is Our Surety
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    Produce Pure and Natural Honey • Home Delivery Available
                  </p>
                  <a
                    href="tel:+919763339595"
                    className="inline-flex items-center gap-2 bg-card text-foreground px-6 py-2 rounded-full font-semibold text-sm hover:shadow-hover transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now: 97633 39595
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
