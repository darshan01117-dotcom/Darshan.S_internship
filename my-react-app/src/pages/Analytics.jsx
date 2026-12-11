import { ArrowDownRight, ArrowUpRight, BarChart3, MousePointer2, ShoppingBag, UsersRound } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading.jsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card.jsx'

const metrics = [
  { label: 'Visitors', value: '48,290', change: '+18.2%', direction: 'up', icon: UsersRound },
  { label: 'Conversion rate', value: '3.64%', change: '+0.8%', direction: 'up', icon: MousePointer2 },
  { label: 'Orders', value: '1,284', change: '-2.4%', direction: 'down', icon: ShoppingBag },
  { label: 'Avg. order value', value: '$96.40', change: '+6.1%', direction: 'up', icon: BarChart3 },
]

const channels = [
  { name: 'Direct', value: '38%', width: '38%', color: 'bg-blue-600' },
  { name: 'Organic search', value: '27%', width: '27%', color: 'bg-violet-500' },
  { name: 'Social media', value: '21%', width: '21%', color: 'bg-emerald-500' },
  { name: 'Referral', value: '14%', width: '14%', color: 'bg-amber-500' },
]

function Analytics({ search = '' }) {
  const query = search.trim().toLowerCase()
  const filteredMetrics = metrics.filter(({ label, value }) =>
    `${label} ${value}`.toLowerCase().includes(query),
  )
  const filteredChannels = channels.filter(({ name }) =>
    name.toLowerCase().includes(query),
  )

  return (
    <>
      <PageHeading
        title="Analytics"
        description="Understand your performance and customer trends."
      >
        <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
          Last 30 days
        </span>
      </PageHeading>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Analytics metrics">
        {filteredMetrics.map(({ label, value, change, direction, icon: Icon }) => (
          <Card key={label} className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
            <CardHeader className="grid-cols-[1fr_auto] items-center justify-between pb-2">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="size-4" />
              </span>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
              <p className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${direction === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {direction === 'up' ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
                {change}
                <span className="font-normal text-slate-400">vs. previous period</span>
              </p>
            </CardContent>
          </Card>
        ))}
        {filteredMetrics.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No analytics metrics match “{search}”.
          </p>
        )}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
        <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900">Traffic overview</CardTitle>
            <p className="text-sm text-slate-500">Visitors over the last 30 days</p>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-1.5 border-b border-slate-100 pb-0 sm:gap-2">
              {[34, 48, 42, 63, 54, 72, 60, 82, 68, 91, 77, 95, 70, 84, 100, 79, 91, 74, 88, 65, 81, 69, 92, 75, 96, 83, 72, 91, 77, 98].map((height, index) => (
                <div
                  key={index}
                  title={`Day ${index + 1}: ${height * 42} visitors`}
                  className="group flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-sm bg-blue-100 transition-colors group-hover:bg-blue-500"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>May 1</span>
              <span>May 10</span>
              <span>May 20</span>
              <span>May 30</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900">Traffic sources</CardTitle>
            <p className="text-sm text-slate-500">Where your visitors come from</p>
          </CardHeader>
          <CardContent className="space-y-5">
            {filteredChannels.map((channel) => (
              <div key={channel.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-600">{channel.name}</span>
                  <span className="font-medium text-slate-800">{channel.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${channel.color}`} style={{ width: channel.width }} />
                </div>
              </div>
            ))}
            {filteredChannels.length === 0 && (
              <p className="py-5 text-center text-sm text-slate-500">
                No traffic sources match “{search}”.
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </>
  )
}

export default Analytics
