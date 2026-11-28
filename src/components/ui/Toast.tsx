type ToastProps = {
  message: string
  type?: 'success' | 'error' | 'info'
}

export function Toast({ message, type = 'info' }: ToastProps) {
  const styles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300',
    error: 'border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300',
    info: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300',
  }

  return (
    <div className={`rounded-xl border px-3 py-2 text-sm font-medium shadow-sm ${styles[type]}`}>
      {message}
    </div>
  )
}
