import ForgotPass from '@/pages/auth/forgot-password'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/forgot-password')({
    component: ForgotPass,
})
