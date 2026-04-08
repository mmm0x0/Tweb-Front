import { useEffect, useState } from 'react'
import { Panel } from '../components/common/Panel'
import { ConversationWorkspace } from '../components/chat/ConversationWorkspace'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { messagingService } from '../services/messagingService'
import type { ChatOverview } from '../types/models'

export function MessagesPage() {
  const { user } = useAuth()
  const [chats, setChats] = useState<ChatOverview[]>([])
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  usePageTitle('Messages')

  async function refreshChats() {
    const nextChats = await messagingService.getChats()
    setChats(nextChats)
    setActiveChatId((current) => current ?? nextChats[0]?.chat.id ?? null)
  }

  async function openChat(chatId: string) {
    setActiveChatId(chatId)
    await messagingService.markChatRead(chatId)
    await refreshChats()
  }

  useEffect(() => {
    void refreshChats()
  }, [])

  return (
    <div className="page-stack">
      <Panel eyebrow="Messaging" title="Direct and group conversations">
        <ConversationWorkspace
          activeChatId={activeChatId}
          chats={chats}
          currentUserId={user?.id ?? null}
          onSelectChat={(chatId) => void openChat(chatId)}
          onSendMessage={async (chatId, content) => {
            await messagingService.sendMessage(chatId, { content })
            await refreshChats()
          }}
        />
      </Panel>
    </div>
  )
}
