import { useEffect, useState } from "react";
import {
    getHydration,
    createHydration,
    updateHydration,
    deleteHydration,
} from "../services/hydration";
import type { Hydration as HydrationRecord } from "../types";
import "./Hydration.css";
import { getCurrentUser, updateHydrationGoal } from "../services/users";

export default function Hydration() {
    const [records, setRecords] = useState<HydrationRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const [goal, setGoal] = useState("2500");
    const [userWeight, setUserWeight] = useState<number | null>(null);
    const [amount, setAmount] = useState("250");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingAmount, setEditingAmount] = useState("");

    useEffect(() => {
        loadHydration();
    }, []);

    async function loadHydration() {
        try {
            const [data, user] = await Promise.all([
                getHydration(),
                getCurrentUser(),
            ]);

            setRecords(data);
            setUserWeight(user.weight_kg);

            setGoal(
                String(
                    user.hydration_goal_ml ??
                    Math.round(user.weight_kg * 35)
                )
            );
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao carregar hidratação."
            );
        } finally {
            setLoading(false);
        }
    }

    const today = new Date().toLocaleDateString("en-CA");

    const todayRecords = records.filter(
        (record) => record.date.slice(0, 10) === today
    );

    const totalToday = todayRecords.reduce(
        (total, record) => total + record.amount_ml,
        0
    );

    const weeklyData = Array.from({ length: 7 }, (_, index) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - index));

        const dateString = date.toLocaleDateString("en-CA");

        const total = records
            .filter((record) => record.date.slice(0, 10) === dateString)
            .reduce((sum, record) => sum + record.amount_ml, 0);

        return {
            date: dateString,
            day: date.toLocaleDateString("pt-BR", {
                weekday: "short",
            }),
            total,
        };
    });

    const progress =
        Number(goal) > 0
            ? Math.min((totalToday / Number(goal)) * 100, 100)
            : 0;

    const remaining = Math.max(Number(goal) - totalToday, 0);

    async function handleCreate(event: React.FormEvent) {
        event.preventDefault();

        try {
            const record = await createHydration({
                date: today,
                amount_ml: Number(amount),
            });

            setRecords((current) => [record, ...current]);
            setAmount("250");
            setMessage("Consumo registrado com sucesso!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao registrar consumo."
            );
        }
    }

    async function handleUpdate(id: number) {
        try {
            const updated = await updateHydration(id, {
                amount_ml: Number(editingAmount),
            });

            setRecords((current) =>
                current.map((record) =>
                    record.id === id ? updated : record
                )
            );

            setEditingId(null);
            setMessage("Registro atualizado!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao atualizar registro."
            );
        }
    }

    async function handleDelete(id: number) {
        if (!window.confirm("Excluir este registro de hidratação?")) {
            return;
        }

        try {
            await deleteHydration(id);

            setRecords((current) =>
                current.filter((record) => record.id !== id)
            );

            setMessage("Registro excluído!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao excluir registro."
            );
        }
    }

    async function handleSaveGoal() {
        const goalMl = Number(goal);

        if (!Number.isInteger(goalMl) || goalMl <= 0) {
            setMessage("Informe uma meta válida em ml.");
            return;
        }

        try {
            await updateHydrationGoal(goalMl);
            setMessage("Meta diária salva com sucesso!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao salvar meta."
            );
        }
    }

    if (loading) {
        return <p>Carregando hidratação...</p>;
    }

    return (
        <div className="hydration-page">
            <h1>Hidratação</h1>
            <p>Acompanhe seu consumo diário de água.</p>

            {message && <p>{message}</p>}

            <section className="hydration-summary">
                <h2>Consumo de hoje</h2>

                <h3>
                    {(totalToday / 1000).toFixed(2)} L
                </h3>

                <p>
                    Meta: {(Number(goal) / 1000).toFixed(2)} L
                </p>

                {userWeight !== null && (
                    <p>
                        Meta estimada com base no peso cadastrado ({userWeight} kg).
                    </p>
                )}

                <div className="hydration-progress">
                    <div
                        className="hydration-progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <p>{progress.toFixed(0)}% da meta</p>

                <section className="hydration-weekly">
                    <h2>Consumo nos últimos 7 dias</h2>

                    {weeklyData.map((item) => (
                        <div className="hydration-weekly-item" key={item.date}>
                            <span>{item.day}</span>

                            <div className="hydration-weekly-bar">
                                <div
                                    className="hydration-weekly-fill"
                                    style={{
                                        width: `${Math.min(
                                            (item.total / Number(goal)) * 100,
                                            100
                                        )}%`,
                                    }}
                                />
                            </div>

                            <span>{item.total} ml</span>
                        </div>
                    ))}
                </section>

                <p>
                    {remaining > 0
                        ? `Faltam ${remaining} ml para atingir a meta.`
                        : "Meta diária atingida!"}
                </p>

                <label>Meta diária (ml)</label>
                <input
                    type="number"
                    min="1"
                    value={goal}
                    onChange={(event) => setGoal(event.target.value)}
                />

                <button onClick={handleSaveGoal}>
                    Salvar meta
                </button>

            </section>

            <section className="hydration-register">
                <h2>Registrar consumo</h2>

                <form onSubmit={handleCreate}>
                    <input
                        type="number"
                        min="1"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        required
                    />

                    <span>ml</span>

                    <button type="submit">
                        Adicionar água
                    </button>
                </form>
            </section>

            <section className="hydration-history">
                <h2>Histórico de consumo</h2>

                {records.length === 0 ? (
                    <p>Nenhum consumo registrado.</p>
                ) : (
                    records.map((record) => (
                        <div
                            className="hydration-record"
                            key={record.id}
                        >
                            <div>
                                <strong>
                                    {record.amount_ml} ml
                                </strong>

                                <p>
                                    {new Date(
                                        `${record.date.slice(0, 10)}T00:00:00`
                                    ).toLocaleDateString("pt-BR")}
                                </p>
                            </div>

                            {editingId === record.id ? (
                                <div>
                                    <input
                                        type="number"
                                        min="1"
                                        value={editingAmount}
                                        onChange={(event) =>
                                            setEditingAmount(event.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() => handleUpdate(record.id)}
                                    >
                                        Salvar
                                    </button>

                                    <button
                                        onClick={() => setEditingId(null)}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <button
                                        onClick={() => {
                                            setEditingId(record.id);
                                            setEditingAmount(
                                                String(record.amount_ml)
                                            );
                                        }}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => handleDelete(record.id)}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </section>
        </div>
    );
}