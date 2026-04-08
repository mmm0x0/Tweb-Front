import { localHub } from '../data/localHub'
import type { ProfileSummary } from '../types/models'

export const profileService = {
  getMyProfile() {
    return localHub.profile.getMine() as Promise<ProfileSummary>
  },
}
