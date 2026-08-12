import { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes.jsx';
import { StoreProvider } from './store/StoreProvider.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <Suspense fallback={null}>
          <RouterProvider router={router} />
        </Suspense>
      </StoreProvider>
    </ErrorBoundary>
  );
}
