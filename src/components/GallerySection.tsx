import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import galleryAcRoom from "@/assets/gallery-ac-room.jpg";
import galleryLounge from "@/assets/gallery-lounge.jpg";
import galleryMess from "@/assets/gallery-mess.jpg";
import galleryBathroom from "@/assets/gallery-bathroom.jpg";
import galleryTerrace from "@/assets/gallery-terrace.jpg";

const galleryImages = [
  {
    id: 1,
    src: galleryAcRoom,
    title: "AC Room",
    description: "Spacious twin-sharing AC room with modern furnishings",
  },
  {
    id: 2,
    src: galleryLounge,
    title: "Common Lounge",
    description: "Comfortable area for relaxation and socializing",
  },
  {
    id: 3,
    src: galleryMess,
    title: "Mess Facility",
    description: "Well-equipped dining area serving nutritious meals",
  },
  {
    id: 4,
    src: galleryBathroom,
    title: "Attached Bathroom",
    description: "Modern bathroom with hot water geyser and shower",
  },
  {
    id: 5,
    src: galleryTerrace,
    title: "Recreational Terrace",
    description: "Open-air space perfect for relaxation and events",
  },
];

export const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our spacious rooms and world-class facilities
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative px-12 py-8"
        >
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image) => (
                <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-full">
                  <div className="group relative overflow-hidden rounded-lg shadow-card">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-white text-2xl font-bold mb-2">
                        {image.title}
                      </h3>
                      <p className="text-white/90 text-sm">{image.description}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </motion.div>

        {/* Thumbnail Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12"
        >
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-sm hover:shadow-card transition-shadow"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
