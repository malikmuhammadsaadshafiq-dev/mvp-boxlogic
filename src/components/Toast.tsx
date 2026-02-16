'use client'

import { useEffect } from 'react'
import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type = 'success', onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-md shadow-lg border border-border-default bg-bg-raised toast-enter',
      type === 'error' && 'border-error'
    )}>
      {type === 'success' ? (
        <CheckCircle className="w-4 h-4 text-success" />
      ) : (
        <AlertCircle className="w-4 h-4 text-error" />
      )}
      <span className="text-sm font-medium text-text-primary">{message}</span>
      <button 
        onClick={onClose}
        className="ml-2 text-text-tertiary hover:text-text-primary transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}