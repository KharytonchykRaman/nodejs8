const equations = [];

addEquation.addEventListener("click", () => {
  equations.push({
    A: Number(firstNum.value),
    B: Number(secondNum.value),
    op: operation.value,
  });
  equationArray.value += `${Number(firstNum.value)} ${operation.value} ${Number(
    secondNum.value
  )}, `;
  firstNum.value = "";
  secondNum.value = "";
  operation.value = "";
});

listCalcButton.addEventListener("click", async () => {
  const response = await fetch("/list-calc", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(equations),
  });
  equations.length = 0;
  equationArray.value = "";
  if (response.ok) {
    const data = await response.json();
    responseText.value = JSON.stringify(data);
  } else {
    const data = await response.text();
    responseText.value = data;
  }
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
