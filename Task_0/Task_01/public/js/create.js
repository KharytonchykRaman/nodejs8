createMessage.addEventListener("click", async () => {
  const response = await fetch("/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: message.value,
      username: username.value,
    }),
  });
  if (response.ok) {
    responseText.value = await response.text();
  }
});
