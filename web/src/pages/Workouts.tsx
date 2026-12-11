import { useEffect, useState } from "react";
import {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout,
} from "../services/workouts";
import type { Workout } from "../types";
import { useNavigate } from "react-router-dom";
import "./Workouts.css";

export default function Workouts() {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadWorkouts() {
    try {
      const data = await getWorkouts();
      setWorkouts(data);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Erro ao carregar treinos."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWorkouts();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      await createWorkout({ title });
      setTitle("");
      setMessage("Treino criado com sucesso!");
      await loadWorkouts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Erro ao criar treino."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(id: number) {
    setMessage("");
    setSaving(true);

    try {
      await updateWorkout(id, { title: editingTitle });
      setEditingId(null);
      setEditingTitle("");
      setMessage("Treino atualizado com sucesso!");
      await loadWorkouts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Erro ao atualizar treino."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(workout: Workout) {
    setMessage("");
    setSaving(true);

    try {
      await updateWorkout(workout.id, {
        is_active: !workout.is_active,
      });
      setMessage("Status atualizado com sucesso!");
      await loadWorkouts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Erro ao atualizar status."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
        "Tem certeza que deseja excluir este treino?"
    );

    if (!confirmed) return;

    setMessage("");
    setSaving(true);

    try {
        await deleteWorkout(id);
        setMessage("Treino excluído com sucesso!");
        await loadWorkouts();
    } catch (error) {
        setMessage(
        error instanceof Error
            ? error.message
            : "Erro ao excluir treino."
        );
    } finally {
        setSaving(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  if (loading) {
    return (
      <div className="workouts-page">
        <p>Carregando treinos...</p>
      </div>
    );
  }

  return (
    <div className="workouts-page">
      <div className="workouts-header">
        <h1>Meus treinos</h1>

        <button className="logout-button" onClick={handleLogout}>
          Sair
        </button>
      </div>

      <form className="create-workout" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do treino"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Criar treino"}
        </button>
      </form>

      {message && <p className="workout-message">{message}</p>}

      {workouts.length === 0 ? (
        <p>Você ainda não possui treinos cadastrados.</p>
      ) : (
        <div className="workouts-list">
          {workouts.map((workout) => (
            <div
              className="workout-card"
              key={workout.id}
              onClick={(event) => {
                const target = event.target as HTMLElement;

                if (target.closest("button, input")) return;

                navigate(`/workouts/${workout.id}`);
              }}
            >
              <div className="workout-menu-container">
                <button
                  className="workout-menu-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setOpenMenuId(
                      openMenuId === workout.id ? null : workout.id
                    );
                  }}
                >
                  ⋮
                </button>

                {openMenuId === workout.id && (
                  <div className="workout-menu">
                    <button
                      onClick={() => {
                        setEditingId(workout.id);
                        setEditingTitle(workout.title);
                        setOpenMenuId(null);
                      }}
                    >
                      Editar nome
                    </button>

                    <button
                      onClick={() => {
                        handleToggleStatus(workout);
                        setOpenMenuId(null);
                      }}
                    >
                      {workout.is_active ? "Desativar" : "Ativar"}
                    </button>

                    <button
                      className="danger"
                      onClick={() => {
                        setOpenMenuId(null);
                        handleDelete(workout.id);
                      }}
                    >
                      Excluir
                    </button>
                  </div>
                )}
              </div>
              {editingId === workout.id ? (
                <>
                  <input
                    value={editingTitle}
                    onChange={(event) => setEditingTitle(event.target.value)}
                    required
                  />

                  <div className="workout-actions">
                    <button
                      onClick={() => handleUpdate(workout.id)}
                      disabled={saving}
                    >
                      Salvar
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      disabled={saving}
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2>{workout.title}</h2>

                  <p>
                    Status: {workout.is_active ? "Ativo" : "Inativo"}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}