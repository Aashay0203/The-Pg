import { motion } from "framer-motion";
import { MapPin, Star, Wifi, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/50" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <Star className="w-4 h-4 fill-primary" />
              Trusted by 200+ Students
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Comfortable & Affordable{" "}
              <span className="text-gradient">PG Near ABES</span> Engineering
              College
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Experience the perfect blend of comfort, affordability, and
              convenience. Just 800 meters from ABES Engineering College.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button variant="cta" size="lg" asChild>
                <a href="tel:+919958480041">Call Now - +91 99584 80041</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#rooms">View Rooms & Pricing</a>
              </Button>
            </div>

            {/* Quick Features */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              {[
                { icon: MapPin, text: "800m from ABES" },
                { icon: Wifi, text: "Free 5G WiFi" },
                { icon: Shield, text: "Safe & Secure" },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <feature.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image/Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop"
                alt="Comfortable PG Room"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-md rounded-2xl p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Starting from
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      ₹4,000
                      <span className="text-sm font-normal text-muted-foreground">
                        /month
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-primary mb-1">
                      <Star className="w-4 h-4 fill-primary" />
                      <span className="font-semibold">4.8</span>
                    </div>
                    <p className="text-sm text-muted-foreground">200+ reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold shadow-lg"
            >
              Student Friendly
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
