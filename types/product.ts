export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "pouch" | "keychain" | "custom";
  inStock: boolean;
  image: string;
  emoji: string;
  gradientFrom: string;
  gradientTo: string;
  tags?: string[];
}
