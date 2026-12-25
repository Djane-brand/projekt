export const products = [
  {
    id: 1,
    name: "Perfect Fruit T-Shirt",
    price: 750,
    description: "Volné tričko s ručně malovaným logem Djané.",
    images: [
      "../../public/images/products/mockup1.png",
      "../../public/images/products/mockup1.png",
      "../../public/images/products/mockup1.png",
    ],
    sizes: [
      { size: "S", inStock: true },
      { size: "M", inStock: true },
      { size: "L", inStock: true },
      { size: "XL", inStock: false },
    ],
  },
  {
    id: 2,
    name: "Další produkt",
    price: 890,
    description: "Popis produktu.",
    images: [
      "/images/products/item2-1.jpg",
      "/images/products/item2-2.jpg",
      "/images/products/item2-3.jpg",
    ],
    sizes: [
      { size: "S", inStock: true },
      { size: "M", inStock: true },
      { size: "L", inStock: false },
      { size: "XL", inStock: true },
    ],
  },
];