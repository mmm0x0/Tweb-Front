import { useState } from 'react'
import { Badge } from '../common/Badge'
import { UserAvatar } from '../common/UserAvatar'
import { PostComposer } from './PostComposer'
import type { PostTreeNode } from '../../utils/forum'
import type { SessionUser } from '../../types/models'
import { formatDateTime } from '../../utils/date'

interface PostTreeProps {
  currentUserId: string | null
  nodes: PostTreeNode[]
  participants: SessionUser[]
  onReply: (parentPostId: string | null, content: string) => Promise<void>
}

interface PostNodeProps extends Omit<PostTreeProps, 'nodes'> {
  depth?: number
  node: PostTreeNode
}

function PostNode({
  currentUserId,
  depth = 0,
  node,
  onReply,
  participants,
}: PostNodeProps) {
  const [replyOpen, setReplyOpen] = useState(false)
  const author = participants.find((participant) => participant.id === node.authorId)
  const isOwn = node.authorId === currentUserId

  return (
    <article className="post-card" style={{ marginLeft: `${depth * 18}px` }}>
      <header className="post-card__header">
        <div className="post-card__author">
          <UserAvatar name={author?.displayName ?? 'Unknown'} tone={author?.avatarTone ?? '#8897b3'} />
          <div>
            <strong>{author?.displayName ?? 'Unknown user'}</strong>
            <p>{formatDateTime(node.createdAt)}</p>
          </div>
        </div>
        <div className="inline-list">
          {node.isSolution ? <Badge tone="success">Solution</Badge> : null}
          {node.isFlagged ? <Badge tone="warning">Flagged</Badge> : null}
          {isOwn ? <Badge>Author</Badge> : null}
        </div>
      </header>
      <p>{node.content}</p>
      {currentUserId ? (
        <div className="inline-list">
          <button
            className="ghost-link"
            onClick={() => setReplyOpen((current) => !current)}
            type="button"
          >
            {replyOpen ? 'Close reply' : 'Reply'}
          </button>
        </div>
      ) : null}

      {replyOpen && currentUserId ? (
        <PostComposer
          ctaLabel="Post reply"
          onSubmit={async (content) => {
            await onReply(node.id, content)
            setReplyOpen(false)
          }}
        />
      ) : null}

      {node.children.length > 0 ? (
        <div className="post-tree">
          {node.children.map((child) => (
            <PostNode
              currentUserId={currentUserId}
              depth={depth + 1}
              key={child.id}
              node={child}
              onReply={onReply}
              participants={participants}
            />
          ))}
        </div>
      ) : null}
    </article>
  )
}

export function PostTree({ currentUserId, nodes, onReply, participants }: PostTreeProps) {
  return (
    <div className="post-tree">
      {nodes.map((node) => (
        <PostNode
          currentUserId={currentUserId}
          key={node.id}
          node={node}
          onReply={onReply}
          participants={participants}
        />
      ))}
    </div>
  )
}
