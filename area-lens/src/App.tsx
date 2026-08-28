import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { SavedAreasProvider } from './state/SavedAreasContext';
import { AppShell } from './components/layout/AppShell';
import { PageContainer } from './components/layout/PageContainer';
import { MapHomePage } from './pages/MapHomePage';
import { AreaDetailsPage } from './pages/AreaDetailsPage';
import { ComparePage } from './pages/ComparePage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { SavedPage } from './pages/SavedPage';
import { NotFoundPage } from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <MapHomePage /> },
      { path: 'area/:id', element: <PageContainer><AreaDetailsPage /></PageContainer> },
      { path: 'recommendations', element: <PageContainer><RecommendationsPage /></PageContainer> },
      { path: 'compare', element: <PageContainer><ComparePage /></PageContainer> },
      { path: 'saved', element: <PageContainer><SavedPage /></PageContainer> },
      { path: '*', element: <PageContainer><NotFoundPage /></PageContainer> },
    ],
  },
]);

export default function App() {
  return (
    <SavedAreasProvider>
      <RouterProvider router={router} />
    </SavedAreasProvider>
  );
}
