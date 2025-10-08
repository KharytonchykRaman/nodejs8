const fetchData = async (url) => {
    const response = await fetch(url);
    const data = response.json();
    return data;
}

getAllTodos.addEventListener("click",async ()=>{
    const limitQuery = limit.value.length > 0 ? `limit=${limit.value}` : "";
    const data = await fetchData(`/api/todos?${limitQuery}`);
    todos.value = JSON.stringify(data);
})