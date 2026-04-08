import { env } from './env'

export const appConfig = {
  productName: env.appName,
  productTagline: 'Premium forum and delivery hub for product communities',
  supportEmail: 'support@vectorboard.io',
  features: {
    enableQuickAccessProfiles: true,
    enableLoaderDownloads: true,
  },
}
