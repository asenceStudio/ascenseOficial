// Mock data for posts
const MOCK_POSTS = [
  {
    id: 1,
    title: "¿Cuál es la mejor manera de aprender React en 2025?",
    content: "Estoy empezando con desarrollo web y quiero aprender React. ¿Qué recursos recomiendan? He visto muchos tutoriales pero no sé por dónde empezar...",
    author: "DevPrincipiante",
    community: "r/programacion",
    votes: 342,
    comments: 87,
    timeAgo: "hace 3 horas",
    tags: ["React", "JavaScript", "Aprendizaje"]
  },
  {
    id: 2,
    title: "Acabo de conseguir mi primer trabajo como desarrollador! 🎉",
    content: "Después de 8 meses estudiando y haciendo proyectos personales, finalmente conseguí mi primer trabajo como Frontend Developer. Gracias a esta comunidad por todo el apoyo!",
    author: "CodeWarrior23",
    community: "r/desarrolloweb",
    votes: 1247,
    comments: 156,
    timeAgo: "hace 5 horas",
    tags: ["Carrera", "Motivación"]
  },
  {
    id: 3,
    title: "TypeScript vs JavaScript: ¿Vale la pena el cambio?",
    content: "Llevo 2 años trabajando con JavaScript vanilla y estoy considerando aprender TypeScript. ¿Realmente vale la pena? ¿Cuáles son las ventajas principales que han notado en proyectos reales?",
    author: "JSMaster",
    community: "r/javascript",
    votes: 523,
    comments: 234,
    timeAgo: "hace 7 horas",
    tags: ["TypeScript", "JavaScript", "Debate"]
  },
  {
    id: 4,
    title: "Creé una extensión de Chrome para aumentar productividad",
    content: "Hola! Quiero compartir una extensión que desarrollé para bloquear sitios web distractores durante horas de trabajo. Es open source y gratuita. Link en los comentarios!",
    author: "ProductivityDev",
    community: "r/proyectos",
    votes: 892,
    comments: 67,
    timeAgo: "hace 12 horas",
    tags: ["Proyecto", "Chrome", "Productividad"]
  },
  {
    id: 5,
    title: "¿Cómo manejan el síndrome del impostor?",
    content: "Tengo 3 años de experiencia pero constantemente siento que no sé lo suficiente. Veo a otros developers y parece que saben mucho más. ¿Cómo lidian con esto?",
    author: "AnxiousCoder",
    community: "r/desarrolladores",
    votes: 678,
    comments: 189,
    timeAgo: "hace 1 día",
    tags: ["Salud Mental", "Carrera"]
  },
  {
    id: 6,
    title: "Next.js 15 vs Remix: Mi experiencia después de usar ambos",
    content: "He trabajado con ambos frameworks en proyectos de producción y quiero compartir mis observaciones sobre rendimiento, DX y casos de uso ideales para cada uno...",
    author: "FullStackGuru",
    community: "r/webdev",
    votes: 445,
    comments: 123,
    timeAgo: "hace 1 día",
    tags: ["Next.js", "Remix", "Comparación"]
  },
  {
    id: 7,
    title: "Tutorial: Cómo implementar autenticación con JWT",
    content: "Tutorial completo sobre cómo implementar autenticación segura usando JSON Web Tokens en Node.js y Express. Incluye código de ejemplo y mejores prácticas de seguridad.",
    author: "SecurityFirst",
    community: "r/backend",
    votes: 1034,
    comments: 92,
    timeAgo: "hace 2 días",
    tags: ["Tutorial", "Seguridad", "Node.js"]
  },
  {
    id: 8,
    title: "¿Alguien más está cansado de las entrevistas técnicas?",
    content: "Las entrevistas técnicas actuales parecen más un examen de algoritmos que una evaluación real de habilidades. ¿Qué opinan? ¿Hay mejores alternativas?",
    author: "FrustratedDev",
    community: "r/carreradev",
    votes: 2156,
    comments: 445,
    timeAgo: "hace 2 días",
    tags: ["Entrevistas", "Debate", "Carrera"]
  }
];

// Create post card HTML
function createPostCard(post) {
  return `
    <div class="post-card">
      <div class="post-content">
        <div class="vote-section">
          <button class="vote-button upvote" onclick="handleVote(${post.id}, 'up')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m18 15-6-6-6 6"/>
            </svg>
          </button>
          <span class="vote-count" id="votes-${post.id}">${post.votes}</span>
          <button class="vote-button downvote" onclick="handleVote(${post.id}, 'down')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
        </div>
        
        <div class="post-main">
          <div class="post-header">
            <span class="post-community">${post.community}</span>
            <span>•</span>
            <span>Publicado por u/${post.author}</span>
            <span>•</span>
            <span>${post.timeAgo}</span>
          </div>
          
          <h2 class="post-title">${post.title}</h2>
          <p class="post-text">${post.content}</p>
          
          <div class="post-tags">
            ${post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join('')}
          </div>
          
          <div class="post-actions">
            <button class="action-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>${post.comments} comentarios</span>
            </button>
            <button class="action-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                <polyline points="16 6 12 2 8 6"></polyline>
                <line x1="12" x2="12" y1="2" y2="15"></line>
              </svg>
              <span>Compartir</span>
            </button>
            <button class="action-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
              </svg>
              <span>Guardar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Render posts
function renderPosts() {
  const postsContainer = document.getElementById('postsContainer');
  postsContainer.innerHTML = MOCK_POSTS.map(post => createPostCard(post)).join('');
}

// Handle voting
function handleVote(postId, direction) {
  const voteElement = document.getElementById(`votes-${postId}`);
  let currentVotes = parseInt(voteElement.textContent);
  
  if (direction === 'up') {
    currentVotes++;
  } else {
    currentVotes--;
  }
  
  voteElement.textContent = currentVotes;
}

// Modal functionality
const modal = document.getElementById('createPostModal');
const createPostBtn = document.getElementById('createPostBtn');
const createPostBtnMobile = document.getElementById('createPostBtnMobile');
const closeModal = document.getElementById('closeModal');
const cancelPost = document.getElementById('cancelPost');
const submitPost = document.getElementById('submitPost');

function openModal() {
  modal.classList.add('active');
}

function closeModalFunc() {
  modal.classList.remove('active');
  // Clear form
  document.getElementById('postTitle').value = '';
  document.getElementById('postContent').value = '';
  document.getElementById('postTags').value = '';
}

createPostBtn.addEventListener('click', openModal);
createPostBtnMobile.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFunc);
cancelPost.addEventListener('click', closeModalFunc);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModalFunc();
  }
});

// Submit new post
submitPost.addEventListener('click', () => {
  const title = document.getElementById('postTitle').value;
  const content = document.getElementById('postContent').value;
  const tags = document.getElementById('postTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
  
  if (!title) {
    alert('Por favor ingresa un título para tu post');
    return;
  }
  
  const newPost = {
    id: MOCK_POSTS.length + 1,
    title: title,
    content: content || 'Sin contenido adicional',
    author: 'Usuario',
    community: 'r/general',
    votes: 1,
    comments: 0,
    timeAgo: 'hace unos segundos',
    tags: tags.length > 0 ? tags : ['General']
  };
  
  MOCK_POSTS.unshift(newPost);
  renderPosts();
  closeModalFunc();
});

// Filter buttons functionality
const filterButtons = document.querySelectorAll('.filter-button');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

// Initialize
renderPosts();