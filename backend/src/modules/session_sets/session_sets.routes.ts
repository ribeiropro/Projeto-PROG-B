import { Router } from "express";
import * as controller from "./session_sets.controller";
import { requireAuth } from "../auth/auth.middleware";

const router = Router();

router.use(requireAuth);

/**
 * @openapi
 * /api/session-sets/session/{sessionId}:
 *   get:
 *     tags:
 *       - Séries Executadas
 *     summary: Lista as séries de uma sessão
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de séries
 */
router.get("/session/:sessionId", controller.findAll);

/**
 * @openapi
 * /api/session-sets/{id}:
 *   get:
 *     tags:
 *       - Séries Executadas
 *     summary: Busca uma série específica
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Série encontrada
 *       404:
 *         description: Série não encontrada
 */
router.get("/:id", controller.findById);

/**
 * @openapi
 * /api/session-sets:
 *   post:
 *     tags:
 *       - Séries Executadas
 *     summary: Registra uma série executada
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - session_id
 *               - workout_exercise_id
 *               - set_number
 *               - reps_done
 *             properties:
 *               session_id:
 *                 type: integer
 *               workout_exercise_id:
 *                 type: integer
 *               set_number:
 *                 type: integer
 *               reps_done:
 *                 type: integer
 *               loads_used:
 *                 type: number
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Série registrada
 */
router.post("/", controller.create);

/**
 * @openapi
 * /api/session-sets/{id}:
 *   put:
 *     tags:
 *       - Séries Executadas
 *     summary: Atualiza uma série executada
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reps_done:
 *                 type: integer
 *               loads_used:
 *                 type: number
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Série atualizada
 */
router.put("/:id", controller.update);

/**
 * @openapi
 * /api/session-sets/{id}:
 *   delete:
 *     tags:
 *       - Séries Executadas
 *     summary: Exclui uma série executada
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Série excluída
 *       404:
 *         description: Série não encontrada
 */
router.delete("/:id", controller.remove);

export default router;
