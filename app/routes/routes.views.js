import { Router } from "express";
import { 
    getLogin, postLogin,
    getMenu, logout,
    getUsuarios,
    getNuevoUsuario, postCrearUsuario,
    getEditarUsuario, postEditarUsuario,
    postEliminarUsuario
} from "../controllers/controller.views.js";
import { verificarSesion } from "../middleware/auth.middleware.js";

const router = Router();

// ============================================
// RUTAS DE AUTENTICACIÓN (sin protección)
// ============================================
// GET / - Muestra formulario de login
router.get("/", getLogin);

// POST /login - Procesa credenciales de login
router.post("/login", postLogin);

// ============================================
// RUTAS PROTEGIDAS (requieren sesión activa)
// ============================================
// GET /menu - Menú principal
router.get("/menu", verificarSesion, getMenu);

// GET /logout - Cierra sesión (no requiere verificación)
router.get("/logout", logout);

// ============================================
// CRUD DE USUARIOS
// ============================================
// Listar todos los usuarios
router.get("/usuarios", verificarSesion, getUsuarios);

// Crear nuevo usuario
router.get("/usuarios/nuevo", verificarSesion, getNuevoUsuario);
router.post("/usuarios/crear", verificarSesion, postCrearUsuario);

// Editar usuario existente
router.get("/usuarios/editar/:id", verificarSesion, getEditarUsuario);
router.post("/usuarios/editar", verificarSesion, postEditarUsuario);

// Eliminar usuario
router.post("/usuarios/eliminar", verificarSesion, postEliminarUsuario);

export default router;
