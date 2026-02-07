/**
 * File: components/FilterInput.tsx
 */
interface Props {
  filterValue: string;
  onFilterChange: (v: string) => void;
  sortValue: string;
  onSortChange: (v: string) => void;
  isAsc: boolean;
  onToggleDir: () => void;
}

export default function FilterInput({
  filterValue,
  onFilterChange,
  sortValue,
  onSortChange,
  isAsc,
  onToggleDir
}: Props) {
  return (
    <div className="row g-3 my-4">
      {/* Buscador principal amb botó d'esborrar */}
      <div className="col-12 col-md-7">
        <div className="input-group shadow-sm border rounded-3 overflow-hidden bg-white">
          <span className="input-group-text bg-white border-0 text-muted ps-3">
            <i className="bi bi-search"></i>
          </span>
          <input
            className="form-control border-0 ps-2 shadow-none"
            placeholder="Cerca per nom, usuari o DNI..."
            value={filterValue}
            onChange={(e) => onFilterChange(e.target.value)}
          />
          {filterValue && (
            <button 
              className="btn border-0 text-muted hover-text-danger transition-all" 
              type="button"
              onClick={() => onFilterChange("")}
              title="Esborrar cerca"
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
        </div>
      </div>

      {/* Selector d'ordenació i botó de direcció */}
      <div className="col-12 col-md-5">
        <div className="input-group shadow-sm border rounded-3 overflow-hidden">
          <label 
            className="input-group-text border-0 small text-uppercase fw-bold" 
            style={{ fontSize: '0.7rem', backgroundColor: 'var(--bg-light)', color: 'var(--primary)' }}
          >
            Ordenar
          </label>
          <select
            className="form-select border-0 bg-light shadow-none fw-medium"
            style={{ color: 'var(--text-main)' }}
            value={sortValue}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="name">Nom</option>
            <option value="surname">Cognom</option>
            <option value="username">Usuari</option>
            <option value="dni">DNI</option>
            <option value="birthdate">Data Naixement</option>
          </select>
          <button
            className="btn bg-white border-start transition-all"
            type="button"
            onClick={onToggleDir}
            title={isAsc ? "Ordre Ascendent" : "Ordre Descendent"}
          >
            <i 
              className={`bi bi-sort-${isAsc ? 'alpha-down' : 'alpha-up-alt'} fs-5`}
              style={{ color: 'var(--primary)' }}
            ></i>
          </button>
        </div>
      </div>
    </div>
  );
}