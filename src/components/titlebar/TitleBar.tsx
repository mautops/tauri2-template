import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { usePlatform, type AppPlatform } from '@/hooks/use-platform'
import {
  TitleBarLeftActions,
  TitleBarRightActions,
  TitleBarTitle,
} from './TitleBarContent'
import { LinuxTitleBar } from './LinuxTitleBar'

interface TitleBarProps {
  className?: string
  title?: string
  /**
   * Force a specific platform for development/testing.
   * Only works in development builds.
   */
  forcePlatform?: AppPlatform
}

/**
 * Cross-platform title bar component.
 *
 * Window controls (traffic lights / min-max-close buttons) are provided by
 * the native window decorations (decorations: true in each platform config).
 * - **macOS**: native traffic lights overlay the top-left; this bar pads left
 *   to avoid overlapping them.
 * - **Windows**: native title bar provides controls on the right; this bar
 *   renders app actions + title below it.
 * - **Linux**: native decorations provide controls; this bar is toolbar only.
 *
 * Use `forcePlatform` prop in development to test other platform layouts.
 */
export function TitleBar({ className, title, forcePlatform }: TitleBarProps) {
  const { t } = useTranslation()
  const displayTitle =
    title ?? t('titlebar.default', { version: __APP_VERSION__ })
  const detectedPlatform = usePlatform()

  // In development, allow forcing a platform for testing
  const platform =
    import.meta.env.DEV && forcePlatform ? forcePlatform : detectedPlatform

  // Linux uses native decorations, so render just the toolbar
  if (platform === 'linux') {
    return <LinuxTitleBar className={className} title={displayTitle} />
  }

  // Windows: native controls on the right; this bar holds app actions + title
  if (platform === 'windows') {
    return (
      <div
        data-tauri-drag-region
        className={cn(
          'relative flex h-10 w-full shrink-0 items-center justify-between border-b',
          className
        )}
      >
        {/* Left side - Actions */}
        <div className="flex items-center pl-2">
          <TitleBarLeftActions />
        </div>

        {/* Center - Title */}
        <TitleBarTitle title={displayTitle} />

        {/* Right side - Actions */}
        <div className="flex items-center pr-2">
          <TitleBarRightActions />
        </div>
      </div>
    )
  }

  // macOS (default): native traffic lights overlay the top-left;
  // pad left so app actions don't sit under them.
  return (
    <div
      data-tauri-drag-region
      className={cn(
        'relative flex h-10 w-full shrink-0 items-center justify-between border-b',
        className
      )}
    >
      {/* Left side - Actions (padded past native traffic lights) */}
      {/* pl-[76px] ≈ macOS traffic-light cluster width + margin; empirical
          value that tracks OS chrome, not app layout. */}
      <div className="flex items-center pl-[76px]">
        <TitleBarLeftActions />
      </div>

      {/* Center - Title */}
      <TitleBarTitle title={displayTitle} />

      {/* Right side - Actions */}
      <div className="flex items-center pr-2">
        <TitleBarRightActions />
      </div>
    </div>
  )
}
