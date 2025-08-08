'use client'
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { useSidebar } from "@/contexts/sidebar-context"

export function SiteHeader({ hideButton }: { hideButton?: boolean }) {
  const { setIsSidebarOpen } = useSidebar()

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex justify-between w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        {!hideButton && (
          <Button onClick={() => setIsSidebarOpen(true)}>Suggested Products</Button>
        )}
      </div>
    </header>
  )
}
