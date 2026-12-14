
import { motion, useReducedMotion } from "framer-motion";

// Import images
import Image1 from "../../assets/image-1.webp";
import Image2 from "../../assets/image-2.webp";
import Image3 from "../../assets/image-3.webp";
import Image4 from "../../assets/image-4.webp";
import Image5 from "../../assets/image-5.webp";

// Image data
const galleryImages = [
  {
    id: 1,
    src: Image5,
    alt: "Creative design studio",
    type: "landscape",
  },
  {
    id: 2,
    src: Image4,
    alt: "Creative product photography",
    type: "portrait",
  },
  {
    id: 3,
    src: Image3,
    alt: "Brand identity design",
    type: "square",
  },
  {
    id: 4,
    src: Image2,
    alt: "Modern creative office",
    type: "landscape",
  },
  {
    id: 5,
    src: Image1,
    alt: "Creative workspace",
    type: "portrait",
  },
] as const;

// Image card
const GalleryCard = ({
  image,
}: {
  image: (typeof galleryImages)[number];
}) => {
  const cardStyles = {
    landscape:
      "w-[78vw] md:w-[760px] h-[300px] md:h-[440px] self-center mt-8 md:mt-0",

    portrait:
      "w-[43vw] md:w-[350px] h-[420px] md:h-[615px] self-start mt-8 md:mt-[50px]",

    square:
      "w-[55vw] md:w-[355px] h-[280px] md:h-[355px] self-center mt-12 md:mt-0",
  };

  return (
    <div
      className={`shrink-0 overflow-hidden bg-gray-100 ${cardStyles[image.type]}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover"
        draggable={false}
      />
    </div>
  );
};

// Main component
const AutoScrollGallery = () => {
  const shouldReduceMotion = useReducedMotion();

  const groups = shouldReduceMotion ? [0] : [0, 1];

  return (
    <section className="relative w-full h-[520px] md:h-[667px] overflow-hidden">

      {/* Bottom dark gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[55%]" />

      {/* Scrolling gallery */}
      <div className="relative z-10 h-full flex items-center overflow-hidden">

        <motion.div
          className="flex w-max h-full"
          animate={
            shouldReduceMotion
              ? { x: 0 }
              : { x: ["0%", "-50%"] }
          }
          transition={{
            duration: 40,
            ease: "linear",
            repeat: shouldReduceMotion ? 0 : Infinity,
            repeatType: "loop",
          }}
        >
          {groups.map((group) => (
            <div
              key={group}
              className="flex h-full w-max items-center gap-8 pr-8"
              aria-hidden={group === 1}
            >
              {galleryImages.map((image) => (
                <GalleryCard key={image.id} image={image} />
              ))}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default AutoScrollGallery;
