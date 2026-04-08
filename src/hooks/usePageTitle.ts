import { useEffect } from 'react'
import { appConfig } from '../config/appConfig'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${appConfig.productName}`
  }, [title])
}
