import { useState } from 'react'
import { Bell, LockKeyhole, UserRound } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading.jsx'
import { Button } from '../components/ui/button.jsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card.jsx'
import { Input } from '../components/ui/input.jsx'

const initialPreferences = {
  productUpdates: true,
  weeklySummary: false,
  securityAlerts: true,
}

function PreferenceToggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
        checked ? 'bg-blue-600' : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block size-5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

function Settings({ search = '', onNotify }) {
  const [preferences, setPreferences] = useState(initialPreferences)
  const [profile, setProfile] = useState({
    name: 'Darshan',
    email: 'darshan@example.com',
  })
  const query = search.trim().toLowerCase()
  const showProfile = !query || 'profile personal information name email'.includes(query)
  const showNotifications =
    !query || 'notifications email preferences weekly report alerts'.includes(query)
  const showSecurity = !query || 'security password two factor authentication'.includes(query)

  function togglePreference(key) {
    setPreferences((current) => ({ ...current, [key]: !current[key] }))
  }

  function saveSettings(event) {
    event.preventDefault()
    onNotify?.('Settings saved for this view.')
  }

  return (
    <form onSubmit={saveSettings}>
      <PageHeading
        title="Settings"
        description="Manage your profile, notifications, and account security."
      >
        <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700">
          Save changes
        </Button>
      </PageHeading>

      <div className="grid gap-6 xl:grid-cols-[220px_minmax(0,1fr)]">
        <nav
          aria-label="Settings sections"
          className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm xl:flex-col xl:self-start"
        >
          {[
            { label: 'Profile', icon: UserRound },
            { label: 'Notifications', icon: Bell },
            { label: 'Security', icon: LockKeyhole },
          ].map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Icon className="size-4 text-slate-400" />
              {label}
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          {showProfile && (
            <Card id="profile" className="scroll-mt-24 border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-900">Profile information</CardTitle>
                <p className="text-sm text-slate-500">Update the personal information on your account.</p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                    Full name
                    <Input
                      value={profile.name}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                      className="border-slate-200 bg-white"
                    />
                  </label>
                  <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                    Email address
                    <Input
                      type="email"
                      value={profile.email}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      className="border-slate-200 bg-white"
                    />
                  </label>
                  <label className="block space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                    Role
                    <Input defaultValue="Administrator" readOnly className="border-slate-200 bg-slate-50 text-slate-500" />
                  </label>
                </div>
              </CardContent>
            </Card>
          )}

          {showNotifications && (
            <Card id="notifications" className="scroll-mt-24 border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-900">Email notifications</CardTitle>
                <p className="text-sm text-slate-500">Choose which updates you’d like to receive.</p>
              </CardHeader>
              <CardContent className="divide-y divide-slate-100">
                {[
                  { key: 'productUpdates', label: 'Product updates', description: 'News about features and improvements.' },
                  { key: 'weeklySummary', label: 'Weekly summary', description: 'A weekly overview of your store activity.' },
                  { key: 'securityAlerts', label: 'Security alerts', description: 'Important notices about your account security.' },
                ].map((preference) => (
                  <div key={preference.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{preference.label}</p>
                      <p className="mt-1 text-xs text-slate-500">{preference.description}</p>
                    </div>
                    <PreferenceToggle
                      checked={preferences[preference.key]}
                      onChange={() => togglePreference(preference.key)}
                      label={preference.label}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {showSecurity && (
            <Card id="security" className="scroll-mt-24 border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-900">Security</CardTitle>
                <p className="text-sm text-slate-500">Manage your password and account protection.</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800">Password</p>
                  <p className="mt-1 text-xs text-slate-500">Last updated more than 90 days ago.</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="border-slate-200 bg-white text-slate-700"
                  onClick={() =>
                    onNotify?.('Password changes require an account backend.')
                  }
                >
                  Change password
                </Button>
              </CardContent>
            </Card>
          )}

          {!showProfile && !showNotifications && !showSecurity && (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No settings match “{search}”.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default Settings
