import LibroItem from './LibroItem';

function LibroList({ books, rol, onEditar, onEliminar }) {
  return (
    <div className="card">
      <h3>Catálogo de Libros ({books ? books.length : 0})</h3>
      <table className="tabla-libros">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books && books.map((libro) => (
            <LibroItem
              key={libro.id}
              libro={libro}
              rol={rol}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LibroList;
