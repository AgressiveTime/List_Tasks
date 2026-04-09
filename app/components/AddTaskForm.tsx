"use client";

import { useActionState, useState, useEffect } from "react"; // Добавили useState и useEffect
import { addTask } from "../actions";

const initialState = { error: "", success: false };

export function AddTaskForm() {
    const [state, formAction] = useActionState(addTask, initialState);
    // Локальное состояние для управления видимостью сообщения
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (state.success) {
            setShowSuccess(true);
            const timer = setTimeout(() => {
                setShowSuccess(false);
            }, 3000); // 3 секунды

            return () => clearTimeout(timer); // Очистка таймера при размонтировании
        }
    }, [state.success, state]); // Следим за изменением success

    return (
        <form action={formAction} className="mb-10 space-y-3">
            <input
                type="text"
                name="title"
                placeholder="Название задачи *"
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                required
            />
            <textarea
                name="description"
                placeholder="Описание (необязательно)"
                rows={2}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {state.error && <p className="text-red-500 text-sm mt-1">{state.error}</p>}

            {/* Используем showSuccess вместо state.success */}
            {showSuccess && (
                <p className="text-green-500 text-sm mt-1 transition-opacity duration-500">
                    Задача добавлена!
                </p>
            )}

            <button
                type="submit"
                className="w-full py-2 bg-blue-800 hover:bg-blue-950 rounded-lg font-medium transition"
            >
                + Добавить задачу
            </button>
        </form>
    );
}
