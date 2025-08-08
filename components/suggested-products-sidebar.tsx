import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Product } from "@/lib/types";
import Image from "next/image";
import { Button } from "./ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface SuggestedProductsSidebarProps {
  suggestions: Product[];
  onSuggestionClick: (id: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  loading?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
}

export function SuggestedProductsSidebar({
  suggestions,
  onSuggestionClick,
  isOpen,
  onClose,
  loading,
  errorMessage,
  emptyMessage = "No suggested products right now.",
}: SuggestedProductsSidebarProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-white px-4 py-3 shadow-lg">
        {/* Header */}
        <SheetHeader className="pb-3 border-b border-gray-200">
          <SheetTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <span>✨</span> You may also like
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-5rem)] pr-2 mt-4">
          <div className="space-y-4">
            {loading &&
              Array.from({ length: 6 }).map((_, index) => (
                <SidebarProductSkeleton key={index} />
              ))}

            {!loading && errorMessage && (
              <EmptyState message={errorMessage} />
            )}

            {!loading && !errorMessage && Array.isArray(suggestions) && suggestions.length === 0 && (
              <EmptyState message={emptyMessage} />
            )}

            {!loading && !errorMessage && Array.isArray(suggestions) && suggestions.length > 0 &&
              suggestions.map((product) => (
                <SidebarProductCard
                  key={product.id}
                  product={product}
                  onClick={() => onSuggestionClick(product.id)}
                />
              ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

interface SidebarProductCardProps {
  product: Product;
  onClick?: () => void;
}

function SidebarProductCard({ product, onClick }: SidebarProductCardProps) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border border-gray-100">
        <Image
          src={product.image || "https://via.assets.so/img.jpg?w=150&h=150&tc=blue&bg=#cecece"}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-xs text-gray-500">{product.type}</span>
        <h3 className="text-sm font-medium text-gray-900 truncate">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm font-bold text-blue-600">
            ${product.price}
          </span>
          <Button variant="outline" size="sm" className="text-xs px-2">
            View
          </Button>
        </div>
      </div>
    </div>
  );
}

function SidebarProductSkeleton() {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg border border-gray-200">
      <Skeleton className="h-20 w-20 rounded-md" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-40" />
        <div className="flex items-center justify-between mt-1">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-7 w-14 rounded-md" />
        </div>
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center text-sm text-gray-500 py-8">
      <div className="text-2xl mb-2">🛈</div>
      <p>{message}</p>
    </div>
  );
}
