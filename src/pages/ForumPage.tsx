import { startTransition, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { CategorySidebar, resolveCategorySelection } from '../components/forum/CategorySidebar'
import { PremiumTeaser } from '../components/forum/PremiumTeaser'
import { ThreadComposer } from '../components/forum/ThreadComposer'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { forumService } from '../services/forumService'
import type { ForumDirectory } from '../types/forum'
import { formatDateTime } from '../utils/date'
import { buildCategoryTree } from '../utils/forum'

export function ForumPage() {
  const navigate = useNavigate()
  const { user, isPremium } = useAuth()
  const [directory, setDirectory] = useState<ForumDirectory | null>(null)
  const [searchValue, setSearchValue] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [composerOpen, setComposerOpen] = useState(false)
  const deferredQuery = useDeferredValue(searchValue.trim().toLowerCase())
  usePageTitle('Forum')

  useEffect(() => {
    let active = true

    forumService
      .getDirectory()
      .then((data) => {
        if (!active) {
          return
        }

        setDirectory(data)
        setLoading(false)
      })
      .catch(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const categoryTree = useMemo(
    () => (directory ? buildCategoryTree(directory.categories) : []),
    [directory],
  )

  const activeCategory = directory
    ? resolveCategorySelection(directory.categories, selectedCategoryId)
    : null

  const categoryLookup = useMemo(() => {
    return new Map(directory?.categories.map((category) => [category.id, category]) ?? [])
  }, [directory])

  const visibleThreads =
    directory?.threads.filter((thread) => {
      const matchesCategory = selectedCategoryId
        ? (() => {
            let currentCategory = categoryLookup.get(thread.categoryId) ?? null

            while (currentCategory) {
              if (currentCategory.id === selectedCategoryId) {
                return true
              }

              currentCategory = currentCategory.parentId
                ? categoryLookup.get(currentCategory.parentId) ?? null
                : null
            }

            return false
          })()
        : true
      const matchesSearch = deferredQuery
        ? `${thread.title} ${thread.excerpt} ${thread.tags.join(' ')}`.toLowerCase().includes(deferredQuery)
        : true

      return matchesCategory && matchesSearch
    }) ?? []

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Forum workspace</p>
          <h2>Usable community surface with categories, premium gating and real thread routes</h2>
        </div>
        <div className="page-header__actions">
          <input
            className="search-input"
            onChange={(event) => {
              startTransition(() => {
                setSearchValue(event.target.value)
              })
            }}
            placeholder="Search threads, tags or excerpts"
            value={searchValue}
          />
        </div>
      </section>

      {loading ? <div className="state-panel">Loading forum workspace...</div> : null}

      {directory ? (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <span>Members</span>
              <strong>{directory.stats.members}</strong>
            </div>
            <div className="stat-card">
              <span>Threads</span>
              <strong>{directory.stats.activeThreads}</strong>
            </div>
            <div className="stat-card">
              <span>Premium sections</span>
              <strong>{directory.stats.premiumSections}</strong>
            </div>
            <div className="stat-card">
              <span>Online now</span>
              <strong>{directory.stats.onlineNow}</strong>
            </div>
          </div>

          <div className="forum-layout">
            <Panel eyebrow="Categories" title="Forum navigation">
              <CategorySidebar
                activeCategoryId={selectedCategoryId}
                onSelectCategory={setSelectedCategoryId}
                tree={categoryTree}
              />
            </Panel>

            <div className="page-stack">
              <Panel
                actions={
                  user ? (
                    <button
                      className="button"
                      onClick={() => setComposerOpen((current) => !current)}
                      type="button"
                    >
                      {composerOpen ? 'Hide composer' : 'New thread'}
                    </button>
                  ) : (
                    <Link className="button" to={routes.login}>
                      Sign in to post
                    </Link>
                  )
                }
                eyebrow="Threads"
                title={activeCategory ? activeCategory.title : 'All categories'}
              >
                <div className="page-stack">
                  {activeCategory ? <p>{activeCategory.description}</p> : null}

                  {composerOpen && user ? (
                    <ThreadComposer
                      categories={directory.categories.filter(
                        (category) => isPremium || category.visibility === 'public',
                      )}
                      defaultCategoryId={selectedCategoryId}
                      disabled={user.isBanned}
                      onSubmit={async (payload) => {
                        const threadPage = await forumService.createThread(payload)
                        navigate(routes.forumThread(threadPage.thread.slug))
                      }}
                    />
                  ) : null}

                  {activeCategory?.visibility === 'premium' && !isPremium ? <PremiumTeaser /> : null}

                  <div className="thread-feed">
                    {visibleThreads.map((thread) => (
                      <article className="thread-feed__item" key={thread.id}>
                        <div className="thread-feed__main">
                          <div className="inline-list inline-list--wrap">
                            {thread.isPinned ? <Badge tone="success">Pinned</Badge> : null}
                            {thread.previewLocked ? <Badge tone="warning">Locked</Badge> : null}
                            {thread.isFlagged ? <Badge tone="danger">Flagged</Badge> : null}
                            {thread.tags.map((tag) => (
                              <Badge key={tag}>{tag}</Badge>
                            ))}
                          </div>
                          <h3>
                            <Link to={routes.forumThread(thread.slug)}>{thread.title}</Link>
                          </h3>
                          <p>{thread.excerpt}</p>
                        </div>
                        <div className="thread-feed__meta">
                          <span>{thread.replyCount} replies</span>
                          <span>{thread.viewCount} views</span>
                          <span>{formatDateTime(thread.lastPostAt)}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </Panel>
            </div>

            <div className="page-stack">
              <Panel eyebrow="Trending" title="Most active discussions">
                <div className="list-stack">
                  {directory.trendingThreads.map((thread) => (
                    <article className="list-item" key={thread.id}>
                      <strong>
                        <Link to={routes.forumThread(thread.slug)}>{thread.title}</Link>
                      </strong>
                      <p>{thread.excerpt}</p>
                    </article>
                  ))}
                </div>
              </Panel>
              <Panel eyebrow="Tags" title="Popular search shortcuts">
                <div className="inline-list inline-list--wrap">
                  {directory.featuredTags.map((tag) => (
                    <button
                      className="chip"
                      key={tag}
                      onClick={() => setSearchValue(tag)}
                      type="button"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
