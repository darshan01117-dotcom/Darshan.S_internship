/*
import { ChevronRight, Home } from 'lucide-react'
import { primaryNavigationItems } from './navigation.js'

function Navbar({ activePage, onNavigate }) {
  return (
    <section className="space-y-4 border-b border-slate-200 pb-4">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <button
          type="button"
          onClick={() => onNavigate('Dashboard')}
          className="inline-flex items-center gap-1.5 transition hover:text-blue-700"
        >
          <Home className="size-4" />
          <span>Home</span>
        </button>
        <ChevronRight className="size-3.5 text-slate-400" />
        <span aria-current="page" className="font-medium text-slate-800">
          {activePage}
        </span>
      </div>

      <nav className="-mb-4 flex gap-1 overflow-x-auto" aria-label="Page navigation">
        {primaryNavigationItems.map(({ label }) => {
          const active = activePage === label
          return (
            <button
              type="button"
              key={label}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(label)}
              className={`shrink-0 border-b-2 px-3 pb-3 text-sm font-medium transition-colors ${
                active
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
              }`}
            >
              {label}
            </button>
          )
        })}
      </nav>
    </section>
  )
}

export default Navbar
*/

import Profile from "./Profile"

function Navbar({ username }) {
  return (
    <>
      <Profile username={username} />
    </>
  )
}
export default Navbar