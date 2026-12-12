import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { CurriculumPage } from "./pages/CurriculumPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { RoadmapPage } from "./pages/RoadmapPage";
import { SearchPage } from "./pages/SearchPage";
import { SpecializationDetailPage, SpecializationsPage } from "./pages/SpecializationsPage";
import { TopicDetailPage } from "./pages/TopicDetailPage";

export function createAppQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
        staleTime: 60_000,
      },
    },
  });
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/curriculum" element={<CurriculumPage />} />
        <Route path="/topics/:id" element={<TopicDetailPage />} />
        <Route path="/specializations" element={<SpecializationsPage />} />
        <Route path="/specializations/:id" element={<SpecializationDetailPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

const defaultQueryClient = createAppQueryClient();

export function App() {
  return (
    <QueryClientProvider client={defaultQueryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
