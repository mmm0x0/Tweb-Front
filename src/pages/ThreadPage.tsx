import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { PostComposer } from '../components/forum/PostComposer'
import { PostTree } from '../components/forum/PostTree'
import { PremiumTeaser } from '../components/forum/PremiumTeaser'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { forumService } from '../services/forumService'
import type { ThreadPageData } from '../types/forum'
import { formatDateTime } from '../utils/date'
import { buildPostTree } from '../utils/forum'

export function ThreadPage() {
  const { threadSlug } = useParams()
  const { user } = useAuth()
  const [threadPage, setThreadPage] = useState<ThreadPageData | null>(null)
  usePageTitle('Thread')

  async function refreshThread() {
    if (!threadSlug) {
      return
    }

    const data = await forumService.getThreadBySlug(threadSlug)
    setThreadPage(data)
  }

  useEffect(() => {
    void refreshThread()
  }, [threadSlug])

  if (!threadPage) {
    return <div className="state-panel">Loading thread...</div>
  }

  const postTree = buildPostTree(threadPage.posts)

  return (
    <div className="page-stack">
      <Panel eyebrow={threadPage.category.title} title={threadPage.thread.title}>
        <div className="page-stack">
          <div className="inline-list inline-list--wrap">
            {threadPage.thread.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
            {threadPage.thread.isPinned ? <Badge tone="success">Pinned</Badge> : null}
            {threadPage.thread.previewLocked ? <Badge tone="warning">Premium only</Badge> : null}
          </div>
          <p>{threadPage.thread.excerpt}</p>
          <div className="inline-list inline-list--wrap">
            <span>{threadPage.thread.replyCount} replies</span>
            <span>{threadPage.thread.viewCount} views</span>
            <span>Updated {formatDateTime(threadPage.thread.updatedAt)}</span>
            <Link className="ghost-link" to={routes.forum}>
              Back to forum
            </Link>
          </div>
        </div>
      </Panel>

      {threadPage.thread.previewLocked ? (
        <PremiumTeaser />
      ) : (
        <>
          <Panel eyebrow="Discussion" title="Nested replies">
            <PostTree
              currentUserId={user?.id ?? null}
              nodes={postTree}
              onReply={async (parentPostId, content) => {
                await forumService.createPost(threadPage.thread.id, {
                  content,
                  parentPostId,
                })
                await refreshThread()
              }}
              participants={threadPage.participants}
            />
          </Panel>

          {user ? (
            <PostComposer
              disabled={user.isBanned}
              ctaLabel="Add reply"
              onSubmit={async (content) => {
                await forumService.createPost(threadPage.thread.id, {
                  content,
                  parentPostId: null,
                })
                await refreshThread()
              }}
            />
          ) : (
            <Panel eyebrow="Join the thread" title="Sign in to reply">
              <Link className="button" to={routes.login}>
                Sign in
              </Link>
            </Panel>
          )}
        </>
      )}

      <Panel eyebrow="Related" title="Threads from the same category">
        <div className="list-stack">
          {threadPage.relatedThreads.map((thread) => (
            <article className="list-item" key={thread.id}>
              <strong>
                <Link to={routes.forumThread(thread.slug)}>{thread.title}</Link>
              </strong>
              <p>{thread.excerpt}</p>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  )
}
