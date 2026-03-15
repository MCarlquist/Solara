import { useState } from "react";
import { ModeToggle } from "@/components/mode-toggle";
import { SidebarProvider } from "./components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";


function App() {

  return (
    <SidebarProvider style={
      {
        "--sidebar-width": "40rem",
        "--sidebar-width-icon": "4rem",
      } as React.CSSProperties
    }>
      <main className="">
        <div className="absolute top-4 right-4">
          <ModeToggle />
          {/* TODO: This Mode Toggle should be in settings later on */}
        </div>
        {/* Sidebar */}
        <AppSidebar />
        {/* Main Window */}
      </main>
    </SidebarProvider>
  );
}

export default App;
