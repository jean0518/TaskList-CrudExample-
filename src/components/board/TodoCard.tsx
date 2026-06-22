import { useState } from "react";
import { ConfirmDialog } from "../UI/ConfirmDialog";
import type { Todo } from "../../types/todos";

interface Props {
    todo: Todo;
    onDelete: (id: string) => Promise<void>;
    onEdit: (todo: Todo) => void;
}

export const TodoCard = ({ todo, onDelete, onEdit }: Props) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        setDeleting(true);
        await onDelete(todo.id);
        setDeleting(false);
        setShowConfirm(false);
    };

    return (
        <>
            <div className="todo-card">
                <div className="todo-card-header">
                    <span className="todo-card-id">{todo.id}</span>
                    <div className="todo-card-actions">
                        <button
                            className="card-edit-btn"
                            onClick={() => onEdit(todo)}
                            title="Edit task"
                            type="button"
                        >
                            ✎
                        </button>
                        <button
                            className="card-delete-btn"
                            onClick={() => setShowConfirm(true)}
                            title="Delete task"
                            type="button"
                        >
                            ✕
                        </button>
                    </div>
                </div>
                <div className="todo-card-title">{todo.title}</div>
                <div className="todo-card-footer">
                    <span
                        className={`todo-card-status ${
                            todo.completed
                                ? "todo-card-status--done"
                                : "todo-card-status--pending"
                        }`}
                    >
                        {todo.completed ? "✓ Done" : "○ Pending"}
                    </span>
                </div>
            </div>

            <ConfirmDialog
                isOpen={showConfirm}
                title="Delete task?"
                message="This action cannot be undone."
                confirmLabel="Delete"
                cancelLabel="Cancel"
                variant="danger"
                loading={deleting}
                onConfirm={handleDelete}
                onCancel={() => setShowConfirm(false)}
            />
        </>
    );
};
