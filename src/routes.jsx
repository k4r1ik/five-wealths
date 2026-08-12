import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell.jsx';
import { ErrorBoundary } from '@/components/ErrorBoundary.jsx';

const ConsolePage = lazy(() => import('@/features/console/ConsolePage.jsx'));
const AssessmentPage = lazy(() => import('@/features/assessment/AssessmentPage.jsx'));
const LearnPage = lazy(() => import('@/features/learn/LearnPage.jsx'));
const PracticePage = lazy(() => import('@/features/practice/PracticePage.jsx'));
const ReviewPage = lazy(() => import('@/features/review/ReviewPage.jsx'));
const NotFound = lazy(() => import('@/pages/NotFound.jsx'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: (
      <ErrorBoundary>
        <NotFound />
      </ErrorBoundary>
    ),
    children: [
      { index: true, element: <ConsolePage /> },
      { path: 'assess', element: <AssessmentPage /> },
      { path: 'learn', element: <Navigate to="/learn/time" replace /> },
      { path: 'learn/:channelId', element: <LearnPage /> },
      { path: 'practice', element: <Navigate to="/practice/moments" replace /> },
      { path: 'practice/:slug', element: <PracticePage /> },
      { path: 'review', element: <ReviewPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
