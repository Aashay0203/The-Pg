import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
const testimonials = [{
  id: 1,
  name: "Rohit Sharma",
  branch: "Ghaziabad (Main)",
  room: "AC Room",
  year: "3rd Year Engineering",
  rating: 5,
  review: "The PG provides excellent facilities and a great study environment. The mess food is delicious and the staff is very helpful. Highly recommended!",
  avatar: "RS"
}, {
  id: 2,
  name: "Saurab Patel",
  branch: "Dehradun",
  room: "Non-AC Room",
  year: "2nd Year Engineering",
  rating: 5,
  review: "Amazing experience! The rooms are clean, WiFi is super fast, and the owners are very responsive. It feels like a second home here.",
  avatar: "PP"
}, {
  id: 3,
  name: "Akshit Verma",
  branch: "Ghaziabad (Main)",
  room: "AC Room",
  year: "1st Year Engineering",
  rating: 4,
  review: "Great PG with all the necessary amenities. The location near ABES is perfect. Would definitely recommend to other students.",
  avatar: "AV"
}, {
  id: 4,
  name: "Aaditya Kumar Singh",
  branch: "Dehradun",
  room: "AC Room",
  year: "Final Year",
  rating: 5,
  review: "Perfect place to stay during my engineering course. The management is supportive and the community is friendly. 10/10!",
  avatar: "AS"
}, {
  id: 5,
  name: "Ankit Kumar",
  branch: "Ghaziabad",
  room: "Non-AC Room",
  year: "2nd Year",
  rating: 4,
  review: "Good facilities and affordable pricing. The rooms are spacious and well-maintained. Great value for money.",
  avatar: "RK"
}, {
  id: 6,
  name: "Aashay Gupta",
  branch: "Ghaziabad (Main)",
  room: "AC Room",
  year: "2st Year Engineering",
  rating: 5,
  review: "The PG exceeded my expectations! Comfortable rooms, tasty food, and very supportive owners. Already recommended it to my friends.",
  avatar: "NG"
}];
const RatingStars = ({
  rating
}: {
  rating: number;
}) => {
  return <div className="flex gap-1">
      {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-accent text-accent" : "fill-muted text-muted-foreground"}`} />)}
    </div>;
};
export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  });
  return <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div ref={ref} initial={{
        opacity: 0,
        y: 20
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Student Reviews
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Our Residents Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real reviews from real students living at The PG
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => <motion.div key={testimonial.id} initial={{
          opacity: 0,
          y: 20
        }} animate={isInView ? {
          opacity: 1,
          y: 0
        } : {}} transition={{
          duration: 0.4,
          delay: index * 0.08
        }} className="group p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
              {/* Rating */}
              <div className="mb-4">
                <RatingStars rating={testimonial.rating} />
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                "{testimonial.review}"
              </p>

              {/* Student Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.year}
                  </p>
                  <p className="text-xs text-primary font-medium">
                    {testimonial.room} • {testimonial.branch}
                  </p>
                </div>
              </div>
            </motion.div>)}
        </div>

        {/* Statistics Bar */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.6,
        delay: 0.3
      }} className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-20">
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">100+</p>
            <p className="text-sm text-muted-foreground">Happy Students</p>
          </div>
          <div className="p-6 rounded-2xl bg-accent/5 border border-accent/10 text-center">
            <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
              4.8/5
            </p>
            <p className="text-sm text-muted-foreground">Avg. Rating</p>
          </div>
          <div className="p-6 rounded-2xl bg-secondary/5 border border-secondary/10 text-center col-span-2 md:col-span-1">
            <p className="text-3xl md:text-4xl font-bold text-secondary mb-2">5+</p>
            <p className="text-sm text-muted-foreground">Years of Trust</p>
          </div>
        </motion.div>
      </div>
    </section>;
};