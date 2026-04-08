import { useEffect, useState } from 'react'
import { Panel } from '../components/common/Panel'
import { usePageTitle } from '../hooks/usePageTitle'
import { adminService } from '../services/adminService'
import type { ModerationWorkspace } from '../types/forum'

export function ModerationPage() {
  const [workspace, setWorkspace] = useState<ModerationWorkspace | null>(null)
  usePageTitle('Moderation')

  async function refreshWorkspace() {
    const nextWorkspace = await adminService.getModerationWorkspace()
    setWorkspace(nextWorkspace)
  }

  useEffect(() => {
    void refreshWorkspace()
  }, [])

  return (
    <div className="page-stack">
      {workspace ? (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <span>Flagged threads</span>
              <strong>{workspace.flaggedThreads.length}</strong>
            </div>
            <div className="stat-card">
              <span>Flagged posts</span>
              <strong>{workspace.flaggedPosts.length}</strong>
            </div>
            <div className="stat-card">
              <span>Total bans</span>
              <strong>{workspace.bans.length}</strong>
            </div>
            <div className="stat-card">
              <span>Categories</span>
              <strong>{workspace.categoryCount}</strong>
            </div>
          </div>

          <div className="two-column">
            <Panel eyebrow="Thread queue" title="Flagged topics">
              <div className="list-stack">
                {workspace.flaggedThreads.map((thread) => (
                  <article className="list-item" key={thread.id}>
                    <strong>{thread.title}</strong>
                    <p>{thread.excerpt}</p>
                    <button
                      className="button button--ghost"
                      onClick={async () => {
                        await adminService.resolveThread(thread.id)
                        await refreshWorkspace()
                      }}
                      type="button"
                    >
                      Resolve
                    </button>
                  </article>
                ))}
              </div>
            </Panel>

            <Panel eyebrow="Reply queue" title="Flagged posts">
              <div className="list-stack">
                {workspace.flaggedPosts.map((post) => (
                  <article className="list-item" key={post.id}>
                    <strong>{post.threadId}</strong>
                    <p>{post.content}</p>
                    <div className="inline-list">
                      <button
                        className="button button--ghost"
                        onClick={async () => {
                          await adminService.removePost(post.id)
                          await refreshWorkspace()
                        }}
                        type="button"
                      >
                        Remove post
                      </button>
                      <button
                        className="button"
                        onClick={async () => {
                          await adminService.banUser({
                            targetUserId: post.authorId,
                            reason: 'Flagged abusive content',
                            durationDays: 14,
                          })
                          await refreshWorkspace()
                        }}
                        type="button"
                      >
                        Ban author
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </Panel>
          </div>

          <Panel eyebrow="Bans" title="Recent moderation actions">
            <div className="list-stack">
              {workspace.bans.length > 0 ? (
                workspace.bans.map((ban) => (
                  <article className="list-item" key={ban.id}>
                    <strong>{ban.userId}</strong>
                    <p>{ban.reason}</p>
                  </article>
                ))
              ) : (
                <div className="state-panel">No bans issued in this session.</div>
              )}
            </div>
          </Panel>
        </>
      ) : (
        <div className="state-panel">Loading moderation data...</div>
      )}
    </div>
  )
}
