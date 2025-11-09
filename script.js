import { createClient } from '@supabase/supabase-js'


 const supabaseUrl = 'https://uorrpfvkxovxgerqppmx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvcnJwZnZreG92eGdlcnFwcG14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2Njg1MDMsImV4cCI6MjA3ODI0NDUwM30.yptgab0WU-beSCNeZ-LS9728YAu02Ngqe_5jVN0lz2k'  // anon public key
const supabase = createClient(supabaseUrl, supabaseKey)
// ========== AUTH LOGIC ==========
const signupBtn = document.getElementById('signupBtn')
const signinBtn = document.getElementById('signinBtn')

if (signupBtn) {
  signupBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert(error.message)
    else alert('Signup successful! Check your email for confirmation.')
  })
}

if (signinBtn) {
  signinBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    else {
      alert('Signed in successfully!')
      window.location.href = 'home.html'
    }
  })
}

// ========== HOME PAGE LOGIC ==========
if (window.location.pathname.endsWith('home.html')) {
  const postBtn = document.getElementById('postBtn')
  const logoutBtn = document.getElementById('logoutBtn')

  logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut()
    window.location.href = 'index.html'
  })

  postBtn.addEventListener('click', async () => {
    const content = document.getElementById('postContent').value
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return alert('Please sign in again.')

    const { error } = await supabase.from('posts').insert([{ user_id: user.id, content }])
    if (error) alert(error.message)
    else {
      document.getElementById('postContent').value = ''
      loadPosts()
    }
  })

  async function loadPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('content, created_at')
      .order('created_at', { ascending: false })
    const postsDiv = document.getElementById('posts')
    postsDiv.innerHTML = data.map(post =>
      `<div class="post"><p>${post.content}</p><small>${new Date(post.created_at).toLocaleString()}</small></div>`
    ).join('')
  }

  loadPosts()
}