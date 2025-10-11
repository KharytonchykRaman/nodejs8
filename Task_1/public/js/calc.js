calcButton.addEventListener("click", async () => {
  const response = await fetch("/calc", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      A: Number(firstNum.value),
      B: Number(secondNum.value),
      op: operation.value,
    }),
  });
  const data = await response.text();
  responseText.value = data;
});

getHistoryButton.addEventListener("click", async () => {
  const response = await fetch("/history");
  const data = await response.json();
  responseText.value = JSON.stringify(data);
});

clearHistoryButton.addEventListener("click", async () => {
  const response = await fetch("/deleteAll", { method: "DELETE" });
  const data = await response.text();
  responseText.value = data;
});
