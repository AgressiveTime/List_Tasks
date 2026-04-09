import { AddTaskForm } from "./components/AddTaskForm";
import { removeTask } from "./actions";
import { getTasks } from "@/db/queries";

export default async function HomePage() {
  const tasks = await getTasks();

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center bg-linear-to-r from-blue-950 to-blue-500 bg-clip-text text-transparent">
          Список задач
        </h1>

        <AddTaskForm />

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">Нет задач. Добавьте первую!</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="bg-gray-800/70 p-4 rounded-xl border border-gray-700 flex justify-between items-center gap-4"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{task.name}</h3>
                  {task.description && (
                    <p className="text-gray-400 text-sm mt-1">{task.description}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    {task.createdAt?.toLocaleDateString()}
                  </p>
                </div>
                <form action={removeTask}>
                  <input type="hidden" name="id" value={task.id} />
                  <button
                    type="submit"
                    className="text-red-700 font-bold px-3 py-1 rounded-lg hover:bg-red-950 transition"
                  >
                    Удалить
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}