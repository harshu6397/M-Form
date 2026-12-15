import { HardHat, BookOpen, Cpu } from "lucide-react";
import onsiteImage from "@/assets/services/onsite-technical-assistance.webp";
import trainingImage from "@/assets/services/demonstration-training.webp";
import designImage from "@/assets/services/technical-design-planning.webp";

// Services section cards, shown in this order.
export const services = [
  {
    icon: <HardHat size={28} />,
    number: "01",
    title: "On-Site Technical Assistance",
    image: onsiteImage.src,
    imageAlt: "Aluminium formwork panels and prop supports installed on a construction slab",
    description:
      "Our site technicians are hands-on throughout your project lifecycle — guiding your team on component codes, receiving materials, and ensuring the safest, most efficient use of our equipment. From erection and casting to stripping and shifting, we work alongside you to achieve your desired casting cycle.",
  },
  {
    icon: <BookOpen size={28} />,
    number: "02",
    title: "Demonstration & Training",
    image: trainingImage.src,
    imageAlt: "Fully assembled aluminium formwork mock-up structure in a training facility",
    description:
      "We provide dedicated mock-up arrangements for a thorough, hands-on understanding of our system before work begins. Training is conducted at our demonstration facilities or directly at your site, giving every team member the knowledge and confidence to work safely with our equipment.",
  },
  {
    icon: <Cpu size={28} />,
    number: "03",
    title: "Technical Design & Planning",
    image: designImage.src,
    imageAlt: "Organised aluminium formwork panels in a production facility",
    description:
      "On receipt of your GFC drawings, our designers overlay structural and architectural drawings to prepare a precise Shell Plan — eliminating dimensional gaps and freezing all concrete features. Once approved, we proceed with detailed modular and formwork assembly drawings, ensuring complete accuracy before panels reach your site.",
  },
];
