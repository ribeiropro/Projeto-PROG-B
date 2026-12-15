import multer from "multer";

// Armazena a imagem temporariamente na memória
const storage = multer.memoryStorage();

export const uploadProfileImage = multer({
  storage,

  // Limite de 5 MB
  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  // Aceita apenas imagens
  fileFilter: (req, file, callback) => {
    const allowedTypes = ["image/jpeg"];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Formato de imagem não permitido.")
      );
    }

    callback(null, true);
  },
});
