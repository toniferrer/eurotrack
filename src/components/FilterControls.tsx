import React from 'react';
import { FilterOptions } from '../types/Transaction';

interface FilterControlsProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  categories: string[];
}

const FilterControls: React.FC<FilterControlsProps> = ({ filters, onFilterChange, categories }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  const handleReset = () => {
    onFilterChange({
      type: 'todos',
      category: 'todos',
      startDate: '',
      endDate: ''
    });
  };

  return (
    <div className="card">
      <h2>Filtros</h2>
      <div className="filters">
        <div>
          <label htmlFor="type">Tipo: </label>
          <select
            id="type"
            name="type"
            value={filters.type}
            onChange={handleChange}
          >
            <option value="todos">Todos</option>
            <option value="ingreso">Ingresos</option>
            <option value="gasto">Gastos</option>
          </select>
        </div>

        <div>
          <label htmlFor="category">Categoría: </label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="todos">Todas</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="startDate">Desde: </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="endDate">Hasta: </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
          />
        </div>

        <button onClick={handleReset} className="btn btn-secondary" style={{ marginLeft: 'auto' }}>
          Resetear
        </button>
      </div>
    </div>
  );
};

export default FilterControls;
