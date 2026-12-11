import { useState } from "react";
import { register } from "../services/auth";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await register({
        name,
        email,
        password,
        weight_kg: Number(weight),
        height_cm: Number(height),
      });

      setMessage("Cadastro realizado com sucesso!");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Erro ao realizar cadastro."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Criar conta no ORBE</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Peso (kg)"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          min="0.1"
          step="0.1"
          required
        />

        <input
          type="number"
          placeholder="Altura (cm)"
          value={height}
          onChange={(event) => setHeight(event.target.value)}
          min="1"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}
