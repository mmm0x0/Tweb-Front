import { useEffect, useState } from 'react'
import { Panel } from '../components/common/Panel'
import { usePageTitle } from '../hooks/usePageTitle'
import { subscriptionService } from '../services/subscriptionService'
import type { LoaderAccess } from '../types/models'
import { formatDateTime } from '../utils/date'

export function LoaderPage() {
  const [loaderAccess, setLoaderAccess] = useState<LoaderAccess | null>(null)
  usePageTitle('Loader')

  useEffect(() => {
    let active = true
    subscriptionService.getLoaderAccess().then((data) => {
      if (active) {
        setLoaderAccess(data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="page-stack">
      <Panel eyebrow="Protected download" title="Loader packages">
        {loaderAccess ? (
          <div className="list-stack">
            {loaderAccess.packages.map((item) => (
              <article className="download-card" key={item.id}>
                <div>
                  <h3>
                    {item.name} <span>{item.version}</span>
                  </h3>
                  <p>{item.notes}</p>
                </div>
                <div className="download-card__meta">
                  <span>{item.channel}</span>
                  <span>{item.sizeMb} MB</span>
                  <span>{formatDateTime(item.releasedAt)}</span>
                </div>
                <button className="button" type="button">
                  Download package
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="state-panel">Loading packages...</div>
        )}
      </Panel>
    </div>
  )
}
