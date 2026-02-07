import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  UtensilsCrossed,
  WashingMachine,
  Zap,
  Wifi,
  Fan,
  Bath,
  Droplets,
  Flame,
  Sofa,
} from "lucide-react";

const facilities = [
  {
    icon: Sparkles,
    title: "Daily Room Cleaning",
    description: "Professional cleaning service every day",
  },
  {
    icon: UtensilsCrossed,
    title: "Mess Facility",
    description: "Delicious homestyle meals, 3 times a day",
  },
  {
    icon: WashingMachine,
    title: "Washing Machine",
    description: "Free access to washing machines",
  },
  {
    icon: Zap,
    title: "Electricity Backup",
    description: "24/7 power backup for uninterrupted studies",
  },
  {
    icon: Wifi,
    title: "Free High-Speed 5G WiFi",
    description: "Blazing fast internet for all your needs",
  },
  {
    icon: Fan,
    title: "Exhaust Fan",
    description: "Proper ventilation in every room",
  },
  {
    icon: Bath,
    title: "Attached Bathroom",
    description: "Private bathroom & toilet in every room",
  },
  {
    icon: Droplets,
    title: "Water Purifier",
    description: "RO purified drinking water available",
  },
  {
    icon: Flame,
    title: "Geyser for Winters",
    description: "Hot water facility during cold months",
  },
  {
    icon: Sofa,
    title: "Fully Furnished",
    description: "Bed, wardrobe, study table & chair included",
  },
];

export const FacilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="facilities" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Facilities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide all the essential amenities to make your stay comfortable
            and hassle-free, so you can focus on what matters most – your studies.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group p-6 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <facility.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {facility.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
