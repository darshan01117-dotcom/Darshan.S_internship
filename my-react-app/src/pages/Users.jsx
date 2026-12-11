import { ArrowDownUp, Download, UserPlus } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading.jsx'
import { Button } from '../components/ui/button.jsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card.jsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table.jsx'

const users = [
  { name: 'Olivia Rhye', email: 'olivia@example.com', initials: 'OR', role: 'Admin', joined: 'Mar 12, 2025', status: 'Active', color: 'bg-violet-100 text-violet-700' },
  { name: 'Phoenix Baker', email: 'phoenix@example.com', initials: 'PB', role: 'Customer', joined: 'Mar 10, 2025', status: 'Active', color: 'bg-blue-100 text-blue-700' },
  { name: 'Lana Steiner', email: 'lana@example.com', initials: 'LS', role: 'Customer', joined: 'Mar 08, 2025', status: 'Pending', color: 'bg-amber-100 text-amber-700' },
  { name: 'Demi Wilkinson', email: 'demi@example.com', initials: 'DW', role: 'Editor', joined: 'Mar 04, 2025', status: 'Active', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Candice Wu', email: 'candice@example.com', initials: 'CW', role: 'Customer', joined: 'Mar 01, 2025', status: 'Inactive', color: 'bg-rose-100 text-rose-700' },
]

function Users({ search = '', onNotify }) {
  const query = search.trim().toLowerCase()
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role} ${user.status}`
      .toLowerCase()
      .includes(query),
  )

  function exportUsers() {
    const rows = [
      ['Name', 'Email', 'Role', 'Joined', 'Status'],
      ...filteredUsers.map(({ name, email, role, joined, status }) => [
        name,
        email,
        role,
        joined,
        status,
      ]),
    ]
    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','),
      )
      .join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'mydashboard-users.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHeading
        title="Users"
        description="Manage user access and account activity."
      >
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2 border-slate-200 bg-white text-slate-700"
            onClick={exportUsers}
          >
            <Download className="size-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button
            className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
            onClick={() =>
              onNotify?.('User creation is not connected to a backend yet.')
            }
          >
            <UserPlus className="size-4" />
            Add user
          </Button>
        </div>
      </PageHeading>

      <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
        <CardHeader className="grid-cols-[1fr_auto] items-center justify-between gap-4 border-b border-slate-100">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              All users
            </CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Recently active accounts
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {filteredUsers.length} users
          </span>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="pl-5">
                  <span className="inline-flex items-center gap-1.5">
                    Name
                    <ArrowDownUp className="size-3.5 text-slate-400" />
                  </span>
                </TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="pl-5">
                    <div className="flex items-center gap-3">
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${user.color}`}>
                        {user.initials}
                      </span>
                      <span className="font-medium text-slate-800">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500">{user.email}</TableCell>
                  <TableCell className="text-slate-600">{user.role}</TableCell>
                  <TableCell className="text-slate-500">{user.joined}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : user.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {user.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-28 text-center text-slate-500">
                    No users match “{search}”.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

export default Users
