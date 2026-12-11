import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "ORBE API",
      version: "1.0.0",
      description:
        "Documentação da API do ORBE, sistema de gerenciamento de treinos e hidratação.",
    },
    servers: [
      {
        url: "/",
        description: "Servidor atual",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    tags: [
      {
        name: "Usuários",
        description: "Cadastro de usuários",
      },
      {
        name: "Autenticação",
        description: "Login e geração de token JWT",
      },
      {
        name: "Treinos",
        description: "Gerenciamento dos treinos do usuário",
      },
      {
        name: "Dias do Treino",
        description: "Gerenciamento dos dias do treino",
      },
      {
        name: "Exercícios",
        description: "Catálogo de Exercícios",
      },
      {
        name: "Configurações de Exercícios",
        description: "Exercícios configurados em um dia de treino"
      },
      {
        name: "Sessões de Treino",
        description: "Gerenciamento das sessões de treino realizadas pelo usuário"
      },
      {
        name: "Séries Executadas",
        description: "Registro e gerenciamento das séries realizadas durante os treinos"
      },
      {
        name: "Hidratação",
        description: "Gerenciamento de consumo de água"
      },
    ],
  },
  apis: ["./src/modules/**/*.routes.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
