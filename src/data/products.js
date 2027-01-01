// Velikosti, které má většina produktů
const defaultSizes = [
  { size: "S", inStock: true },
  { size: "M", inStock: true },
  { size: "L", inStock: true },
  { size: "XL", inStock: false },
];

// Dočasná fotka, dokud nebudou skutečné
const mockup = "/images/products/mockup1.png";

export const products = [
  {
    id: 1,
    name: "Perfect Fruit T-Shirt",
    price: 750,
    description: "Volné tričko s ručně malovaným logem Djané.",
    images: [mockup, mockup, mockup],
    sizes: defaultSizes,
  },
  { id: 2, name: "Název produktu 2", price: 750, description: "Popis produktu.", images: [mockup, mockup, mockup], sizes: defaultSizes },
  { id: 3, name: "Název produktu 3", price: 750, description: "Popis produktu.", images: [mockup, mockup, mockup], sizes: defaultSizes },
  { id: 4, name: "Název produktu 4", price: 750, description: "Popis produktu.", images: [mockup, mockup, mockup], sizes: defaultSizes },
  { id: 5, name: "Název produktu 5", price: 750, description: "Popis produktu.", images: [mockup, mockup, mockup], sizes: defaultSizes },
  { id: 6, name: "Název produktu 6", price: 750, description: "Popis produktu.", images: [mockup, mockup, mockup], sizes: defaultSizes },
];

// Z čísla 750 udělá text "750,00 Kč"
export function formatPrice(price) {
  return price.toLocaleString("cs-CZ", { minimumFractionDigits: 2, useGrouping: false }) + " Kč";
}