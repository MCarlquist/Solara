import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { ModeToggle } from "@/components/mode-toggle";
import { SidebarProvider, SidebarInset } from "./components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";
import { MainWindow } from "./components/main-window";
import { Editor } from "./components/editor/editor";

import { useNavigate } from "react-router-dom";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

// Full Page Editor Wrapper
const FullPageEditor = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <XIcon className="size-5" />
          </Button>
          <h2 className="text-lg font-semibold">New Draft</h2>
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button>Save</Button>
        </div>
      </header>
      <main className="flex-1 overflow-auto p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-4xl">
          <Editor />
        </div>
      </main>
    </div>
  );
};

// Detail views for the MainWindow
const FileDetail = () => {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">{id?.replace('-', ' ')}</h1>
      <p className="text-muted-foreground">This is the content for {id}. You can edit this file here.</p>
    </div>
  );
};

const TagDetail = () => {
  const { tag } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Items tagged with #{tag}</h1>
      <p className="text-muted-foreground">Showing all results for the {tag} category.</p>
    </div>
  );
};

// The standard application shell with sidebar
const MainLayout = () => {
  return (
    <SidebarProvider style={
      {
        "--sidebar-width": "40rem",
        "--sidebar-width-icon": "4rem",
      } as React.CSSProperties
    }>
      <div className="flex flex-1">
        <AppSidebar />
        <SidebarInset>
          <div className="absolute top-4 right-4 z-50">
            <ModeToggle />
            {/* TODO: This Mode Toggle should be in settings later on */}
          </div>
          {/* Main Window */}
          <MainWindow>
            <Routes>
              {/* Fallback for when no item is selected */}
              <Route path="/files" element={<div className="p-8 text-muted-foreground">Select a file from the sidebar to view its content.</div>} />
              <Route path="/search" element={<div className="p-8 text-muted-foreground">Search results will appear here.</div>} />
              <Route path="/tags" element={<div className="p-8 text-muted-foreground">Select a tag to see related items.</div>} />

              {/* Detail routes */}
              <Route path="/files/:id" element={<FileDetail />} />
              <Route path="/tags/:tag" element={<TagDetail />} />

              <Route path="/" element={<Navigate to="/files" replace />} />
            </Routes>
          </MainWindow>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};


function App() {
  return (
    <Routes>
      <Route path="/new" element={<FullPageEditor />} />
      <Route path="/:section/new" element={<FullPageEditor />} />
      <Route path="*" element={<MainLayout />} />
    </Routes>
  );
}

export default App;
