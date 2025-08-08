import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { ProductGrid } from "@/components/product-grid";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { getProducts } from "../api/products/route";

type DashboardSearchParams = Promise<{
  type?: string | string[];
}>;

export default async function Page({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const { type } = await searchParams;
  const products = await getProducts(type as string)
  const typeValue = Array.isArray(type) ? type[0] : type;

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="lg:col-span-3 px-4 lg:px-6">
            <h1 className="my-8 text-2xl font-bold">
              {typeValue ? `Products (${typeValue})` : "Products"}
            </h1>
            <ProductGrid products={products} />
          </div>
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
