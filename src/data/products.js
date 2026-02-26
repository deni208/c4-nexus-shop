import bag1 from "../assets/bags/bag1.jpg";
import bag2 from "../assets/bags/bag2.jpg";
import bag3 from "../assets/bags/bag3.jpg";
import bag4 from "../assets/bags/bag4.jpg";

import shoe1 from "../assets/shoes/shoe1.jpg";
import shoe2 from "../assets/shoes/shoe2.png";
import shoe3 from "../assets/shoes/shoe3.jpg";
import shoe4 from "../assets/shoes/shoe4.jpg";

export const products = [

  // real bags
  {
    id: "bag-real-1",
    category: "bags",
    name: "Leather Sky Blue Bag",
    description: "Premium leather tote bag.",
    price: 180,
    discountPrice: 145,
    color: "blue",
    rating: 4.6,
    image: bag1,
  },
  {
    id: "bag-real-2",
    category: "bags",
    name: "Leather Red Bag",
    description: "Perfect for weekend travel.",
    price: 140,
    discountPrice: null,
    color: "red",
    rating: 4.4,
    image: bag2,
  },
  {
    id: "bag-real-3",
    category: "bags",
    name: "Leather Pink Bag",
    description: "Compact everyday bag.",
    price: 95,
    discountPrice: 75,
    color: "red",
    rating: 4.7,
    image: bag3,
  },
  {
    id: "bag-real-4",
    category: "bags",
    name: "Dark Blue Bag",
    description: "Professional laptop bag.",
    price: 210,
    discountPrice: null,
    color: "blue",
    rating: 4.8,
    image: bag4,
  },

  // real shoes
  {
    id: "shoe-real-1",
    category: "shoes",
    name: "Elegant White Heels",
    description: "Lightweight running shoes.",
    price: 140,
    discountPrice: 110,
    color: "white",
    rating: 4.8,
    image: shoe1,
  },
  {
    id: "shoe-real-2",
    category: "shoes",
    name: "Pearl Heels",
    description: "Minimal everyday sneakers.",
    price: 110,
    discountPrice: null,
    color: "white",
    rating: 4.5,
    image: shoe2,
  },
  {
    id: "shoe-real-3",
    category: "shoes",
    name: "Classic Black Heels",
    description: "Comfortable daily trainers.",
    price: 125,
    discountPrice: 99,
    color: "black",
    rating: 4.6,
    image: shoe3,
  },
  {
    id: "shoe-real-4",
    category: "shoes",
    name: "Shiny Gem Heels",
    description: "Sport sneakers for everyday wear.",
    price: 135,
    discountPrice: null,
    color: "white",
    rating: 4.4,
    image: shoe4,
  },

  // random
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `bag-${i}`,
    category: "bags",
    name: `Designer Bag ${i + 1}`,
    description: "Luxury designer bag.",
    price: 150 + i * 5,
    discountPrice: i % 2 === 0 ? 120 + i * 4 : null,
    color: ["black", "beige", "red"][i % 3],
    rating: 4 + (i % 5) * 0.2,
    image: `https://picsum.photos/400/500?random=${i}`,
  })),

  ...Array.from({ length: 20 }, (_, i) => ({
    id: `shoe-${i}`,
    category: "shoes",
    name: `Premium Shoe ${i + 1}`,
    description: "High-quality premium shoes.",
    price: 130 + i * 6,
    discountPrice: i % 2 === 0 ? 100 + i * 5 : null,
    color: ["black", "white", "blue"][i % 3],
    rating: 4 + (i % 5) * 0.2,
    image: `https://picsum.photos/400/500?random=${50 + i}`,
  })),
];