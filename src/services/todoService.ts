import { API_ENDPOINTS } from "../constants/api";
import type { CreateTodoData, Todo } from "../types/todos";
import type { ApiResponse } from "../types/apiResponse";
import { createSuccessResponse, createErrorResponse } from "../types/apiResponse";

/**
 * CAPA DE SERVICIOS - TODO SERVICE
 * 
 * Responsabilidad: Centralizar toda lógica de API para Todos
 * Patrón: Cada función = una operación CRUD
 * 
 * Ventaja: Si la API cambia, editas aquí, no en 10 componentes
 */

/**
 * Obtener lista de todos con paginación
 * 
 */

export const fetchTodos = async (
    URL: string
): Promise<ApiResponse<Todo[]>> => {
    try {
        const response = await fetch(URL);

        if(!response.ok){
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();

        //validación de array
        if(!Array.isArray(data)){
            throw new Error(`Respuesta invalida: se esperaba array de la consulta`)
        }

        return createSuccessResponse(data);
    } catch (error) {
        console.error(`[todoService.fetchTodos] Error:`, error);

        const errorMessage = error instanceof Error ? error.message : `Error desconocido`;

        return createErrorResponse(errorMessage)
    }
};

/**
 * Obtener un todo específico por ID
 * 
 * @param id - ID del todo
 * @returns Promise<ApiResponse<Todo>> - Todo específico o error
 */

export const getFetchById = async (id: number): Promise<ApiResponse<Todo>> => {
    try {
        const response = await fetch(API_ENDPOINTS.TODOS.DETAIL(id));

        if(!response.ok){
            throw new Error(`HTTP ${response.status}: No encontrado`);
        }

        const data = await response.json();

        return createSuccessResponse(data);
    } catch (error) {
        console.error(`[todoService.getFetchById] Error:`, error);

        const errorMessage = error instanceof Error ? error.message : `Error desconocido`;

        return createErrorResponse(errorMessage);
    }
};


/**
 * Crear un nuevo todo
 * 
 * @param todo - Datos del todo (sin ID, el servidor lo genera)
 * @returns Promise<ApiResponse<Todo>> - El todo creado con ID, o error
 */
export const createTodo = async (
    todo: CreateTodoData
): Promise<ApiResponse<Todo>> => {
        try {
            const response = await fetch(API_ENDPOINTS.TODOS.CREATE, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(todo)
            });
            if(!response.ok){
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            return createSuccessResponse(data);
        }catch (error) {
            console.error(`[todoService.createTodo] Error:`, error);
            const errorMessage = error instanceof Error ? error.message : `Error desconocido`;
            return createErrorResponse(errorMessage);
        }
    }   

/**
 * Actualizar un todo existente
 * 
 * @param id - ID del todo
 * @param todo - Datos a actualizar
 * @returns Promise<ApiResponse<Todo>>
 */

export const updateTodo = async (
    id: string, 
    todo: Partial<CreateTodoData>
    ): Promise<ApiResponse<Todo>> => {
    try{
        const response = await fetch(API_ENDPOINTS.TODOS.UPDATE(id), {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(todo)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();
        return createSuccessResponse(data);
    }catch(error){
        console.error(`[todoService.updateTodo] Error:`, error)

        const errorMessage = error instanceof Error ? error.message : `Error desconocido`;
        return createErrorResponse(errorMessage);
    }
}


/**
 * Eliminar un todo
 * 
 * @param id - ID del todo
 * @returns Promise<ApiResponse<null>>
 */

export const deleteTodo = async (
    id: string
    ): Promise<ApiResponse<null>> => {
    try {
        const response = await fetch(API_ENDPOINTS.TODOS.DELETE(id), {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        return createSuccessResponse(null)
    } catch (error) {
        console.error(`[todoService.deleteTodo] Error:`, error)

        const errorMessage = error instanceof Error ? error.message : `Error desconocido`;
        return createErrorResponse(errorMessage);
    }
}

