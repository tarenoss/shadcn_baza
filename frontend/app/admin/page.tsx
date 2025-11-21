import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { IconListDetails, IconUsers } from "@tabler/icons-react"

export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Панель управления</h1>
        <p className="text-muted-foreground mt-2">
          Добро пожаловать в систему управления вишлистами
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconListDetails className="h-5 w-5" />
              Вишлисты
            </CardTitle>
            <CardDescription>
              Управление всеми вишлистами в системе
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/admin/wishlists">Перейти к вишлистам</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconUsers className="h-5 w-5" />
              Пользователи
            </CardTitle>
            <CardDescription>
              Управление пользователями системы
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/admin/users">Перейти к пользователям</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

