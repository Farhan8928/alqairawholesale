import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { OrderProvider } from './context/OrderContext.jsx'

/**
 * Server render used only at build time by scripts/prerender.mjs, so every app
 * route ships real HTML (headings, products, prices, FAQ) to crawlers that do
 * not run JavaScript — Bing, social previews and most AI answer engines.
 * main.jsx uses createRoot, so the browser re-renders over this; there is no
 * hydration contract to keep in sync.
 */
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <OrderProvider>
          <App />
        </OrderProvider>
      </StaticRouter>
    </React.StrictMode>
  )
}
