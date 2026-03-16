import * as React from "react"

import { NavLink, useLocation, Routes, Route } from "react-router-dom"
import { NavUser } from "@/components/nav-user"
import { Label } from "@/components/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { InboxIcon, FileIcon, SendIcon, ArchiveXIcon, Trash2Icon, BookOpen, Files, Search, Tags, Heart, PlusIcon } from "lucide-react"
import FilesList from "@/pages/FilesList"
import SearchList from "@/pages/SearchList"
import TagList from "@/pages/TagList"

// This is sample data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Files",
      url: "/files",
      icon: (
        <Files />
      ),
      isActive: true,
    },
    {
      title: "Search",
      url: "/search",
      icon: (
        <Search
        />
      ),
      isActive: false,
    },
    {
      title: "Tags",
      url: "/tags",
      icon: (
        <Tags
        />
      ),
      isActive: false,
    },
    {
      title: "Favorites",
      url: "/favorites",
      icon: (
        <Heart
        />
      ),
      isActive: false,
    },
  ],
}
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const location = useLocation()
  const activeItem = data.navMain.find((item) => location.pathname.startsWith(item.url)) || data.navMain[0]
  const { setOpen } = useSidebar()
  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                className="md:h-8 md:p-0"
                render={<a href="#" />}
              >
                <div className="flex aspect-square size-12 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <BookOpen className="size-6" />
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {data.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      render={<NavLink to={item.url} />}
                      onClick={() => {
                        // Keep the side-panel logic if needed, but navigation is handled by NavLink


                        setOpen(true)
                      }}
                      className="px-2.5 md:px-2 flex justify-center"
                    >
                      {item.icon}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
      </Sidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex sidebar-mini">
        <SidebarHeader className="gap-3.5 border-b p-4">
          <div className="flex w-full items-center justify-between">
            <div className="text-base font-medium text-foreground">
              {activeItem.title}
            </div>
            <Label className="flex items-center gap-2 text-sm">
              <NavLink to={`/new`}>
                <PlusIcon className="shadow-none size-4" />
              </NavLink>
            </Label>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <Routes>
            <Route path="/files/*" element={<FilesList />} />
            <Route path="/search/*" element={<SearchList />} />
            <Route path="/tags/*" element={<TagList />} />
            <Route path="/favorites/*" element={<div className="p-4">No favorites yet.</div>} />
          </Routes>
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  )
}
