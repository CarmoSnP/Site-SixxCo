import { Navigate, createBrowserRouter } from 'react-router'
import { RootLayout } from '@/views/layouts/root-layout'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('@/views/pages/home')).HomePage }),
      },
      {
        path: 'portfolio/:category?',
        lazy: async () => ({ Component: (await import('@/views/pages/portfolio')).PortfolioPage }),
      },
      {
        path: 'orcamentos',
        lazy: async () => ({ Component: (await import('@/views/pages/budgets')).BudgetsPage }),
      },
      {
        path: 'orcamentos/streamer',
        lazy: async () => ({ Component: (await import('@/views/pages/streamer')).StreamerPage }),
      },
      {
        path: 'streamer',
        element: <Navigate to="/orcamentos/streamer" replace />,
      },
      {
        path: 'projeto/:id',
        lazy: async () => ({ Component: (await import('@/views/pages/project')).ProjectPage }),
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('@/views/pages/not-found')).NotFoundPage }),
      },
    ],
  },
])
