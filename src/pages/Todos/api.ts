import { supabase } from "@/supabase/supabase";
import { Todo } from "@/types/todo";

const TODOS_TABLE = "todos";

export async function addTodo(text: string) {
  const user = supabase.auth.getUser();
  const {
    data: { user: currentUser },
  } = await user;
  if (!currentUser) throw new Error("Not logged in");

  const { error } = await supabase.from(TODOS_TABLE).insert([
    {
      text: text.trim(),
      completed: false,
    },
  ]);
  if (error) throw error;
}

export async function toggleTodo(id: string, completed: boolean) {
  const { error } = await supabase
    .from(TODOS_TABLE)
    .update({ completed })
    .eq("id", id);
  if (error) throw error;
}

export async function updateTodoText(id: string, text: string) {
  const { error } = await supabase
    .from(TODOS_TABLE)
    .update({ text: text.trim() })
    .eq("id", id);
  if (error) throw error;
}

export async function removeTodo(id: string) {
  const { error } = await supabase.from(TODOS_TABLE).delete().eq("id", id);
  if (error) throw error;
}

export function subscribeToMyTodos(
  uid: string,
  onData: (todos: Todo[]) => void,
  onError?: (err: Error) => void,
) {
  const channel = supabase
    .channel(`todos:${uid}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: TODOS_TABLE,
      },
      (payload) => {
        console.log("Realtime event:", payload.eventType);
        refetchTodos(uid, onData, onError);
      },
    )
    .subscribe();

  refetchTodos(uid, onData, onError);

  console.log("subscribed to todos");
  return channel;
}


function refetchTodos(
  uid: string,
  onData: (todos: Todo[]) => void,
  onError?: (err: Error) => void,
) {
  supabase
    .from(TODOS_TABLE)
    .select("*")
    .eq("owner_id", uid)
    .order("created_at", { ascending: false })
    .then(({ data, error }) => {
      if (error) onError?.(error);
      else onData(data as Todo[]);
    });
  console.log("refetch todos");
}
