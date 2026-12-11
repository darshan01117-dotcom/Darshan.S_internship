import { LogOut, X } from 'lucide-react'
import { navigationItems } from './navigation.js'

function Sidebar({
  activePage,
  collapsed,
  mobileOpen,
  onNavigate,
  onClose,
  onLogout,
}) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-x-0 bottom-0 top-16 z-30 bg-slate-950/35 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        aria-label="Main sidebar"
        className={`fixed bottom-0 left-0 top-16 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-[width,transform] duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-[76px]' : 'lg:w-64'}`}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-6 lg:hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main menu
          </p>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className={`hidden px-5 pb-3 pt-6 lg:block ${collapsed ? 'lg:px-0 lg:text-center' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {collapsed ? <span className="sr-only">Main menu</span> : 'Main menu'}
            {collapsed && <span aria-hidden="true">•••</span>}
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3" aria-label="Main menu">
          {navigationItems.map(({ label, icon: Icon }) => {
            const active = activePage === label
            return (
              <button
                type="button"
                key={label}
                title={collapsed ? label : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(label)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                } ${collapsed ? 'lg:justify-center lg:px-0' : ''}`}
              >
                <Icon className={`size-[18px] shrink-0 ${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span className={collapsed ? 'lg:sr-only' : ''}>{label}</span>
                {active && !collapsed && (
                  <span className="ml-auto size-1.5 rounded-full bg-blue-600" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <button
            type="button"
            title={collapsed ? 'Logout' : undefined}
            onClick={onLogout}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600 ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <LogOut className="size-[18px] shrink-0" />
            <span className={collapsed ? 'lg:sr-only' : ''}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
