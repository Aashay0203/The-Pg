import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    city: "Ghaziabad",
    branches: 2,
    address: "Chipiyana Buzurg, Ghaziabad, Uttar Pradesh – 201009",
    highlight: "Only 800m from ABES Engineering College",
    mapUrl: "https://www.google.com/maps/place/JFJ2%2B365+Chipiyana+Buzurg,+Uttar+Pradesh+201009",
    primary: true,
  },
  {
    city: "Dehradun",
    branches: 1,
    address: "Dehradun, Uttarakhand",
    highlight: "Coming Soon – Contact for details",
    mapUrl: "#contact",
    primary: false,
  },
];

export const LocationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="locations" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Our Locations
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Find Us Near You
          </h2>
          <p className="text-lg text-muted-foreground">
            Strategically located near major engineering colleges for your
            convenience.
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`rounded-3xl p-8 ${
                location.primary
                  ? "bg-gradient-hero text-primary-foreground"
                  : "bg-card shadow-card"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin
                  className={`w-6 h-6 ${
                    location.primary ? "text-primary-foreground" : "text-primary"
                  }`}
                />
                <h3 className="text-2xl font-bold">{location.city}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    location.primary
                      ? "bg-white/20"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {location.branches} {location.branches > 1 ? "Branches" : "Branch"}
                </span>
              </div>

              <p
                className={`mb-4 ${
                  location.primary
                    ? "text-primary-foreground/90"
                    : "text-muted-foreground"
                }`}
              >
                {location.address}
              </p>

              <p
                className={`font-semibold mb-6 ${
                  location.primary ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {location.highlight}
              </p>

              <Button
                variant={location.primary ? "secondary" : "outline"}
                className={location.primary ? "bg-white text-secondary hover:bg-white/90" : ""}
                asChild
              >
                <a
                  href={location.mapUrl}
                  target={location.primary ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  {location.primary ? "Get Directions" : "Contact Us"}
                </a>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Google Maps Embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-3xl overflow-hidden shadow-elevated"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0176982889395!2d77.44831767613706!3d28.636073975655687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1baad6a1f8d%3A0x8f35ff67d0e5c7a9!2sChipiyana%20Buzurg%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201009!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The PG Location Map"
          />
        </motion.div>
      </div>
    </section>
  );
};
