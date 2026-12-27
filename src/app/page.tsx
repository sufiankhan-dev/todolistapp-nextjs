"use client";

import { useEffect, useState, type FormEvent } from "react";
import { RxCrossCircled } from "react-icons/rx";
import { RiEditCircleLine } from "react-icons/ri";

type Todo = {
  id: string;
  task: string;
};

const STORAGE_KEY = "todo-list.items";

const DEFAULT_TODOS: Todo[] = [
  { id: "seed-1", task: "Make a JS file" },
  { id: "seed-2", task: "Start learning Next Js" },
  { id: "seed-3", task: "Go for a Walk" },
];

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function loadTodos(): Todo[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return DEFAULT_TODOS;
    }

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return DEFAULT_TODOS;
    }

    return parsed.filter(
      (item): item is Todo =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Todo).id === "string" &&
        typeof (item as Todo).task === "string",
    );
  } catch {
    // Corrupt or unavailable storage: fall back to the defaults.
    return DEFAULT_TODOS;
  }
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(DEFAULT_TODOS);
  const [inputVal, setInputVal] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  // Load saved tasks after mount so server and client render the same markup.
  useEffect(() => {
    setTodos(loadTodos());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Storage can be full or disabled; the list still works in memory.
    }
  }, [todos, isHydrated]);

  const resetInput = () => {
    setInputVal("");
    setEditingId(null);
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const task = inputVal.trim();

    if (!task) {
      setError("Please enter a task before adding it.");
      return;
    }

    if (editingId) {
      setTodos((prev) => prev.map((todo) => (todo.id === editingId ? { ...todo, task } : todo)));
    } else {
      setTodos((prev) => [...prev, { id: createId(), task }]);
    }

    resetInput();
  };

  const editItem = (todo: Todo) => {
    setEditingId(todo.id);
    setInputVal(todo.task);
    setError("");
  };

  const delItem = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (editingId === id) {
      resetInput();
    }
  };

  return (
    <main className="bg-white min-h-screen flex items-center justify-center p-4">
      {/* Main box Div */}
      <div className="bg-blue-950 flex flex-col rounded-xl p-6 sm:p-10 md:p-16 lg:p-20 w-full max-w-3xl shadow-md">
        <h1 className="text-left font-bold text-[30px] ml-2 text-white">Todo List.</h1>
        <span className="m-2">
          <hr />
        </span>

        {/* Task input form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-between m-2 gap-3 sm:gap-4">
          <label htmlFor="task-input" className="sr-only">
            Task
          </label>
          <input
            id="task-input"
            value={inputVal}
            onChange={(event) => {
              setInputVal(event.target.value);
              if (error) {
                setError("");
              }
            }}
            className="flex-1 min-w-0 rounded-lg p-2 text-lg border-b focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-300 pl-5 text-gray-900"
            type="text"
            placeholder="Enter your task"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 sm:flex-none bg-gray-500 text-white rounded-lg px-4 py-2 text-lg font-bold hover:bg-gray-600"
            >
              {editingId ? "Update Task" : "Add Task"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetInput}
                className="bg-gray-700 text-white rounded-lg px-4 py-2 text-lg font-bold hover:bg-gray-800"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {error && (
          <p role="alert" className="text-red-300 text-sm mx-2">
            {error}
          </p>
        )}

        {/* Your task heading */}
        <h2 className="text-center text-[25px] p-2 m-1 font-bold text-white">Your Tasks!</h2>

        {/* Task list */}
        {todos.length === 0 ? (
          <p className="text-center text-gray-300 p-4">No tasks yet. Add your first task above!</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo, index) => (
              <li
                key={todo.id}
                className={`bg-gray-300 mt-2 p-1 rounded-lg ${
                  editingId === todo.id ? "ring-2 ring-yellow-400" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold rounded-full h-8 w-8 shrink-0 flex items-center justify-center text-xl text-gray-900">
                    {index + 1}
                  </span>
                  <span className="text-xl sm:text-[25px] break-words flex-1 text-center text-gray-900">
                    {todo.task}
                  </span>
                  <div className="text-[30px] mr-1 flex shrink-0">
                    <button
                      type="button"
                      onClick={() => delItem(todo.id)}
                      aria-label={`Delete task: ${todo.task}`}
                      title="Delete task"
                      className="hover:text-red-700"
                    >
                      <RxCrossCircled />
                    </button>
                    <button
                      type="button"
                      onClick={() => editItem(todo)}
                      aria-label={`Edit task: ${todo.task}`}
                      title="Edit task"
                      className="hover:text-blue-700"
                    >
                      <RiEditCircleLine />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
