import './style.css';

const form = document.getElementById('post-form')
const input = document.getElementById('post-input')
const postList = document.getElementById('post-list')

async function getPosts() {
  const response = await fetch('http://localhost:3000/posts')
  return response.json()
}

async function createPost(title){
  const response = await fetch('http://localhost:3000/posts', {
    method: 'POST',
    headers:{
      'Content-type': 'application/json',
    },
    body: JSON.stringify({title, views: 0})
  })
  return response.json()
}

async function deletePost(item){
  const response = await fetch('http://localhost:3000/posts/${item}', {
    method: 'DELETE'
  })
  return response.json()
}

async function loadPosts(){
  const posts = await getPosts()
  postList.innerHTML = ''
  posts.forEach(renderPosts)
}

function renderPosts(post){
  const item = document.createElement('li')
  const btn = document.createElement('button')

  item.textContent = post.title
  btn.textContent = '🗑️'

  const el = postList.appendChild(item)
  el.appendChild(btn)
}

form.addEventListener('submit', async e => {
  e.preventDefault()

  const title = input.value
  await createPost(title)
  input.value = ''
  await loadPosts()  
})

loadPosts()

postList.addEventListener('click', e => {
   const deleteBtn = e.target.closest('.delete-btn');
   
})