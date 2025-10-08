createPost.addEventListener("click", async () => {
  const response = await fetch("/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title.value,
      content: content.value,
      author:author.value,
    }),
  });
  if (response.ok) {
    responseText.value = await response.text();
  }
});
