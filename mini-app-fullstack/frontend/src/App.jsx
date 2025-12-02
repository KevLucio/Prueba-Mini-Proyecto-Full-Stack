import React, { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import './App.css';

function App() {
  // Estados
  const [users, setUsers] = useState([]);
  const [filterName, setFilterName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Efecto para cargar datos al montar el componente
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/users');
        
        if (!response.ok) {
          throw new Error('Error al conectar con el servidor');
        }
        
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Lógica de filtrado en tiempo real
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(filterName.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Directorio de Usuarios</h1>
        <input 
          type="text" 
          placeholder="Buscar por nombre..." 
          value={filterName}
          onChange={(e) => setFilterName(e.target.value)}
          className="search-input"
        />
      </header>

      <main>
        {/* Manejo de Estados */}
        {loading && <p className="status-msg">Cargando usuarios...</p>}
        {error && <p className="status-msg error">{error}</p>}
        
        {!loading && !error && filteredUsers.length === 0 && (
          <p className="status-msg">No se encontraron usuarios.</p>
        )}

        {/* Renderizado de Lista */}
        <div className="grid-layout">
          {filteredUsers.map((user) => (
            <UserCard key={user.email} user={user} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;