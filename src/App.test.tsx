import { render, screen, waitFor } from '@/test/test-utils'
import { describe, it, expect } from 'vitest'
import App from './App'

// Tauri bindings are mocked globally in src/test/setup.ts

describe('App', () => {
  it('renders main window layout', async () => {
    render(<App />)
    // Wait for SplashScreen transition (600ms delay + async init), then verify MainWindow
    await waitFor(
      () => {
        expect(
          screen.getByText(`Tauri App v${__APP_VERSION__}`)
        ).toBeInTheDocument()
      },
      { timeout: 2000 }
    )
  })

  // Window controls (traffic lights / min-max-close) are now provided by the
  // native OS window decorations, not custom-drawn components, so they cannot
  // be asserted in jsdom. Instead verify the title bar container exists with
  // a tauri drag region and that the app-side toolbar (sidebar toggle) renders.
  it('renders title bar with drag region and toolbar actions', async () => {
    render(<App />)
    await waitFor(
      () => {
        const dragRegion = document.querySelector('[data-tauri-drag-region]')
        expect(dragRegion).not.toBeNull()

        // TitleBarLeftActions renders the sidebar toggle button
        const toggleButton = screen.getByRole('button', {
          name: /left sidebar/i,
        })
        expect(toggleButton).toBeInTheDocument()
      },
      { timeout: 2000 }
    )
  })
})
