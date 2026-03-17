import tour1 from './images/tour-1.jpeg'
import tour2 from './images/tour-2.jpeg'
import tour3 from './images/tour-3.jpeg'
import tour4 from './images/tour-4.jpeg'
import tour5 from './images/tour-5.jpeg'
import tour6 from './images/tour-6.jpeg'

export const pageLinks = [
  { id: 1, href: "#home", text: "home" },
  { id: 2, href: "#about", text: "about" },
  { id: 3, href: "#services", text: "services" },
  { id: 4, href: "#tours", text: "tours" },
];

export const socialLinks = [
  { id: 1, href: "https://www.facebook.com", icon: "fab fa-facebook" },
  { id: 2, href: "https://www.twitter.com", icon: "fab fa-twitter" },
  { id: 3, href: "https://bheka.free.nf/", icon: "fab fa-squarespace" },
];

export const services = [
  { id: 1, 
    icons: "fas fa-wallet fa-fw", 
    title: "saving money", 
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia." 
},
  { id: 2, 
    icons: "fas fa-tree fa-fw", 
    title: "endless hiking", 
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia." 
},
  { id: 3, 
    icons: "fas fa-socks fa-fw", 
    title: "amazing comfort", 
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia." 
},
];

export const tours = [
  {
    id: 1,
    img: tour1,
    date: "august 26th, 2026",
    title: "Tibet Adventure",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "china",
    duration: "6 days",
    price: 2100,
  },
  {
    id: 2,
    img: tour2,
    date: "october 11th, 2026",
    title: "best of java",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "indonesia",
    duration: "11 days",
    price: 1400,
  },
  {
    id: 3,
    img: tour3,
    date: "April 15th, 2026",
    title: "explore hong kong",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "hong kong",
    duration: "8 days",
    price: 5000,
  },
  {
    id: 4,
    img: tour4,
    date: "september 15th, 2026",
    title: "Explore Wild Life",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "South Africa",
    duration: "10 days",
    price: 3000,
  },
  {
    id: 5,
    img: tour5,
    date: "November 15th, 2026",
    title: "The beauty of Equus quagga",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "Tanzania",
    duration: "2 days",
    price: 3100,
  },
  {
    id: 6,
    img: tour6,
    date: "December 15th, 2026",
    title: "Explore the Greatness of Taj Mahal",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "India",
    duration: "4 days",
    price: 7000,
  },
];