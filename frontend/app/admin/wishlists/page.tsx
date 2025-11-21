"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { wishlistsApi, usersApi, type Wishlist, type User } from "@/lib/api"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { IconPlus, IconPencil, IconTrash } from "@tabler/icons-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const wishlistSchema = z.object({
  title: z.string().min(1, "Название обязательно"),
  description: z.string().optional(),
  user_id: z.number().min(1, "Выберите пользователя"),
})

export default function WishlistsPage() {
  const [wishlists, setWishlists] = useState<Wishlist[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedWishlist, setSelectedWishlist] = useState<Wishlist | null>(null)

  const form = useForm<z.infer<typeof wishlistSchema>>({
    resolver: zodResolver(wishlistSchema),
    defaultValues: {
      title: "",
      description: "",
      user_id: 0,
    },
  })

  const loadData = async () => {
    try {
      setIsLoading(true)
      const [wishlistsData, usersData] = await Promise.all([
        wishlistsApi.getAll(),
        usersApi.getAll(),
      ])
      setWishlists(wishlistsData)
      setUsers(usersData)
    } catch (error: any) {
      toast.error("Ошибка загрузки данных: " + (error.response?.data?.detail || error.message))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleCreate = () => {
    setSelectedWishlist(null)
    form.reset({
      title: "",
      description: "",
      user_id: 0,
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (wishlist: Wishlist) => {
    setSelectedWishlist(wishlist)
    form.reset({
      title: wishlist.title,
      description: wishlist.description || "",
      user_id: wishlist.user_id,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (wishlist: Wishlist) => {
    setSelectedWishlist(wishlist)
    setIsDeleteDialogOpen(true)
  }

  const onSubmit = async (values: z.infer<typeof wishlistSchema>) => {
    try {
      if (selectedWishlist) {
        await wishlistsApi.update(selectedWishlist.id, values)
        toast.success("Вишлист обновлен")
      } else {
        await wishlistsApi.create(values)
        toast.success("Вишлист создан")
      }
      setIsDialogOpen(false)
      loadData()
    } catch (error: any) {
      toast.error("Ошибка: " + (error.response?.data?.detail || error.message))
    }
  }

  const onDelete = async () => {
    if (!selectedWishlist) return
    try {
      await wishlistsApi.delete(selectedWishlist.id)
      toast.success("Вишлист удален")
      setIsDeleteDialogOpen(false)
      setSelectedWishlist(null)
      loadData()
    } catch (error: any) {
      toast.error("Ошибка: " + (error.response?.data?.detail || error.message))
    }
  }

  const getUserName = (userId: number) => {
    const user = users.find((u) => u.id === userId)
    return user ? user.username : `ID: ${userId}`
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Вишлисты</h1>
          <p className="text-muted-foreground mt-2">
            Управление всеми вишлистами в системе
          </p>
        </div>
        <Button onClick={handleCreate}>
          <IconPlus className="mr-2 h-4 w-4" />
          Создать вишлист
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Название</TableHead>
              <TableHead>Описание</TableHead>
              <TableHead>Пользователь</TableHead>
              <TableHead>Создан</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {wishlists.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Нет вишлистов
                </TableCell>
              </TableRow>
            ) : (
              wishlists.map((wishlist) => (
                <TableRow key={wishlist.id}>
                  <TableCell>{wishlist.id}</TableCell>
                  <TableCell className="font-medium">{wishlist.title}</TableCell>
                  <TableCell>
                    {wishlist.description || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>{getUserName(wishlist.user_id)}</TableCell>
                  <TableCell>
                    {new Date(wishlist.created_at).toLocaleDateString("ru-RU")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(wishlist)}
                      >
                        <IconPencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(wishlist)}
                      >
                        <IconTrash className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedWishlist ? "Редактировать вишлист" : "Создать вишлист"}
            </DialogTitle>
            <DialogDescription>
              {selectedWishlist
                ? "Измените информацию о вишлисте"
                : "Заполните форму для создания нового вишлиста"}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="user_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Пользователь</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value?.toString() || ""}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите пользователя" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {users.map((user) => (
                          <SelectItem key={user.id} value={user.id.toString()}>
                            {user.username} ({user.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Название</FormLabel>
                    <FormControl>
                      <Input placeholder="Название вишлиста" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Описание</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Описание вишлиста"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Отмена
                </Button>
                <Button type="submit">
                  {selectedWishlist ? "Сохранить" : "Создать"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Подтвердите удаление</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите удалить вишлист "{selectedWishlist?.title}"?
              Это действие нельзя отменить.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction onClick={onDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

