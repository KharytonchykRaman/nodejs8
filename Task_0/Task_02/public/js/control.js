createTodo.addEventListener("click", async (e) => {
  e.preventDefault();

  const response = await fetch("/api/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: createTitle.value,
      completed: createCompleted.checked,
    }),
  });
  responseText.value = await response.text();
});

editTodo.addEventListener("click", async (e) => {
  e.preventDefault();

  const response = await fetch("/api/todos/edit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: editId.value,
      title: editTitle.value,
      completed: editCompleted.checked,
    }),
  });
  responseText.value = await response.text();
});

deleteTodo.addEventListener("click", async (e) => {
  e.preventDefault();

  const response = await fetch("/api/todos/delete", {
    method: "POST",
    headers: {
      "Content-Type": "text/plain",
    },
    body: deleteId.value,
  });
  responseText.value = await response.text();
});
