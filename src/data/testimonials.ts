export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  feedback: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "CEO",
    company: "TechStart Inc.",
    feedback: "Axniko delivered an exceptional e-commerce platform that exceeded our expectations. Their attention to detail and technical expertise is unmatched. The project was completed on time and within budget.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "CTO",
    company: "HealthCare Solutions",
    feedback: "The mobile app developed by Axniko has revolutionized how we connect with our patients. The user experience is seamless, and the technical implementation is robust. Highly recommended!",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "Founder",
    company: "PropTech Ventures",
    feedback: "Working with Axniko was a game-changer for our real estate platform. They brought innovative solutions to complex problems and delivered a product that our users absolutely love.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200"
  }
];