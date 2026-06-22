import { TodoCard } from "../board/TodoCard";
import type { Todo } from "../../types/todos";

type ErrorType = Error | null;

interface Props {
    data: Todo[];
    loading: boolean;
    error: ErrorType;
    onDelete: (id:string) => Promise<void>
    onEdit: (todo: Todo) => void
}

export const TodoTable = ({data, loading, error, onDelete, onEdit}: Props) => {
    const eliminarDato = async (id:string) => {
       await onDelete(id)
    }

    if(loading){
        return <div className="table-loading">Loading tasks...</div>
    }
    if(error){
        return <div className="table-error">Error: {error.message}</div>
    }
    if(data.length === 0){
        return (
            <div className="table-empty">
                <div className="table-empty-icon">📋</div>
                <div className="table-empty-text">No tasks yet</div>
                <div className="table-empty-sub">Create your first task from the sidebar</div>
            </div>
        )
    }

    const pendingTodos = data.filter(t => !t.completed);
    const completedTodos = data.filter(t => t.completed);

    return (
        <div className="board">
            <div className="board-column">
                <div className="board-column-header">
                    <span className="board-column-title">
                        To Do
                        <span className="board-column-count">{pendingTodos.length}</span>
                    </span>
                </div>
                <div className="board-column-body">
                    {pendingTodos.length === 0 ? (
                        <div className="board-empty">
                            <div className="board-empty-icon">✅</div>
                            <div className="board-empty-text">All done!</div>
                        </div>
                    ) : (
                        pendingTodos.map(item => (
                            <TodoCard
                                key={item.id}
                                todo={item}
                                onDelete={eliminarDato}
                                onEdit={onEdit}
                            />
                        ))
                    )}
                </div>
            </div>

            <div className="board-column">
                <div className="board-column-header">
                    <span className="board-column-title">
                        Done
                        <span className="board-column-count">{completedTodos.length}</span>
                    </span>
                </div>
                <div className="board-column-body">
                    {completedTodos.length === 0 ? (
                        <div className="board-empty">
                            <div className="board-empty-icon">📝</div>
                            <div className="board-empty-text">No completed tasks</div>
                        </div>
                    ) : (
                        completedTodos.map(item => (
                            <TodoCard
                                key={item.id}
                                todo={item}
                                onDelete={eliminarDato}
                                onEdit={onEdit}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
