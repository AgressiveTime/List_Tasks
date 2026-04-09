"use server";

import { revalidatePath } from "next/cache";
import { createTask, deleteTaskById } from "@/db/queries";

// Тип состояния формы
type AddTaskState = {
    error?: string;
    success?: boolean;
};

export async function addTask(prevState: AddTaskState, formData: FormData): Promise<AddTaskState> {
    const title = formData.get("title")?.toString().trim();
    const description = formData.get("description")?.toString().trim();

    if (!title) {
        return { error: "Название задачи обязательно" };
    }

    await createTask(title, description);
    revalidatePath("/");
    return { success: true, error: "" };
}

// Для удаления используем обычную Server Action (без состояния)
export async function removeTask(formData: FormData) {
    const id = Number(formData.get("id"));
    if (isNaN(id)) return;
    await deleteTaskById(id);
    revalidatePath("/");
}