import { Component, type ErrorInfo, type ReactNode } from 'react'
import { commands } from '@/lib/tauri-bindings'
import { saveCrashState } from '@/lib/recovery'
import { logger } from '@/lib/logger'
import { i18n } from '@/i18n/config'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
  errorInfo?: ErrorInfo
}

/**
 * Error boundary that saves app state before crashes.
 *
 * Automatically saves crash data to recovery files for debugging.
 * Shows a user-friendly, i18n-aware error message instead of a blank screen.
 *
 * Uses the i18n instance directly (not the useTranslation hook) because
 * class components cannot use React hooks.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    }
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('Application crashed', {
      error: error.message,
      stack: error.stack,
    })

    this.setState({ errorInfo })

    // Report to Rust logging for persistent crash records
    commands.logFrontendError(error.message, error.stack ?? null).catch(() => {
      // Best-effort — don't throw from error boundary
    })

    // Save crash state asynchronously (don't block error UI)
    this.saveCrashData(error, errorInfo)
  }

  private async saveCrashData(error: Error, errorInfo: ErrorInfo) {
    try {
      const appState = {
        url: window.location.href,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
      }

      await saveCrashState(appState, {
        error: error.message,
        stack: error.stack || 'No stack trace available',
        componentStack: errorInfo.componentStack || undefined,
      })
    } catch (saveError) {
      // Don't throw from error boundary - just log
      logger.error('Failed to save crash data', { saveError })
    }
  }

  private handleReload = () => {
    window.location.reload()
  }

  private handleResetAndReload = () => {
    try {
      localStorage.clear()
    } catch {
      // localStorage may be unavailable in some crash scenarios
    }
    window.location.reload()
  }

  override render() {
    if (this.state.hasError) {
      const t = i18n.t.bind(i18n)

      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
          <div className="w-full max-w-md text-center">
            <div className="mb-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <svg
                  className="h-8 w-8 text-destructive"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h1 className="mb-2 text-2xl font-bold text-foreground">
                {t('common.error.crashTitle')}
              </h1>
              <p className="mb-6 text-muted-foreground">
                {t('common.error.crashMessage')}
              </p>
            </div>

            <div className="space-y-3">
              <Button onClick={this.handleReload} className="w-full">
                {t('common.error.reloadApp')}
              </Button>

              <Button
                variant="secondary"
                onClick={this.handleResetAndReload}
                className="w-full"
              >
                {t('common.error.resetAndReload')}
              </Button>
            </div>

            {import.meta.env.DEV && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
                  {t('common.error.errorDetails')}
                </summary>
                <div className="mt-2 rounded-md bg-muted p-3 font-mono text-xs">
                  <div className="mb-1 font-semibold text-destructive">
                    {this.state.error.name}: {this.state.error.message}
                  </div>
                  {this.state.error.stack && (
                    <pre className="overflow-auto whitespace-pre-wrap text-muted-foreground">
                      {this.state.error.stack}
                    </pre>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
