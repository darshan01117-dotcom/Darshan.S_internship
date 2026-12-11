import {
  Bell,
  ChevronDown,
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  UserRound,
} from 'lucide-react'
import { Button } from '../ui/button.jsx'
import { Input } from '../ui/input.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu.jsx'

const notifications = [
  { title: 'New user registered', detail: 'Alex Morgan joined your workspace.', time: '5 min ago' },
  { title: 'Order completed', detail: 'Order #ORD-2841 was completed.', time: '1 hour ago' },
  { title: 'Weekly report ready', detail: 'Your analytics report is ready to view.', time: 'Yesterday' },
]

function Topbar({
  onToggleSidebar,
  search,
  onSearchChange,
  onHome,
  onProfile,
  onLogout,
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6">
      <div className="flex shrink-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle sidebar"
          onClick={onToggleSidebar}
          className="text-slate-600 hover:bg-slate-100"
        >
          <Menu className="size-5" />
        </Button>
        <a
          href="#dashboard"
          onClick={(event) => {
            event.preventDefault()
            onHome()
          }}
          className="flex items-center gap-2.5"
          aria-label="MyDashboard home"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
            <LayoutDashboard className="size-5" />
          </span>
          <span className="hidden text-base font-semibold tracking-tight text-slate-900 sm:inline">
            MyDashboard
          </span>
        </a>
      </div>

      <label className="relative mx-auto flex min-w-0 max-w-xl flex-1 items-center">
        <Search className="pointer-events-none absolute left-3 size-4 text-slate-400" />
        <Input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search anything..."
          aria-label="Search dashboard content"
          className="h-9 border-slate-200 bg-slate-50 pl-9 text-sm shadow-none placeholder:text-slate-400 focus-visible:bg-white"
        />
        <kbd className="absolute right-3 hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 md:inline">
          /
        </kbd>
      </label>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger
            className="relative grid size-9 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Notifications"
          >
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-white bg-blue-600" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-4 py-3 text-sm text-slate-900">
                Notifications
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="m-0" />
            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.title}
                className="flex cursor-pointer items-start gap-3 whitespace-normal px-4 py-3 focus:bg-slate-50"
              >
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-blue-600" />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-slate-800">{notification.title}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">{notification.detail}</span>
                  <span className="mt-1 block text-[11px] text-slate-400">{notification.time}</span>
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Open profile menu"
          >
            <span className="grid size-8 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
              D
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-medium leading-4 text-slate-800">Darshan</span>
              <span className="block text-xs leading-4 text-slate-500">Administrator</span>
            </span>
            <ChevronDown className="hidden size-4 text-slate-400 sm:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center gap-2 py-2">
                <CircleUserRound className="size-4 text-slate-500" />
                My account
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer" onClick={onProfile}>
              <UserRound />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer" onClick={onProfile}>
              <Settings />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-red-600 focus:text-red-600"
              onClick={onLogout}
            >
              <LogOut />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

export default Topbar
