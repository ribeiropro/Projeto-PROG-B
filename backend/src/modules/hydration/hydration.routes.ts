import { Router } from "express";
import * as controller from "./hydration.controller";
import { requireAuth } from "../auth/auth.middleware";

const router = Router();

router.use(requireAuth);

/**
 * @openapi
 * /api/hydration:
 *   get:
 *     tags: 
 *       - Hidratação
 *     summary: Lista os registros de hidratação do usuário
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Registros encontrados
 */
router.get("/", controller.findAll);

/**
 * @openapi
 * /api/hydration:
 *   post:
 *     tags:
 *       - Hidratação
 *     summary: Registra um consumo de água
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - date
 *               - amount_ml
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-11-23"
 *               amount_ml:
 *                 type: integer
 *                 example: 500
 *     responses:
 *       201:
 *         description: Consumo registrado
 */
router.post("/", controller.create);

/**
 * @openapi
 * /api/hydration/{id}:
 *   get:
 *     tags:
 *       - Hidratação
 *     summary: Busca um registro de hidratação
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
 *         description: Registro encontrado
 *       404:
 *         description: Registro não encontrado
 */
router.get("/:id", controller.findById);

/**
 * @openapi
 * /api/hydration/{id}:
 *   put:
 *     tags:
 *       - Hidratação
 *     summary: Atualiza um registro de hidratação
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
 *               date:
 *                 type: string
 *                 format: date
 *               amount_ml:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Registro atualizado
 *       404:
 *         description: Registro não encontrado
 */
router.put("/:id", controller.update);

/**
 * @openapi
 * /api/hydration/{id}:
 *   delete:
 *     tags:
 *       - Hidratação
 *     summary: Exclui um registro de hidratação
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
 *         description: Registro excluído
 *       404:
 *         description: Registro não encontrado
 */
router.delete("/:id", controller.remove);

export default router;
