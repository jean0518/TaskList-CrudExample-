import { useState, useMemo } from "react";
import CustomForm from "../components/forms/CustomForm"
import { TodoTable } from "../components/table/TodoTable"
import { useTodo } from "../hooks/useTodos"
import type { Todo } from "../types/todos";
import { EditTodoModal } from "../components/modals/EditTodoModal";
import { ListaPaginacion } from "../components/UI/Lista/ListaPaginacion";

interface Props {
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
}

type FilterStatus = 'all' | 'pending' | 'completed';

export const CrudPage = ({ theme, onToggleTheme }: Props) => {
    const [editingTodo, setEdtingTodo] = useState<Todo | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const {todos, loading, error, createNewTodo, deleteExistingTodo, updateExistingTodo} = useTodo();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

    const [page, setPage] = useState(1);
    const limit = 8;

    const processedTodos = useMemo(() => {
        return [...todos]
            .reverse()
            .filter(t => {
                if (searchTerm && !t.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
                if (filterStatus === 'pending' && t.completed) return false;
                if (filterStatus === 'completed' && !t.completed) return false;
                return true;
            });
    }, [todos, searchTerm, filterStatus]);

    const totalItem = processedTodos.length;
    const totalPage = Math.ceil(totalItem / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedTodos = processedTodos.slice(startIndex, endIndex);

    const handleClickNext = () => {
            setPage((prev) => Math.min(prev + 1, totalPage));
        }
    const handleClickPrev = () => {
            setPage((prev) => Math.max(prev - 1, 1));
    }
    const handleClickInicio = () => {
            setPage(1);
    }
    const handleCloseModal = () => {
            setIsModalOpen(false);
            setEdtingTodo(null);
        };
    const handleOpenEditModal = (todo: Todo) => {
            setEdtingTodo(todo);
            setIsModalOpen(true);
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setPage(1);
    };

    const handleFilterChange = (status: FilterStatus) => {
        setFilterStatus(status);
        setPage(1);
    };

    return (
        <div className="crud-container">
            <header className="crud-header">
                <div className="crud-header-left">
                    <h1>Task Board</h1>
                    <p>Manage your tasks professionally</p>
                </div>
                <div className="crud-header-center">
                    <div className="search-bar">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search tasks..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                        {searchTerm && (
                            <button
                                className="search-clear"
                                onClick={() => { setSearchTerm(''); setPage(1); }}
                                type="button"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>
                <button className="theme-toggle" onClick={onToggleTheme} title="Toggle theme">
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
            </header>

            <div className="crud-layout">
                <aside className="crud-sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Filters</h3>
                        <div className="filter-pills">
                            {(['all', 'pending', 'completed'] as FilterStatus[]).map(status => (
                                <button
                                    key={status}
                                    className={`filter-pill ${filterStatus === status ? 'filter-pill--active' : ''}`}
                                    onClick={() => handleFilterChange(status)}
                                    type="button"
                                >
                                    {status === 'all' ? 'All' : status === 'pending' ? 'Pending' : 'Completed'}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="sidebar-divider" />
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">New Task</h3>
                        <CustomForm onCreate={createNewTodo} loading={loading}/>
                    </div>
                </aside>

                <main className="crud-main">
                    <div className="crud-card">
                        <TodoTable data={paginatedTodos} loading={loading} error={error} onDelete={deleteExistingTodo} onEdit={handleOpenEditModal}/>
                        {processedTodos.length > limit && (
                            <ListaPaginacion
                                pageText={`Page ${page} of ${totalPage} (${totalItem} tasks)`}
                                text="First"
                                onNext={handleClickNext}
                                onPrev={handleClickPrev}
                                onInicio={handleClickInicio}
                                isFirstPage={page === 1}
                                isLastPage={page === totalPage}
                            />
                        )}
                    </div>
                </main>
            </div>

            <EditTodoModal isOpen={isModalOpen} todo={editingTodo} loading={loading} onClose={handleCloseModal} onUpdate={updateExistingTodo}/>
        </div>
    )
}
