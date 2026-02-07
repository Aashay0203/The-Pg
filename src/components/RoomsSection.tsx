import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Snowflake, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";

const rooms = [
  
  {
    type: "Non-AC Room",
    icon: Wind,
    price: 4000,
    features: [
      "Twin-sharing room",
      "Fully furnished",
      "Attached bathroom",
      "Daily cleaning",
      "Free WiFi",
      "All facilities included",
    ],
    popular: false,
  },
  
  {
    type: "AC Room",
    icon: Snowflake,
    price: 5000,
    note: "+ Electricity bill of AC",
    features: [
      "Twin-sharing room",
      "Air conditioned",
      "Fully furnished",
      "Attached bathroom",
      "Daily cleaning",
      "Free WiFi",
      "All facilities included",
    ],
    popular: true,
  },
];

export const RoomsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="rooms" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Rooms & Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your Room
          </h2>
          <p className="text-lg text-muted-foreground">
            Affordable pricing with no hidden charges. All rooms are twin-sharing
            with modern amenities.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 ${
                room.popular
                  ? "bg-secondary text-secondary-foreground shadow-elevated"
                  : "bg-card shadow-card"
              }`}
            >
              {room.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    room.popular ? "bg-primary/20" : "bg-primary/10"
                  }`}
                >
                  <room.icon
                    className={`w-6 h-6 ${
                      room.popular ? "text-primary-foreground" : "text-primary"
                    }`}
                  />
                </div>
                <h3 className="text-2xl font-bold">{room.type}</h3>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">
                    ₹{room.price.toLocaleString()}
                  </span>
                  <span
                    className={`${
                      room.popular
                        ? "text-secondary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    /bed/month
                  </span>
                </div>
                {room.note && (
                  <p
                    className={`text-sm mt-1 ${
                      room.popular
                        ? "text-secondary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {room.note}
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {room.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        room.popular ? "bg-accent" : "bg-primary/10"
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          room.popular ? "text-accent-foreground" : "text-primary"
                        }`}
                      />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={room.popular ? "cta" : "outline"}
                size="lg"
                className="w-full"
                asChild
              >
                <a href="tel:+919958480041">Enquire Now</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
