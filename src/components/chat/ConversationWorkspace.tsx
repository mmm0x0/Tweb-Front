import { Badge } from '../common/Badge'
import { PostComposer } from '../forum/PostComposer'
import { UserAvatar } from '../common/UserAvatar'
import type { ChatOverview } from '../../types/models'
import { formatDateTime } from '../../utils/date'

interface ConversationWorkspaceProps {
  activeChatId: string | null
  chats: ChatOverview[]
  currentUserId: string | null
  onSelectChat: (chatId: string) => void
  onSendMessage: (chatId: string, content: string) => Promise<void>
}

export function ConversationWorkspace({
  activeChatId,
  chats,
  currentUserId,
  onSelectChat,
  onSendMessage,
}: ConversationWorkspaceProps) {
  const activeChat = chats.find((chat) => chat.chat.id === activeChatId) ?? chats[0] ?? null

  return (
    <div className="conversation-layout">
      <aside className="conversation-list">
        {chats.map((chat) => (
          <button
            className={`conversation-list__item${activeChat?.chat.id === chat.chat.id ? ' conversation-list__item--active' : ''}`}
            key={chat.chat.id}
            onClick={() => onSelectChat(chat.chat.id)}
            type="button"
          >
            <strong>{chat.chat.name}</strong>
            <div className="inline-list">
              <span>{chat.chat.type}</span>
              {chat.unreadCount > 0 ? <Badge tone="warning">{chat.unreadCount}</Badge> : null}
            </div>
          </button>
        ))}
      </aside>

      {activeChat ? (
        <div className="conversation-panel">
          <header className="conversation-panel__header">
            <div>
              <strong>{activeChat.chat.name}</strong>
              <p>{activeChat.participants.map((participant) => participant.displayName).join(', ')}</p>
            </div>
          </header>

          <div className="conversation-panel__messages">
            {activeChat.messages.map((message) => {
              const author = activeChat.participants.find((participant) => participant.id === message.senderId)
              const isOwn = message.senderId === currentUserId

              return (
                <article
                  className={`bubble${isOwn ? ' bubble--own' : ''}`}
                  key={message.id}
                >
                  <div className="bubble__head">
                    <UserAvatar name={author?.displayName ?? 'Unknown'} tone={author?.avatarTone ?? '#8d9db8'} />
                    <div>
                      <strong>{author?.displayName ?? 'Unknown'}</strong>
                      <p>{formatDateTime(message.createdAt)}</p>
                    </div>
                  </div>
                  <p>{message.content}</p>
                </article>
              )
            })}
          </div>

          <PostComposer
            ctaLabel="Send message"
            onSubmit={(content) => onSendMessage(activeChat.chat.id, content)}
          />
        </div>
      ) : null}
    </div>
  )
}
