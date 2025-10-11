complexCalcButton.addEventListener("click", async () => {
  debugger;
  let strsArr = numbers.value.split(" ");
  strsArr = strsArr.filter((el) => el.trim());
  const numbersArr = strsArr.map(Number);
  if (isNaN(numbersArr.find((el) => !Number.isFinite(el)))) {
    responseText.value = "incorrect input!!!";
  } else {
    const response = await fetch("/complex-calc", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        numbers: numbersArr,
        op: operation.value,
      }),
    });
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
