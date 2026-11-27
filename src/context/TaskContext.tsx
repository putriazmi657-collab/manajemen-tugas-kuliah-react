import { useAppContext } from "./AppContext";

export function useTaskContext() {
  const { tasks, setTasks } = useAppContext();

  return {
    tasks,
    setTasks,
  };
}