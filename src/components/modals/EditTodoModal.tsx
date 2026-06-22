import { useForm, type SubmitHandler } from "react-hook-form";
import type { CreateTodoData, Todo } from "../../types/todos";
import { zodResolver } from "@hookform/resolvers/zod";
import {schema, type FormValues,} from "../../models"
import { useEffect } from "react";
import { InputForm } from "../UI";

interface Props {
    isOpen: boolean;
    todo: Todo | null;
    loading: boolean; 
    onClose: () => void;
    onUpdate: (id: string, todo: Partial<CreateTodoData>) => Promise<void>;
}

export const EditTodoModal = ({isOpen, todo, loading, onClose, onUpdate}: Props) => {

     const {control, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
            resolver: zodResolver(schema),
            mode: "onBlur",
            defaultValues: {
                title: "",
                completed: false
            },
        });

    const onSubmitData: SubmitHandler<FormValues> = async (formData) => {
        if(!todo) return;
        await onUpdate(todo.id, formData)
        onClose();
    }

    useEffect(() => {
        if (todo) {
            reset({
                title: todo.title,
                completed: todo.completed,
            });
        }
    }, [todo, reset])
    if(!isOpen) return null;
    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Edit Task</h2>
                    <button className="modal-close" onClick={onClose} type="button">✕</button>
                </div>
                <form onSubmit={handleSubmit(onSubmitData)}>
                    <InputForm title="title" control={control} label="Title" type="text" error={errors.title}/>
                    <InputForm title="completed" control={control} label="Completed" type="checkbox" error={errors.completed}/>
                    <div className="modal-buttons">
                        <button className="btn btn-secondary" type="button" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" type="submit" disabled={loading}>
                            { loading ? "Updating..." : "Update"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
};