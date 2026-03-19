import tour1 from "./images/tour-1.jpeg";
import tour2 from "./images/tour-2.jpeg";
import tour3 from "./images/tour-3.jpeg";
import tour4 from "./images/tour-4.jpeg";
import tour5 from "./images/tour-5.jpeg";
import tour6 from "./images/tour-6.jpeg";

export const pageLinks = [
  { id: 1, href: "#home", text: "home" },
  { id: 2, href: "#about", text: "about" },
  { id: 3, href: "#services", text: "services" },
  { id: 4, href: "#tours", text: "tours" },
];

export const socialLinks = [
  {
    id: 1,
    href: "https://www.facebook.com/profile.php?id=61565053935235",
    icon: "fab fa-facebook",
  },
  { id: 2, href: "https://x.com/Bheka_Nyoni", icon: "fa-brands fa-x-twitter" },
  {
    id: 3,
    href: "https://github.com/Bheka-Nyoni",
    icon: "fa-brands fa-github",
  },
  {
    id: 4,
    href: "https://www.linkedin.com/in/nyoni-bheka/",
    icon: "fa-brands fa-linkedin",
  },
  { id: 5, href: "https://bheka.free.nf/", icon: "fab fa-squarespace" },
];

export const services = [
  {
    id: 1,
    icons: "fas fa-wallet fa-fw",
    title: "saving money",
    text: "Experience premium adventures without breaking the bank. We offer unbeatable prices for unforgettable journeys.",
  },
  {
    id: 2,
    icons: "fas fa-tree fa-fw",
    title: "endless hiking",
    text: "Explore breathtaking trails and hidden paths. Our expertly curated routes are designed to awaken your inner explorer.",
  },
  {
    id: 3,
    icons: "fas fa-socks fa-fw",
    title: "amazing comfort",
    text: "Rest easy after a thrilling day out. We guarantee top-tier accommodations so you always wake up refreshed and ready.",
  },
];

export const tours = [
  {
    id: 1,
    img: tour1,
    date: "August 26th, 2026",
    title: "Tibet Adventure",
    text: "Breathe in the crisp mountain air as you traverse the awe-inspiring landscapes of the Himalayas. Discover ancient monasteries, vibrant local cultures, and the spiritual heart of the 'Roof of the World' on this unforgettable high-altitude trek.",
    location: "China",
    duration: "6 days",
    price: 2100,
  },
  {
    id: 2,
    img: tour2,
    date: "October 11th, 2026",
    title: "Best of Java",
    text: "Journey through the emerald heart of Indonesia. From the magnificent sunrise over Mount Bromo to the ancient, intricate stupas of Borobudur, this expedition perfectly blends thrilling volcanic hikes with deep cultural immersion.",
    location: "Indonesia",
    duration: "11 days",
    price: 1400,
  },
  {
    id: 3,
    img: tour3,
    date: "April 15th, 2026",
    title: "Explore Hong Kong",
    text: "Dive into a mesmerizing world where towering neon skyscrapers meet lush mountain peaks. Cruise Victoria Harbour, sample world-class street food, and experience the electric pulse of a city that never sleeps.",
    location: "Hong Kong",
    duration: "8 days",
    price: 5000,
  },
  {
    id: 4,
    img: tour4,
    date: "September 15th, 2026",
    title: "Explore Wildlife",
    text: "Experience the ultimate safari in the untamed heart of the savanna. Track the legendary Big Five, sleep under a canopy of Southern stars, and witness the raw, breathtaking majesty of nature in one of the world's premier wildlife destinations.",
    location: "South Africa",
    duration: "10 days",
    price: 3000,
  },
  {
    id: 5,
    img: tour5,
    date: "November 15th, 2026",
    title: "The Beauty of Equus Quagga",
    text: "Follow the thundering hooves of the great plains zebra across the vast Serengeti. This short but spectacular safari puts you front and center for one of nature's most stunning displays of wildlife and survival.",
    location: "Tanzania",
    duration: "2 days",
    price: 3100,
  },
  {
    id: 6,
    img: tour6,
    date: "December 15th, 2026",
    title: "Greatness of the Taj Mahal",
    text: "Step back in time and witness the ultimate monument to love. Marvel at the intricate marble architecture as it glows in the morning sun, and immerse yourself in the rich, vibrant history of India's most iconic masterpiece.",
    location: "India",
    duration: "4 days",
    price: 7000,
  },
];