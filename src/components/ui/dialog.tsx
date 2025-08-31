import { cn } from '@/lib/utils.ts'
import { X } from 'lucide-react'
import React from 'react'
import { Button } from './button'

interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

interface DialogContentProps {
  children: React.ReactNode
  className?: string
}

interface DialogHeaderProps {
  children: React.ReactNode
}

interface DialogTitleProps {
  children: React.ReactNode
  className?: string
}

interface DialogFooterProps {
  children: React.ReactNode
  className?: string
}

export const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={() => onOpenChange(false)}
      />
      <div className="relative w-full max-w-full sm:max-w-screen-sm">
        {children}
      </div>
    </div>
  )
}

export const DialogContent: React.FC<DialogContentProps> = ({ children, className }) => {
  return (
    <div className={cn(
      "bg-white rounded-lg shadow-lg w-full mx-auto max-h-[90vh] overflow-y-auto sm:max-w-md",
      className
    )}>
      {children}
    </div>
  )
}

export const DialogHeader: React.FC<DialogHeaderProps> = ({ children }) => {
  return (
    <div className="p-6 pb-2">
      {children}
    </div>
  )
}

export const DialogTitle: React.FC<DialogTitleProps> = ({ children, className }) => {
  return (
    <h2 className={cn("text-lg font-semibold text-gray-900", className)}>
      {children}
    </h2>
  )
}

export const DialogFooter: React.FC<DialogFooterProps> = ({ children, className }) => {
  return (
    <div className={cn("p-6 pt-2 flex justify-end gap-2", className)}>
      {children}
    </div>
  )
}

interface DialogCloseProps {
  onClick: () => void
}

export const DialogClose: React.FC<DialogCloseProps> = ({ onClick }) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="absolute right-4 top-6 sm:top-10 p-1"
      onClick={onClick}
    >
      <X className="h-4 w-4" />
    </Button>
  )
}