import { useEffect, useState } from 'react'
import { CategoryManager } from '../components/admin/CategoryManager'
import { Panel } from '../components/common/Panel'
import { usePageTitle } from '../hooks/usePageTitle'
import { adminService } from '../services/adminService'
import type { AdminDashboard, Category } from '../types/models'

export function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  usePageTitle('Admin')

  async function refreshDashboard() {
    const [nextDashboard, nextCategories] = await Promise.all([
      adminService.getDashboard(),
      adminService.getCategories(),
    ])

    setDashboard(nextDashboard)
    setCategories(nextCategories)
  }

  useEffect(() => {
    void refreshDashboard()
  }, [])

  return (
    <div className="page-stack">
      {dashboard ? (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <span>Users</span>
              <strong>{dashboard.stats.users}</strong>
            </div>
            <div className="stat-card">
              <span>Active subscriptions</span>
              <strong>{dashboard.stats.activeSubscriptions}</strong>
            </div>
            <div className="stat-card">
              <span>Premium threads</span>
              <strong>{dashboard.stats.premiumThreads}</strong>
            </div>
            <div className="stat-card">
              <span>Flagged posts</span>
              <strong>{dashboard.stats.flaggedPosts}</strong>
            </div>
          </div>

          <div className="two-column">
            <Panel eyebrow="Users" title="Latest accounts">
              <div className="list-stack">
                {dashboard.recentUsers.map((user) => (
                  <article className="list-item" key={user.id}>
                    <strong>{user.displayName}</strong>
                    <p>{user.role} | {user.email}</p>
                  </article>
                ))}
              </div>
            </Panel>
            <Panel eyebrow="Payments" title="Recent billing activity">
              <div className="list-stack">
                {dashboard.recentPayments.map((payment) => (
                  <article className="list-item" key={payment.id}>
                    <strong>
                      {payment.amount} {payment.currency}
                    </strong>
                    <p>{payment.plan} | {payment.status}</p>
                  </article>
                ))}
              </div>
            </Panel>
          </div>

          <Panel eyebrow="Categories" title="Manage forum structure">
            <CategoryManager
              categories={categories}
              onCreate={async (payload) => {
                await adminService.createCategory(payload)
                await refreshDashboard()
              }}
            />
          </Panel>
        </>
      ) : (
        <div className="state-panel">Loading admin dashboard...</div>
      )}
    </div>
  )
}
