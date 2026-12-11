import {
  BarChart3,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  Users,
} from 'lucide-react'

export const navigationItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Users', icon: Users },
  { label: 'Products', icon: ShoppingBag },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

export const primaryNavigationItems = navigationItems.filter(
  ({ label }) => label !== 'Settings',
)
