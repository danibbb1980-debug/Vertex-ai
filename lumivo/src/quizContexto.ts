import { createContext, useContext } from 'react'

export const QuizContexto = createContext<(gatilho: HTMLElement | null, origem?: string) => void>(() => {})
export const useAbrirQuiz = () => useContext(QuizContexto)
