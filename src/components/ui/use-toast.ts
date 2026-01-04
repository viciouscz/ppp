import { toast as sonnerToast } from 'sonner'

export function useToast() {
  return {
    toast: sonnerToast,
    success: (title: string, description?: string) => {
      sonnerToast.success(title, { description })
    },
    error: (title: string, description?: string) => {
      sonnerToast.error(title, { description })
    },
    info: (title: string, description?: string) => {
      sonnerToast.info(title, { description })
    },
    warning: (title: string, description?: string) => {
      sonnerToast.warning(title, { description })
    }
  }
}