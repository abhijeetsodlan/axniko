export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
    techStack: ["React", "Node.js", "PostgreSQL", "Stripe"],
    image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    title: "Healthcare Mobile App",
    description: "Cross-platform mobile application for patient management and telemedicine consultations.",
    techStack: ["React Native", "Firebase", "TypeScript", "Redux"],
    image: "https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    title: "Real Estate Platform",
    description: "Modern web platform for property listings with advanced search and virtual tours.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    title: "Financial Dashboard",
    description: "Analytics dashboard for financial data visualization and reporting with real-time updates.",
    techStack: ["Vue.js", "D3.js", "Express", "MongoDB"],
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 5,
    title: "Social Media App",
    description: "Full-featured social networking platform with real-time messaging and content sharing.",
    techStack: ["React", "Socket.io", "Node.js", "AWS"],
    image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 6,
    title: "Learning Management System",
    description: "Educational platform with course management, video streaming, and progress tracking.",
    techStack: ["React", "Laravel", "MySQL", "Redis"],
    image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];