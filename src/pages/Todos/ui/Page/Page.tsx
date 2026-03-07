import { useTodosStore } from "@/store/useTodoStore";
import TodoComposer from "./components/TodoComposer";
import TodoList from "./components/TodoList";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function TodosPage() {
  const { t } = useTranslation();
  const { todos, loading, add, remove, toggle, updateText } = useTodosStore();
  const { init } = useTodosStore();
  const { isAuthResolved } = useAuthStore();

  useEffect(() => {
    if (isAuthResolved) {
      init();
    }
  }, [isAuthResolved, init]);

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-xl font-semibold">{t("todos.title")}</h1>
      <TodoComposer onAdd={(text) => add(text)} disabled={loading} />
      {loading ? (
        <p>{t("todos.loading")}</p>
      ) : (
        <TodoList
          items={todos}
          onToggle={toggle}
          onRemove={remove}
          onUpdateText={updateText}
        />
      )}
    </div>
  );
}
