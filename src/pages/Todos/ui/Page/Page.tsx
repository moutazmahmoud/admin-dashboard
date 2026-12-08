import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, ClipboardList, Pencil, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import { useTodosStore } from "@/store/useTodoStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { Todo } from "@/types/todo";

type Filter = "all" | "active" | "done";

function TaskRow({ todo }: { todo: Todo }) {
  const { t, i18n } = useTranslation();
  const { toggle, remove, updateText } = useTodosStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  const save = async () => {
    const v = value.trim();
    if (v && v !== todo.text) await updateText(todo.id, v);
    else setValue(todo.text);
    setEditing(false);
  };

  const when = todo.createdAt
    ? new Intl.RelativeTimeFormat(i18n.language, { numeric: "auto" }).format(
        Math.round((new Date(todo.createdAt).getTime() - Date.now()) / 86_400_000),
        "day",
      )
    : "";

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className="group flex items-center gap-3.5 border-b border-line px-5 py-3.5 last:border-b-0 hover:bg-gray-50/60"
    >
      <button
        onClick={() => toggle(todo.id, !todo.completed)}
        aria-pressed={todo.completed}
        aria-label={todo.completed ? t("todos.markActive") : t("todos.markDone")}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
          todo.completed ? "border-brand-600 bg-brand-600 text-white" : "border-[#D0D5DD] bg-white hover:border-brand-400"
        }`}
      >
        {todo.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") {
                setValue(todo.text);
                setEditing(false);
              }
            }}
            className="input-ui h-9"
          />
        ) : (
          <button onDoubleClick={() => setEditing(true)} className={`block w-full truncate text-start text-[14px] ${todo.completed ? "text-ink-faint line-through" : "text-ink"}`}>
            {todo.text}
          </button>
        )}
      </div>

      {!editing && <span className="hidden shrink-0 text-[12px] text-ink-faint sm:block">{when}</span>}
      <div className="flex shrink-0 gap-0.5 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
        <button className="icon-btn h-8 w-8" onClick={() => setEditing(true)} aria-label={t("common.edit")}>
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button className="icon-btn h-8 w-8 hover:bg-rose-50 hover:text-rose-600" onClick={() => remove(todo.id)} aria-label={t("common.delete")}>
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.li>
  );
}

export default function TodosPage() {
  const { t } = useTranslation();
  const { todos, loading, add, init } = useTodosStore();
  const isAuthResolved = useAuthStore((s) => s.isAuthResolved);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (isAuthResolved) init();
  }, [isAuthResolved, init]);

  const done = todos.filter((x) => x.completed).length;
  const visible = useMemo(
    () => todos.filter((x) => (filter === "all" ? true : filter === "done" ? x.completed : !x.completed)),
    [todos, filter],
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    await add(text);
    setText("");
  };

  return (
    <PageWrapper>
      <PageHeader title={t("todos.title")} subtitle={t("todos.subtitle")} />

      <div className="mx-auto max-w-3xl space-y-5">
        <div className="card card-pad">
          <div className="flex items-baseline justify-between">
            <span className="text-[13.5px] font-medium text-ink-muted">{t("todos.progress")}</span>
            <span className="num text-[13.5px] font-semibold text-ink">
              {t("todos.doneOf", { done, total: todos.length })}
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-brand-600 transition-[width] duration-500" style={{ width: `${todos.length ? (done / todos.length) * 100 : 0}%` }} />
          </div>

          <form onSubmit={submit} className="mt-5 flex gap-2">
            <input className="input-ui flex-1" placeholder={t("todos.placeholder")} value={text} onChange={(e) => setText(e.target.value)} disabled={loading} />
            <button type="submit" className="btn-primary h-11" disabled={!text.trim() || loading}>
              <Plus className="h-4 w-4" /> {t("todos.add")}
            </button>
          </form>
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <div className="segmented" role="group">
              {(["all", "active", "done"] as Filter[]).map((f) => (
                <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {t(`todos.filter_${f}`)}
                </button>
              ))}
            </div>
            <span className="hidden text-[12px] text-ink-faint sm:block">{t("todos.hint")}</span>
          </div>
          {loading ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-5 animate-pulse rounded bg-gray-100" style={{ width: `${70 - i * 12}%` }} />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <EmptyState Icon={ClipboardList} title={t("todos.empty")} text={t("todos.emptyText")} />
          ) : (
            <ul>
              <AnimatePresence initial={false}>
                {visible.map((x) => (
                  <TaskRow key={x.id} todo={x} />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
