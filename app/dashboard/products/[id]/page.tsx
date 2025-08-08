"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product-grid";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

async function fetchProduct(id: string) {
  const res = await fetch(`/api/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

async function fetchSuggestions(product: Product) {
  const res = await fetch(
    `/api/suggestions?type=${product.type}&productName=${product.name}`
  );
  if (!res.ok) {
    throw new Error("Failed to fetch suggestions");
  }
  return res.json();
}

export default function ProductPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();

  useEffect(() => {
    async function getProduct() {
      try {
        setLoadingProduct(true);
        const productData = await fetchProduct(params.id as string);
        setProduct(productData);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoadingProduct(false);
      }
    }

    if (params.id) {
      getProduct();
    }
  }, [params.id]);

  useEffect(() => {
    async function getSuggestions() {
      if (!product) return;
      try {
        setLoadingSuggestions(true);
        const suggestionsData = await fetchSuggestions(product);
        setSuggestions(suggestionsData);
        setSuggestionsError(null);
      } catch (err) {
        console.error("Failed to fetch suggestions:", err);
        setSuggestions([]);
        setSuggestionsError("No suggested products available right now.");
      } finally {
        setLoadingSuggestions(false);
      }
    }
    getSuggestions();
  }, [product]);

  if (loadingProduct)
    return (
      <div className="p-6 space-y-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Skeleton className="h-[350px] md:h-[500px] w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-8 w-32" />
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
          <div className="mb-6">
            <Skeleton className="h-7 w-56" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!product) return <div className="p-6">Product not found</div>;

  return (
    <div className="p-6 space-y-12">
      {/* Product details section */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Product image */}
<div className="relative w-full h-48 rounded-xl overflow-hidden">
          <Image
            src={"https://via.assets.so/img.jpg?w=800&h=400&tc=blue&bg=#cecece"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Product info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-lg text-gray-500 mb-2">{product.type}</p>
          <p className="text-3xl font-semibold text-blue-600 mb-6">
            ${product.price}
          </p>
        </div>
      </div>

      {/* Suggestions section */}
      <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
        <h2 className="text-2xl font-bold mb-6">You may also like</h2>
        {loadingSuggestions ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        ) : suggestionsError ? (
          <div className="text-sm text-gray-600 py-4">{suggestionsError}</div>
        ) : suggestions.length === 0 ? (
          <div className="text-sm text-gray-600 py-4">No suggested products right now.</div>
        ) : (
          <ProductGrid products={suggestions} />
        )}
      </div>
    </div>
  );
}
