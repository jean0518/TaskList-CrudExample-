export interface ListaPaginacionProps {
    pageText: string;
    text: string;
    onPrev: () => void;
    onNext: () => void;
    onInicio?: () => void;
    isFirstPage?: boolean;
    isLastPage?: boolean;
}

export const ListaPaginacion = ({pageText, text, onPrev, onNext, onInicio, isFirstPage = false, isLastPage = false}: ListaPaginacionProps) => {
    return(
        <div className="pagination">
            <span className="page-text">{pageText}</span>
            <div className="pagination-buttons">
                <button className="btn btn-ghost btn-sm" onClick={onInicio} disabled={isFirstPage}>{text}</button>
                <button className="btn btn-ghost btn-sm" onClick={onPrev} disabled={isFirstPage}>{"←"}</button>
                <button className="btn btn-ghost btn-sm" onClick={onNext} disabled={isLastPage}>{"→"}</button>
            </div>
        </div>
    )
}
