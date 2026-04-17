import { Link, useLocation } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const location = useLocation()
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)]">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-1.5 sm:py-2">
        <h2 className="m-0 flex-shrink-0 text-2xl font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-transparent px-3 py-1.5 text-[var(--sea-ink)] no-underline sm:px-4 sm:py-2"
          >
            Reiduns Gratishaug
          </Link>
        </h2>
        {location.pathname !== '/giBort' && (
          <button className="px-3 py-1.5 text-sm text-[var(--sea-ink-soft)] no-underline transition hover:bg-[var(--link-bg-hover)] hover:text-[var(--sea-ink)] rounded-lg border border-[var(--line)]">
            <Link to="/giBort">Gi Bort</Link>
          </button>
        )}

        {/* <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-2 sm:w-auto sm:flex-nowrap sm:pb-0">
          <div className="ml-auto flex items-center gap-1.5 sm:ml-0 sm:gap-2">
            <ThemeToggle />
          </div> 
        </div> */}
      </nav>
    </header>
  )
}
