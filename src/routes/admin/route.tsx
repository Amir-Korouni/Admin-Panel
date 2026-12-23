import AdminPages from '@/pages/admin/panel'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin')({
    component: AdminPages,
})

