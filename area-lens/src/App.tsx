import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { SavedAreasProvider } from './state/SavedAreasContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { AreaDetailsPage } from './pages/AreaDetailsPage';
import { ComparePage } from './pages/ComparePage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { SavedPage } from './pages/SavedPage';
import { NotFoundPage } from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'explore', element: <ExplorePage /> },
      { path: 'area/:id', element: <AreaDetailsPage /> },
      { path: 'compare', element: <ComparePage /> },
      { path: 'recommendations', element: <RecommendationsPage /> },
      { path: 'saved', element: <SavedPage /> },
      { path: '*', element: <NotFoundPage /> },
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
