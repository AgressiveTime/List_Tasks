import { exportPages } from "next/dist/export/worker"
import { db } from "./index"
import { users, posts, tasks } from "./schema"
import { eq } from "drizzle-orm"

// Добавление пользователя
export async function createUser(name: string, email: string) {
    return db.insert(users).values({ name, email }).returning()
}

// Добавление поста
export async function createPost(title: string, content: string, userId: number) {
    return db.insert(posts).values({ title, content, userId }).returning()
}

// Получение поста с автором
export async function getPostsWithAuthor() {
    return db.select({
        id: posts.id,
        title: posts.title,
        name: users.name,
    }).from(posts).leftJoin(users, eq(posts.userId, users.id))
}

// Список авторов
export async function getAuthors() {
    return db.select().from(users)
}

// Удаление поста
export async function deletePost(postId: number) {
    return db.delete(posts).where(eq(posts.id, postId))
}

// Получить все задачи (сортировка по дате)
export async function getTasks() {
    return await db.select().from(tasks).orderBy(tasks.createdAt)
}

// Добавить задачу
export async function createTask(name: string, description?: string) {
    return await db.insert(tasks).values({ name, description }).returning()
}

// Удалить задачу по id
export async function deleteTaskById(id: number) {
    return await db.delete(tasks).where(eq(tasks.id, id))
}