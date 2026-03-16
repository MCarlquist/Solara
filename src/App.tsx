import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { ModeToggle } from "@/components/mode-toggle";
import { SidebarProvider, SidebarInset } from "./components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";
import { MainWindow } from "./components/main-window";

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


function App() {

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
}

export default App;
