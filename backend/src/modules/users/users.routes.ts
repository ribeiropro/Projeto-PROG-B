import { Router } from "express";
import * as usersController from "./users.controller";
import { requireAuth } from "../auth/auth.middleware";
import { uploadProfileImage } from "../../middlewares/upload.middleware";

const router = Router();

/**
 * @openapi
 * /api/users/register:
 *   post:
 *     tags:
 *       - Usuários
 *     summary: Cadastrar um novo usuário
 *     description: Cria um usuário e armazena sua senha protegida por bcrypt.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - weight_kg
 *               - height_cm
 *             properties:
 *               name:
 *                 type: string
 *                 example: Usuario Teste
 *               email:
 *                 type: string
 *                 format: email
 *                 example: teste.orbe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SenhaTeste123!
 *               weight_kg:
 *                 type: number
 *                 example: 70
 *               height_cm:
 *                 type: number
 *                 example: 175
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 *       409:
 *         description: E-mail já cadastrado
 *       500:
 *         description: Erro interno do servidor
 */
router.post("/register", usersController.register);

/**
 * @openapi
 * /api/users/me:
 *   get:
 *     tags:
 *       - Usuários
 *     summary: Buscar dados do usuário autenticado
 *     description: Retorna os dados do usuário identificado pelo token JWT.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dados do usuário retornados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: Usuario Teste
 *                     email:
 *                       type: string
 *                       example: teste.orbe@example.com
 *                     weight_kg:
 *                       type: number
 *                       example: 70
 *                     height_cm:
 *                       type: number
 *                       example: 175
 *                     created_at:
 *                       type: string
 *                       format: date-time
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get("/me", requireAuth, usersController.findMe);

/**
 * @openapi
 * /api/users/hydration-goal:
 *   put:
 *     tags:
 *       - Usuários
 *     summary: Atualizar meta diária de hidratação
 *     description: Atualiza a meta de hidratação do usuário autenticado.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hydration_goal_ml
 *             properties:
 *               hydration_goal_ml:
 *                 type: integer
 *                 example: 2500
 *     responses:
 *       200:
 *         description: Meta atualizada com sucesso
 *       400:
 *         description: Meta inválida
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Usuário não encontrado
 */
router.put("/hydration-goal", requireAuth, usersController.updateHydrationGoal);


/**
 * @openapi
 * /api/users/profile:
 *   put:
 *     tags:
 *       - Usuários
 *     summary: Atualizar perfil
 *     description: Atualiza nome, peso e altura do usuário autenticado.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - weight_kg
 *               - height_cm
 *             properties:
 *               name:
 *                 type: string
 *                 example: Usuario Teste
 *               weight_kg:
 *                 type: number
 *                 example: 70
 *               height_cm:
 *                 type: number
 *                 example: 175
 *     responses:
 *       200:
 *         description: Perfil atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Usuário não encontrado
 */
router.put("/profile", requireAuth, usersController.updateProfile);


/**
 * @openapi
 * /api/users/profile/photo:
 *   put:
 *     tags:
 *       - Usuários
 *     summary: Atualizar foto de perfil
 *     description: Envia uma nova foto para o usuário autenticado.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Foto atualizada com sucesso
 *       400:
 *         description: Imagem inválida ou ausente
 *       401:
 *         description: Token inválido
 */
router.put("/profile/photo", requireAuth, uploadProfileImage.single("image"), usersController.updateProfileImage);

/**
 * @openapi
 * /api/users/profile/photo:
 *   get:
 *     tags:
 *       - Usuários
 *     summary: Buscar foto de perfil
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Imagem do perfil
 *         content:
 *           image/jpeg:
 *             schema:
 *               type: string
 *               format: binary
 *       401:
 *         description: Token inválido
 *       404:
 *         description: Foto não encontrada
 */
router.get("/profile/photo", requireAuth, usersController.findProfileImage);

export default router;