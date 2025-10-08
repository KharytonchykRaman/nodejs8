getAllPosts.addEventListener("click",async ()=>{
    const limitQuery = limit.value.length > 0 ? `limit=${limit.value}` : "";
    const response = await fetch(`/api/posts?${limitQuery}`);
    const data = await response.json();
    posts.value = JSON.stringify(data);
})

getPostInfoById.addEventListener("click",async ()=>{
    debugger
    const limitQuery = limit.value.length > 0 ? `limit=${limit.value}` : "";
    const idQuery = postId.value.length > 0 ? `id=${postId.value}` : "";
    const response = await fetch(`/api/posts/123?${limitQuery}&${idQuery}`);
    if (response.ok) {
        const data = await response.json();
        posts.value = JSON.stringify(data);
    }else posts.value = await response.text();
})