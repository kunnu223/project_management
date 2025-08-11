export function detectCircularDependency(tasks) {
  const visited = new Set();
  const stack = new Set();

  const dfs = (taskId) => {
    if (stack.has(taskId)) return true;
    if (visited.has(taskId)) return false;

    visited.add(taskId);
    stack.add(taskId);

    const task = tasks.find(t => t.id === taskId);
    for (const dep of task.dependencies || []) {
      if (dfs(dep)) return true;
    }
    stack.delete(taskId);
    return false;
  };

  return tasks.some(t => dfs(t.id));
}

export function adjustDeadlines(tasks, delayedTaskId, delayDays) {
  tasks.forEach(task => {
    if (task.dependencies?.includes(delayedTaskId)) {
      task.deadline = new Date(new Date(task.deadline).getTime() + delayDays * 86400000);
    }
  });
  return tasks;
}
