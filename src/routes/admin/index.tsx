import { createFileRoute } from '@tanstack/react-router'
import AdminPages from '../../pages/admin/panel'

export const Route = createFileRoute('/admin/')({
  component: AdminPages,
})

