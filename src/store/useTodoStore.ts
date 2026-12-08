// src/store/useTodosStore.ts
import { create } from "zustand";
import { subscribeToMyTodos, addTodo, removeTodo, toggleTodo, updateTodoText } from "@/pages/Todos/api";
import type { Todo } from "@/types/todo";
import { useAuthStore } from "./useAuthStore";

// Demo mode keeps todos in localStorage so visitors can try the page without an account.
const DEMO_KEY = "demo-todos";
const day = 86_400_000;
const seedDemoTodos = (): Todo[] =>
  [
    ["Review last week's sales report", true, 3],
    ["Restock Apple Watch Series 4 (low stock)", false, 2],
    ["Reply to supplier about the delayed shipment", false, 1],
    ["Prepare invoice #1243 for Rosie Pearson", true, 1],
    ["Plan the summer discount campaign", false, 0],
  ].map(([text, completed, ago], i) => ({
    id: `demo-${i + 1}`,
    text: text as string,
    completed: completed as boolean,
    ownerId: "demo-user",
    createdAt: new Date(Date.now() - (ago as number) * day),
  }));

const readDemo = (): Todo[] => {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) return (JSON.parse(raw) as Todo[]).map((t) => ({ ...t, createdAt: t.createdAt ? new Date(t.createdAt) : null }));
  } catch {
    /* fall through to seed */
  }
  return seedDemoTodos();
};
const isDemo = () => useAuthStore.getState().isDemo;

interface TodosState {
  todos: Todo[];
  loading: boolean;
  init: () => void;
  add: (text: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  toggle: (id: string, completed: boolean) => Promise<void>;
  updateText: (id: string, text: string) => Promise<void>;
}

export const useTodosStore = create<TodosState>((set, get) => {
  const saveDemo = (todos: Todo[]) => {
    localStorage.setItem(DEMO_KEY, JSON.stringify(todos));
    set({ todos });
  };

  return {
  todos: [],
  loading: true,

  init: () => {
    const { user, isAuthResolved } = useAuthStore.getState();
    // Only init if auth state is resolved
    if (!isAuthResolved) return;

    // If no user, reset state
    if (!user) {
      set({ todos: [], loading: false });
      return;
    }

    if (isDemo()) {
      set({ todos: readDemo(), loading: false });
      return;
    }

    set({ loading: true });

    const unsub = subscribeToMyTodos(
      user.id,
      (data) => set({ todos: data, loading: false }),
      (err) => {
        console.error("Todos subscription error:", err);
        set({ loading: false });
      }
    );

    // Optional: store unsubscribe function for cleanup
    // We can add this if you want to stop the listener on logout
    void unsub;
  },

  add: async (text) => {
    if (isDemo()) {
      const todo: Todo = { id: `demo-${Date.now()}`, text: text.trim(), completed: false, ownerId: "demo-user", createdAt: new Date() };
      return saveDemo([todo, ...get().todos]);
    }
    await addTodo(text);
  },
  remove: async (id) => {
    if (isDemo()) return saveDemo(get().todos.filter((t) => t.id !== id));
    await removeTodo(id);
  },
  toggle: async (id, completed) => {
    if (isDemo()) return saveDemo(get().todos.map((t) => (t.id === id ? { ...t, completed } : t)));
    await toggleTodo(id, completed);
  },
  updateText: async (id, text) => {
    if (isDemo()) return saveDemo(get().todos.map((t) => (t.id === id ? { ...t, text: text.trim() } : t)));
    await updateTodoText(id, text);
  },
  };
});
