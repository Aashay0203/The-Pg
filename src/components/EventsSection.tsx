import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { PartyPopper, Sparkles, Users, Calendar } from "lucide-react";

const events = [
  {
    title: "New Year Celebration",
    description: "Ring in the new year with your PG family! Music, food, and fun.",
    icon: PartyPopper,
    image: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400&h=300&fit=crop",
  },
  {
    title: "Diwali Festival",
    description: "Celebrate the festival of lights with decorations and sweets.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=300&fit=crop",
  },
  {
    title: "Holi Celebration",
    description: "Play with colors and enjoy delicious gujiyas together.",
    icon: Calendar,
    image: "https://images.unsplash.com/photo-1576398289164-c48dc021b4e1?w=400&h=300&fit=crop",
  },
  {
    title: "Get-Togethers",
    description: "Regular meetups to build friendships and community.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop",
  },
];

export const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="events" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Events & Community
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            More Than Just a PG
          </h2>
          <p className="text-lg text-muted-foreground">
            We believe in building a community. Join us for festivals,
            celebrations, and memorable moments together.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                    <event.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-foreground mb-2">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
