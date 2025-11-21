import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IconHeart, IconUsers, IconListDetails, IconSparkles } from "@tabler/icons-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="container mx-auto flex flex-col items-center justify-center gap-8 px-4 py-24 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border bg-muted px-4 py-2">
            <IconSparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Современное решение для вишлистов</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Управляйте своими
            <br />
            <span className="text-primary">вишлистами</span> легко
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Современная платформа для создания и управления вишлистами. 
            Делитесь своими желаниями с близкими и получайте именно то, что хотите.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="text-lg">
              <Link href="/admin/login">Начать работу</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link href="#features">Узнать больше</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-24">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Почему выбирают нас
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Все необходимое для эффективного управления вишлистами
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <IconHeart className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Простота использования</CardTitle>
              <CardDescription>
                Интуитивно понятный интерфейс, с которым справится любой пользователь
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <IconListDetails className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Управление вишлистами</CardTitle>
              <CardDescription>
                Создавайте неограниченное количество вишлистов и управляйте ими с легкостью
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <IconUsers className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Управление пользователями</CardTitle>
              <CardDescription>
                Полный контроль над пользователями системы и их вишлистами
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Готовы начать?</CardTitle>
            <CardDescription className="text-lg">
              Присоединяйтесь к нашей платформе и начните управлять вишлистами уже сегодня
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg" className="text-lg">
              <Link href="/admin/login">Войти в панель управления</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Wishlist Manager. Все права защищены.</p>
        </div>
      </footer>
    </div>
  )
}
