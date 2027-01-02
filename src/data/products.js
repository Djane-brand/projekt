// Vytvoří velikosti S–XL; ty vyjmenované v závorce nebudou skladem
function sizesWithout(...missing) {
  return ["S", "M", "L", "XL"].map((size) => ({ size, inStock: !missing.includes(size) }));
}

// Dočasná fotka, dokud nebudou skutečné
const mockup = "/images/products/mockup1.png";
const images = [mockup, mockup, mockup];

export const products = [
  { id: 1, name: "Perfect Fruit T-Shirt", price: 750, description: "Volné tričko s ručně malovaným logem Djané.", images, sizes: sizesWithout("XL") },
  { id: 2, name: "Název produktu 2", price: 750, description: "Popis produktu.", images, sizes: sizesWithout() },
  { id: 3, name: "Název produktu 3", price: 750, description: "Popis produktu.", images, sizes: sizesWithout("S") },
  { id: 4, name: "Název produktu 4", price: 750, description: "Popis produktu.", images, sizes: sizesWithout() },
  { id: 5, name: "Název produktu 5", price: 750, description: "Popis produktu.", images, sizes: sizesWithout() },
  { id: 6, name: "Název produktu 6", price: 750, description: "Popis produktu.", images, sizes: sizesWithout() },
];

// Z čísla 750 udělá text "750,00 Kč"
export function formatPrice(price) {
  return price.toLocaleString("cs-CZ", { minimumFractionDigits: 2, useGrouping: false }) + " Kč";
}