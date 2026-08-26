import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Moon, Sun, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/features/auth/AuthContext'
import { useUIStore } from '@/store/uiStore'
import { Button, Input, Card, CardHeader, CardTitle, Avatar } from '@/components/ui'

const profileSchema = z.object({
  name:  z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
})

type ProfileValues = z.infer<typeof profileSchema>

export function SettingsPage() {
  const { user } = useAuth()
  const { isDarkMode, toggleDarkMode } = useUIStore()
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<ProfileValues>({ resolver: zodResolver(profileSchema) })

  useEffect(() => {
    if (user) reset({ name: user.name, email: user.email })
  }, [user, reset])

  const onSubmit = async (_values: ProfileValues) => {
    // Simulated save delay
    await new Promise((r) => setTimeout(r, 800))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {user && <Avatar name={user.name} size="xl" className="shrink-0" />}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-1 flex-col gap-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                placeholder="Your name"
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="Email address"
                type="email"
                placeholder="your@email.com"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit" isLoading={isSubmitting}>
                Save changes
              </Button>
              {saved && (
                <div className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Saved!
                </div>
              )}
            </div>
          </form>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <div className="flex items-center justify-between rounded-lg border p-4 dark:border-gray-700">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Dark Mode</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Toggle between light and dark interface.
            </p>
          </div>
          <button
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative flex h-7 w-14 cursor-pointer items-center rounded-full bg-gray-200 px-1 transition-colors dark:bg-brand-600"
          >
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-transform duration-200"
              style={{ transform: isDarkMode ? 'translateX(28px)' : 'translateX(0)' }}
            >
              {isDarkMode ? (
                <Moon className="h-3 w-3 text-brand-600" />
              ) : (
                <Sun className="h-3 w-3 text-amber-500" />
              )}
            </span>
          </button>
        </div>
      </Card>

      {/* Danger zone */}
      <Card>
        <CardHeader>
          <CardTitle>Danger Zone</CardTitle>
        </CardHeader>
        <div className="flex items-center justify-between rounded-lg border border-red-200 p-4 dark:border-red-900/40">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Delete account</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Permanently delete your account and all data.
            </p>
          </div>
          <Button variant="danger" size="sm">
            Delete account
          </Button>
        </div>
      </Card>
    </div>
  )
}
