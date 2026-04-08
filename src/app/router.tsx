import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { routes } from '../config/routes'
import { AuthGuard } from '../guards/AuthGuard'
import { GuestOnlyGuard } from '../guards/GuestOnlyGuard'
import { RoleGuard } from '../guards/RoleGuard'
import { SubscriptionGuard } from '../guards/SubscriptionGuard'
import { AccessDeniedPage } from '../pages/AccessDeniedPage'
import { AdminDashboardPage } from '../pages/AdminDashboardPage'
import { ForumPage } from '../pages/ForumPage'
import { HomePage } from '../pages/HomePage'
import { LoaderPage } from '../pages/LoaderPage'
import { LoginPage } from '../pages/LoginPage'
import { MessagesPage } from '../pages/MessagesPage'
import { ModerationPage } from '../pages/ModerationPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { NotificationsPage } from '../pages/NotificationsPage'
import { PremiumHubPage } from '../pages/PremiumHubPage'
import { PricingPage } from '../pages/PricingPage'
import { ProfilePage } from '../pages/ProfilePage'
import { ThreadPage } from '../pages/ThreadPage'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: routes.home, element: <HomePage /> },
      { path: routes.forum, element: <ForumPage /> },
      { path: '/forum/threads/:threadSlug', element: <ThreadPage /> },
      { path: routes.pricing, element: <PricingPage /> },
      {
        path: routes.login,
        element: (
          <GuestOnlyGuard>
            <LoginPage />
          </GuestOnlyGuard>
        ),
      },
      {
        path: routes.messages,
        element: (
          <AuthGuard>
            <MessagesPage />
          </AuthGuard>
        ),
      },
      {
        path: routes.notifications,
        element: (
          <AuthGuard>
            <NotificationsPage />
          </AuthGuard>
        ),
      },
      {
        path: routes.profile,
        element: (
          <AuthGuard>
            <ProfilePage />
          </AuthGuard>
        ),
      },
      {
        path: routes.premium,
        element: (
          <SubscriptionGuard>
            <PremiumHubPage />
          </SubscriptionGuard>
        ),
      },
      {
        path: routes.loader,
        element: (
          <SubscriptionGuard>
            <LoaderPage />
          </SubscriptionGuard>
        ),
      },
      {
        path: routes.moderation,
        element: (
          <RoleGuard roles={['moderator', 'admin']}>
            <ModerationPage />
          </RoleGuard>
        ),
      },
      {
        path: routes.admin,
        element: (
          <RoleGuard roles={['admin']}>
            <AdminDashboardPage />
          </RoleGuard>
        ),
      },
      { path: routes.accessDenied, element: <AccessDeniedPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
