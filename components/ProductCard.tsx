import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card className="w-full rounded-xl shadow-lg cursor-pointer" onClick={onClick}>
      <CardHeader className="p-0">
        <div className="relative w-full h-48 rounded-t-xl overflow-hidden">
          <Image
         src="https://via.assets.so/img.jpg?w=400&h=350&tc=blue&bg=#cecece"
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>

      <CardContent className="pt-4 px-4">
        <CardTitle className="text-md font-semibold">{product.name}</CardTitle>
        <p className="text-sm text-gray-400">{product.type}</p>
      </CardContent>

      <CardFooter className="flex items-center justify-between px-4 pb-4">
        <span className="text-lg font-semibold">${product.price}</span>
      </CardFooter>
    </Card>
  );
}
