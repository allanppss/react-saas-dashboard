import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { Gauge } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 text-center px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600/10">
        <Gauge className="h-8 w-8 text-brand-600" />
      </div>
      <div>
        <p className="text-8xl font-black text-gray-200 dark:text-gray-800">404</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          The page you are looking for doesn't exist or has been moved.
        </p>
      </div>
      <Link to="/dashboard">
        <Button variant="primary">Back to Dashboard</Button>
      </Link>
    </div>
  )
}
