import {
  ArrowUpRight,
  CreditCard,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  UsersRound,
} from 'lucide-react'
import PageHeading from '../components/layout/PageHeading.jsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card.jsx'

const statistics = [
  {
    title: 'Total Users',
    value: '2,450',
    change: '+12.8%',
    icon: UsersRound,
    iconClass: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Total Sales',
    value: '$12,500',
    change: '+8.2%',
    icon: DollarSign,
    iconClass: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Total Orders',
    value: '850',
    change: '+5.4%',
    icon: ShoppingCart,
    iconClass: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Total Revenue',
    value: '$8,250',
    change: '+10.1%',
    icon: CreditCard,
    iconClass: 'bg-emerald-50 text-emerald-600',
  },
]

const activities = [
  { initials: 'AM', name: 'Alex Morgan', action: 'placed a new order', detail: 'Order #ORD-2841', time: '10 min ago', color: 'bg-violet-100 text-violet-700' },
  { initials: 'JL', name: 'Jamie Lee', action: 'created an account', detail: 'New customer', time: '32 min ago', color: 'bg-blue-100 text-blue-700' },
  { initials: 'SR', name: 'Sam Rivera', action: 'completed a purchase', detail: '$248.00', time: '1 hour ago', color: 'bg-amber-100 text-amber-700' },
  { initials: 'TK', name: 'Taylor Kim', action: 'updated their profile', detail: 'Account update', time: '2 hours ago', color: 'bg-emerald-100 text-emerald-700' },
]

const sales = [
  { month: 'Jan', amount: '$4.2k', height: '38%' },
  { month: 'Feb', amount: '$5.1k', height: '48%' },
  { month: 'Mar', amount: '$4.7k', height: '44%' },
  { month: 'Apr', amount: '$6.3k', height: '59%' },
  { month: 'May', amount: '$5.8k', height: '55%' },
  { month: 'Jun', amount: '$7.1k', height: '67%' },
  { month: 'Jul', amount: '$6.5k', height: '61%' },
  { month: 'Aug', amount: '$8.2k', height: '77%' },
  { month: 'Sep', amount: '$7.6k', height: '72%' },
  { month: 'Oct', amount: '$9.4k', height: '88%' },
  { month: 'Nov', amount: '$8.8k', height: '83%' },
  { month: 'Dec', amount: '$10.6k', height: '100%' },
]

function Dashboard({ search = '' }) {
  const query = search.trim().toLowerCase()
  const visibleStatistics = statistics.filter(({ title, value }) =>
    `${title} ${value}`.toLowerCase().includes(query),
  )
  const visibleActivities = activities.filter((activity) =>
    `${activity.name} ${activity.action} ${activity.detail}`
      .toLowerCase()
      .includes(query),
  )

  return (
    <>
      <PageHeading
        title="Dashboard"
        description="Here’s what’s happening with your store today."
      >
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="size-2 rounded-full bg-emerald-500" />
          Last updated just now
        </div>
      </PageHeading>

      <section
        aria-label="Key statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {visibleStatistics.map(({ title, value, change, icon: Icon, iconClass }) => (
          <Card
            key={title}
            className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80 transition-shadow hover:shadow-md"
          >
            <CardHeader className="grid-cols-[1fr_auto] items-start justify-between gap-2 pb-2">
              <div>
                <p className="text-sm font-medium text-slate-500">{title}</p>
                <CardTitle className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  {value}
                </CardTitle>
              </div>
              <span className={`grid size-10 place-items-center rounded-xl ${iconClass}`}>
                <Icon className="size-5" />
              </span>
            </CardHeader>
            <CardContent className="flex items-center gap-1.5 pt-1 text-xs">
              <TrendingUp className="size-3.5 text-emerald-600" />
              <span className="font-semibold text-emerald-600">{change}</span>
              <span className="text-slate-400">from last month</span>
            </CardContent>
          </Card>
        ))}
        {visibleStatistics.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No dashboard statistics match “{search}”.
          </p>
        )}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)]">
        <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
          <CardHeader className="grid-cols-[1fr_auto] items-start justify-between gap-4">
            <div>
              <CardTitle className="text-base font-semibold text-slate-900">
                Revenue overview
              </CardTitle>
              <p className="mt-1 text-sm text-slate-500">Monthly revenue performance</p>
            </div>
            <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600">
              This year
            </span>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-end gap-3">
              <p className="text-3xl font-semibold tracking-tight text-slate-900">$84,254</p>
              <span className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                <ArrowUpRight className="size-3.5" />
                12.5%
              </span>
            </div>
            <div className="relative h-52 border-b border-l border-slate-100 pl-2">
              <div className="absolute inset-0 flex flex-col justify-between pb-1">
                {[100, 75, 50, 25, 0].map((line) => (
                  <div key={line} className="flex items-center">
                    <span className="w-8 text-[10px] text-slate-400">
                      {line === 100 ? '$10k' : line === 0 ? '$0' : `$${line / 10}k`}
                    </span>
                    <span className="h-px flex-1 border-t border-dashed border-slate-100" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-10 bottom-0 top-0 flex items-end justify-between gap-1 sm:gap-2">
                {sales.map((item, index) => (
                  <div
                    key={item.month}
                    className="group relative flex h-full flex-1 items-end justify-center"
                    title={`${item.month}: ${item.amount}`}
                  >
                    <div
                      className={`w-full max-w-7 rounded-t-md transition-colors ${
                        index === sales.length - 1
                          ? 'bg-blue-600'
                          : 'bg-blue-100 group-hover:bg-blue-300'
                      }`}
                      style={{ height: item.height }}
                    />
                    <span className="absolute -bottom-6 text-[10px] text-slate-400">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900">
              Recent activity
            </CardTitle>
            <p className="text-sm text-slate-500">The latest activity from your store</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {visibleActivities.map((activity) => (
                <div key={activity.name} className="flex items-start gap-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${activity.color}`}>
                    {activity.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-700">
                      <span className="font-medium text-slate-900">{activity.name}</span>{' '}
                      {activity.action}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{activity.detail}</p>
                  </div>
                  <span className="shrink-0 pt-0.5 text-[11px] text-slate-400">
                    {activity.time}
                  </span>
                </div>
              ))}
              {visibleActivities.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-500">
                  No recent activity matches “{search}”.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}

export default Dashboard
