import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface Props {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
    variant?: "danger" | "primary";
    loading?: boolean;
}

export const ConfirmDialog = ({
    isOpen,
    title,
    message,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
    variant = "danger",
    loading = false,
}: Props) => {
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [isOpen, onCancel]);

    if (!isOpen) return null;

    return createPortal(
        <div
            className="modal-overlay"
            ref={overlayRef}
            onClick={onCancel}
        >
            <div
                className="confirm-dialog"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="confirm-dialog-title">{title}</h2>
                <p className="confirm-dialog-message">{message}</p>
                <div className="confirm-dialog-actions">
                    <button
                        className="btn btn-secondary"
                        onClick={onCancel}
                        disabled={loading}
                        type="button"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        className={`btn ${variant === "danger" ? "btn-danger" : "btn-primary"}`}
                        onClick={onConfirm}
                        disabled={loading}
                        type="button"
                    >
                        {loading ? `${confirmLabel}...` : confirmLabel}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};
