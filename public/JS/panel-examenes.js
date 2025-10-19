// Recuperamos token y refresco de localStorage
const accessToken = localStorage.getItem("access_token");
const refreshToken = localStorage.getItem("refresh_token");

// Crear cliente Supabase
const supabase = window.supabase.createClient(
  "https://wjvrpbhuopxxbqxnhetq.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndqdnJwYmh1b3B4eGJxeG5oZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5MDI3OTMsImV4cCI6MjA3MzQ3ODc5M30.aeDLetdhkiRKrl1n8rzfyUVA55iTx9XhpPWCE3JV_2Y"
);

// Restaurar sesión si hay token
if (accessToken && refreshToken) {
  supabase.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
}

// -----------------
// Variables globales
// -----------------
const email = localStorage.getItem("username");
const isLoggedIn = !!email;

const usernameElement = document.querySelectorAll(".username");
const emailElement = document.querySelectorAll(".email");
const nameProfileElement = document.querySelectorAll(".profile-info h2");
const nameProfileStatElement = document.querySelector(".stat-value-name");
const rolProfileStatElement = document.querySelector(".stat-value-rol");
const examsProfileStatElement = document.querySelector(".stat-value-exams");
const createdAtElement = document.querySelector(".stat-item:nth-child(2) .stat-value");

// -----------------
// Funciones
// -----------------

// Cerrar modal
function cerrarModal(e) {
  if(e) e.preventDefault();
  document.querySelector(".content-modal").classList.remove("active");
}

// Abrir modal
function crearExamen() {
  document.querySelector(".content-modal").classList.add("active");
}

// Fetch user info
async function fetchUserInfo(email) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", email)
    .single();

  if (error) {
    console.error("Error al obtener la info del usuario:", error);
    return null;
  }
  return data;
}

// Fetch user exams
async function fetchUserExams(author) {
  const { data, error } = await supabase
    .from("exams")
    .select("*")
    .eq("author", author);

  if (error) {
    console.error("Error al obtener los exámenes del usuario:", error);
    return [];
  }
  return data;
}

// Renderizar exámenes
function renderizarExamenes(data) {
  const tbody = document.getElementById("examsTableBody");
  tbody.innerHTML = "";
  data.forEach(examen => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="exam-name">${examen.name}</td>
      <td>${examen.author}</td>
      <td>${examen.deadline || "-"}</td>
      <td>${examen.duration || "-"}</td>
      <td><span class="badge ${examen.status === 'publicado' ? 'badge-published' : 'badge-draft'}">${examen.status}</span></td>
      <td class="actions">
        <button class="btn-small btn-edit" onclick="editarExamen(${examen.id})">Editar</button>
        ${examen.status === 'borrador' ? `<button class="btn-small btn-publish" onclick="publicarExamen(${examen.id})">Publicar</button>` : `<button class="btn-small btn-publish" onclick="despublicarExamen(${examen.id})">Despublicar</button>`}
        <button class="btn-small btn-delete" onclick="abrirModalEliminar(${examen.id})">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Crear examen
async function enviarExamen(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const description = document.getElementById("description").value.trim();
  const deadline = document.getElementById("deadline").value;
  
  const status = document.getElementById("status").value;

  if (!name) return alert("❌ Debes ingresar un nombre de examen");

  const { data, error } = await supabase.from("exams").insert([
    {
      name,
      description,
      deadline,
      author: email,
      status
    }
  ]);

  if (error) {
    console.error("Error al crear examen:", error);
    return alert("❌ Error al crear examen: " + error.message);
  }

  alert("✅ Examen creado correctamente!");
  cerrarModal();
  init(); // refresca la tabla
}

// -----------------
// Inicialización
// -----------------
async function init() {
  if (!isLoggedIn) return window.location.href = "/login";

  const userInfo = await fetchUserInfo(email);
  if (!userInfo) return;

  usernameElement[0].textContent = userInfo.username ? `@${userInfo.username}` : "@usuario";
  rolProfileStatElement.textContent = userInfo.rol;
  examsProfileStatElement.textContent = userInfo.total_exams + " examenes creados";
  emailElement[0].textContent = userInfo.email || "email no disponible";
  nameProfileElement[0].textContent = userInfo.name || "Nombre no disponible";
  nameProfileStatElement.textContent = userInfo.name || "Nombre no disponible";
  const createdAt = new Date(userInfo.created_at);
  createdAtElement.textContent = createdAt.toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" });

  const userExams = await fetchUserExams(userInfo.username);
  renderizarExamenes(userExams);
}

// Evento submit modal
document.querySelector(".modal-create-exam").addEventListener("submit", enviarExamen);

// Abrir modal de crear pregunta
function crearPregunta() {
  const modal = document.querySelector(".modal-create-question");
  modal.classList.add("active");
  cargarExamenesSelect();
}

// Cargar exámenes del usuario en el select del modal
async function cargarExamenesSelect() {
  const select = document.getElementById("examQuestion");
  const exams = await fetchUserExams(email);
  select.innerHTML = exams.map(exam => `<option value="${exam.id}">${exam.name}</option>`).join("");
}

// Enviar pregunta
document.getElementById("formCreateQuestion").addEventListener("submit", async (e) => {
  e.preventDefault();

  const exam_id = document.getElementById("examQuestion").value;
  const question = document.getElementById("questionText").value.trim();
  const answer = document.getElementById("opt1").value.trim(); // Opción correcta
  const options = [
    document.getElementById("opt1").value.trim(),
    document.getElementById("opt2").value.trim(),
    document.getElementById("opt3").value.trim(),
    document.getElementById("opt4").value.trim(),
  ];
  // const answer = document.getElementById("correctAnswer").value;
  // const imageFile = document.getElementById("imageQuestion").files[0];

  if (!question || options.some(o => !o)) return alert("❌ Completa todos los campos");

  const formData = new FormData();
  formData.append("data", JSON.stringify({
    exam_id,
    author: localStorage.getItem("username"),
    question,
    options,
    answer
  }));
  // if (imageFile) formData.append("image", imageFile);

  try {
    const res = await fetch("/questions", {
      method: "POST",
      body: formData,
      headers: {
        "Authorization": `Bearer ${accessToken}` // Si tu middleware usa token
      }
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Pregunta creada correctamente");
      document.getElementById("formCreateQuestion").reset();
      cerrarModal();
    } else {
      alert("❌ Error: " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("❌ Error enviando la pregunta");
  }
});

init();
