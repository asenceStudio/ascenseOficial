// ==========================
//  Importaciones
// ==========================
const http = require("http");
const https = require("https");
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs").promises;
const fsSync = require("fs");
const socketIo = require("socket.io");
const cors = require("cors");
const supabase = require("./supabase"); // 👈 Cliente supabase configurado

const app = express();
const puertoHttp = 80;
const puertoHttps = 443;

// ==========================
//  Certificados HTTPS
// ==========================
const options = {
  key: fsSync.readFileSync("/etc/letsencrypt/live/ascense.net/privkey.pem"),
  cert: fsSync.readFileSync("/etc/letsencrypt/live/ascense.net/fullchain.pem"),
};

// ==========================
//  Configuración de Multer
// ==========================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // 👈 Carpeta donde se guardarán las imágenes
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // 👈 Nombre único
  },
});

const upload = multer({ storage });

// ==========================
//  Servidores
// ==========================
const httpsServer = https.createServer(options, app);

// Redirigir HTTP -> HTTPS
http
  .createServer((req, res) => {
    res.writeHead(301, { Location: "https://" + req.headers.host + req.url });
    res.end();
  })
  .listen(puertoHttp);

// ==========================
//  Middlewares
// ==========================
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // 👈 Servir imágenes
app.use(express.static(path.join(__dirname, "public")));

// ==========================
//  Middleware de autenticación
// ==========================
async function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "Token no proporcionado" });

  const token = authHeader.split(" ")[1];
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }

  req.user = data.user;
  next();
}

// ==========================
//  Rutas estáticas
// ==========================
const rutas = [
  ["", "index.html"],
  ["register", "register.html"],
  ["login", "login.html"],
  ["comunidad", "mantenimiento.html"],
  ["comunidadAdmin", "comunidad.html"],
  ["acerca", "mantenimiento.html"],
  ["admin", "admin.html"],
  ["usuarios", "mantenimiento.htmlhtml"],
  ["crear", "mantenimiento.html"],
  ["tareas", "mantenimiento.html"],
  ["calendario", "mantenimiento.html"],
  ["chat", "mantenimiento.html"],
  ["examenes", "examenes.html"],
  ["examen", "examen.html"],
  ["editor", "mantenimiento.html"],
  ["panel", "panel-examenes.html"],
  ["recursos", "mantenimiento.html"],
  ["recursos/crear", "mantenimiento.html"],
];

rutas.forEach(([ruta, archivo]) => {
  app.get(`/${ruta}`, (req, res) => res.sendFile(path.join(__dirname, "views", archivo)));
});

// ==========================
//  API: Exámenes
// ==========================
app.get("/exams", async (req, res) => {
  const { data, error } = await supabase.from("exams").select("*");
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.post("/exams", authMiddleware, async (req, res) => {
  const { name, author, description, deadline, status } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Verifica que tengas los campos requeridos" });
  }

  try {
    const { data, error } = await supabase
      .from("exams")
      .insert([
        {
          name,
          author,
          description,
          deadline,
          user_id: req.user.id,
          status
        },
      ])
      .select();

    if (error) return res.status(400).json({ error: error.message });

    res.json({
      message: "El examen ha sido creado con éxito",
      exam: data[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================
//  API: Preguntas (con imagen)
// ==========================
app.get("/questions/:examId", async (req, res) => {
  const examId = req.params.examId;
  const { data, error } = await supabase.from("questions").select("*").eq("exam_id", examId);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.post("/questions", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);

    if (!req.body.data) {
      return res.status(400).json({ error: "No se recibió 'data' en la petición." });
    }

    const { exam_id, author, question, options, answer } = JSON.parse(req.body.data);

    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`; // 👈 Ruta pública de la imagen
    }

    const { data, error } = await supabase
      .from("questions")
      .insert([
        {
          exam_id,
          question,
          options,
          answer,
          imageFile: imagePath, // 👈 Guarda la ruta en la DB
          author,

        },
      ])
      .select();

    if (error) return res.status(400).json({ error: error.message });

    res.json({
      message: "Pregunta añadida correctamente",
      pregunta: data[0],
    });
  } catch (error) {
    console.error("Error al procesar pregunta:", error);
    res.status(500).json({ error: error.message });
  }
});

// ==========================
//  Middleware 404
// ==========================
app.use((req, res) => {
  if (req.query.nombre === "mario") {
    return res.sendFile(path.join(__dirname, "views", "panel-examenes.html"));
  }
  res.sendFile(path.join(__dirname, "views", "no-page.html"));
});


// ==========================
//  Iniciar servidor
// ==========================
httpsServer.listen(puertoHttps, () => {
  console.log(`✅ Servidor HTTPS corriendo en https://ascense.net`);
});
