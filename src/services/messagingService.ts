import { localHub } from '../data/localHub'
import type { ChatOverview } from '../types/models'
import type { MessageCreateInput, MutationResult } from '../types/forum'

export const messagingService = {
  getChats() {
    return localHub.messages.getChats() as Promise<ChatOverview[]>
  },
  sendMessage(chatId: string, payload: Omit<MessageCreateInput, 'chatId'>) {
    return localHub.messages.send(chatId, payload)
  },
  markChatRead(chatId: string) {
    return localHub.messages.markRead(chatId) as Promise<MutationResult>
  },
}
