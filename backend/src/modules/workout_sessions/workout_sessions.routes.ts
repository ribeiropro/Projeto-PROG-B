import { Router } from "express";
import * as controller from "./workout_sessions.controller";
import { requireAuth } from "../auth/auth.middleware";

const router = Router();

router.use(requireAuth);

/**
 * @openapi
 * /api/workout-sessions:
 *   get:
 *     tags:
 *       - Sessões de Treino
 *     summary: Lista as sessões de treino do usuário
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de sessões
 */
router.get("/", controller.findAll);

/**
 * @openapi
 * /api/workout-sessions:
 *   post:
 *     tags:
 *       - Sessões de Treino
 *     summary: Cria uma sessão de treino
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - workout_day_id
 *             properties:
 *               workout_day_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Sessão criada
 */
router.post("/", controller.create);

/**
 * @openapi
 * /api/workout-sessions/{id}:
 *   get:
 *     tags:
 *       - Sessões de Treino
 *     summary: Busca uma sessão específica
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
 *         description: Sessão encontrada
 *       404:
 *         description: Sessão não encontrada
 */
router.get("/:id", controller.findById);

/**
 * @openapi
 * /api/workout-sessions/{id}/finish:
 *   put:
 *     tags:
 *       - Sessões de Treino
 *     summary: Finaliza uma sessão de treino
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
 *         description: Sessão finalizada
 *       409:
 *         description: Sessão já finalizada
 */
router.put("/:id/finish", controller.finish);

/**
 * @openapi
 * /api/workout-sessions/{id}:
 *   delete:
 *     tags:
 *       - Sessões de Treino
 *     summary: Exclui uma sessão de treino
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
 *         description: Sessão excluída
 *       404:
 *         description: Sessão não encontrada
 */
router.delete("/:id", controller.remove);

export default router;
