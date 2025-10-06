const fetchData = async (url) => {
    const response = await fetch(url);
    const data = response.json();
    return data;
}

getAllMessages.addEventListener("click",async ()=>{
    const limitQuery = limit.value.length > 0 ? `limit=${limit.value}` : "";
    const data = await fetchData(`/api/messages?${limitQuery}`);
    messages.value = JSON.stringify(data);
})

getUserMessages.addEventListener("click",async ()=>{
    const limitQuery = limit.value.length > 0 ? `limit=${limit.value}` : "";
    const usernameQuery = username.value.length > 0 ? `username=${username.value}` : "";
    const data = await fetchData(`/api/messages/username?${limitQuery}&${usernameQuery}`);
    messages.value = JSON.stringify(data);
})