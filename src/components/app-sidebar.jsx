import * as React from "react"
import { useLocation, Link } from "react-router"
import { ChevronDown, GalleryVerticalEnd } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { dataSubmenu } from "@/constant/dataSubmenu"
import ReactCountryFlag from "react-country-flag"

export function AppSidebar({
  ...props
}) {
  const location = useLocation()
  const pathname = location.pathname
  
  const isSectionActive = (item) => {
    if (pathname === item.url) return true
    
    if (item.items?.some(subItem => pathname === subItem.url)) return true
    
    if (pathname.startsWith(item.url + '/')) return true
    
    return false
  }

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/">
                <div
                  className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentación MiCa</span>
                  <span className="">v1.0.0</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        {/* <SearchForm /> */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {dataSubmenu.navMain.map((item, index) => {
              const isActive = isSectionActive(item)
              
              return (
                <Collapsible 
                  key={item.title} 
                  defaultOpen={isActive} 
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <div className="flex w-full items-center">
                      <Link 
                        to={item.url} 
                        className={`flex flex-1 items-center gap-2 rounded-md p-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${pathname === item.url ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' : ''}`}
                      >
                        {item.icon && <span>{item.icon}</span>}
                        {item.iso && <ReactCountryFlag countryCode={item.iso} className="emojiFlag rounded-xs" svg />}	
                        <span>{item.title}</span>
                      </Link>
                      
                      {item.items?.length > 0 && (
                        <CollapsibleTrigger className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                          <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                        </CollapsibleTrigger>
                      )}
                    </div>
                    
                    {item.items?.length ? (
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton 
                                asChild 
                                isActive={pathname === subItem.url}
                              >
                                <Link to={subItem.url}>{subItem.title}</Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    ) : null}
                  </SidebarMenuItem>
                </Collapsible>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

