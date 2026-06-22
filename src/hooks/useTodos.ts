import { useEffect, useState } from "react";

import {
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
} from "../services";

import type {
    Todo,
    CreateTodoData,
} from "../types/todos";

import { API_ENDPOINTS } from "../constants/api";

type ErrorType = Error | null;

interface UseTodosReturn {
    todos: Todo[]; 
    loading: boolean;
    error: ErrorType;
    createNewTodo: (todo: CreateTodoData) => Promise<void>;

    updateExistingTodo: (
        id: string,
        todo: Partial<CreateTodoData>
    ) => Promise<void>;

    deleteExistingTodo: (
        id: string
    ) => Promise<void>;
}

export const useTodo = (): UseTodosReturn => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ErrorType>(null);

    const fetchAllTodos = async (): Promise<void> => {
    try {
        setLoading(true);
        setError(null);

        const response = await fetchTodos(
            API_ENDPOINTS.TODOS.LIST
        );

        if (response.success && response.data) {
            setTodos(response.data);
        } else {
            setError(new Error(response.error || 'Error desconocido'));
        }

    } catch (error) {

        const errorMessage =
            error instanceof Error
                ? error.message
                : "Error desconocido";

        setError(new Error (errorMessage));

    } finally {
        setLoading(false);
    }
    };

    const createNewTodo = async (
        todo: CreateTodoData
    ): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await createTodo(todo);

            if(!response.success){
                throw new Error(response.error || "Error al crear registro");
            };
            await fetchAllTodos();
        } catch (error) {
            const errorMessage =
            error instanceof Error
                ? error.message
                : "Error desconocido";
            setError(new Error (errorMessage));
        }finally{
            setLoading(false);
        }
    };

    const deleteExistingTodo = async ( 
        id: string
    ): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            const response = await deleteTodo(id)

            if (!response.success) {
                throw new Error(response.error || "Error al eliminar el dato")
            };
            await fetchAllTodos();
        } catch (error) {
            const errorMessage =
            error instanceof Error
                ? error.message
                : "Error desconocido";
            setError(new Error (errorMessage));
        }finally{
            setLoading(false);
        }
    };
    const updateExistingTodo = async (
        id: string, 
        todo: Partial<CreateTodoData>
    ): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            const response = await updateTodo(id, todo)

            if (!response.success) {
                throw new Error(response.error || "Error al editar datos")
            };
            await fetchAllTodos();
        } catch (error) {
            const errorMessage =
            error instanceof Error
                ? error.message
                : "Error desconocido";
            setError(new Error (errorMessage));
        }finally{
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchAllTodos();
    }, []);
    return {todos, loading, error, createNewTodo, updateExistingTodo, deleteExistingTodo};
}