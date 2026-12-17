import { createContext, useContext, useState } from "react";

interface WorkoutSession {
    dayId: number;
    backendSessionId?: number;
    dayName: string;
    currentExercise: number;
    currentSet: number;
    exerciseFinished: boolean;
    isResting: boolean;
    restEndsAt: number | null;
}

interface WorkoutSessionContextData {
    activeSession: WorkoutSession | null;
    setActiveSession: (session: WorkoutSession | null) => void;
}

const WorkoutSessionContext =
    createContext<WorkoutSessionContextData | undefined>(undefined);

export function WorkoutSessionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [activeSession, setActiveSessionState] =
        useState<WorkoutSession | null>(null);

    function setActiveSession(session: WorkoutSession | null) {
        setActiveSessionState((previous) => {
            if (!session) return null;

            return {
                ...session,
                backendSessionId:
                    session.backendSessionId ??
                    (previous?.dayId === session.dayId
                        ? previous.backendSessionId
                        : undefined),
            };
        });
    }

    return (
        <WorkoutSessionContext.Provider
            value={{ activeSession, setActiveSession }}
        >
            {children}
        </WorkoutSessionContext.Provider>
    );
}

export function useWorkoutSession() {
    const context = useContext(WorkoutSessionContext);

    if (!context) {
        throw new Error(
            "useWorkoutSession deve ser usado dentro de WorkoutSessionProvider."
        );
    }

    return context;
}