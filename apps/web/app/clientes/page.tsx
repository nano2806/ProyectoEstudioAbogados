'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../components/layout/Navbar';

// Tipo para los clientes
interface Cliente {
  id: string;
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  estado: 'Activo' | 'Inactivo' | 'Pendiente';
  fechaRegistro: string;
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [filteredClientes, setFilteredClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const router = useRouter();

  // Datos de ejemplo para desarrollo
  const clientesEjemplo: Cliente[] = [
    {
      id: '1',
      nombre: 'Juan Pérez',
      empresa: 'Tecnología Avanzada S.A.',
      email: 'juan.perez@tecavanzada.com',
      telefono: '555-123-4567',
      estado: 'Activo',
      fechaRegistro: '2023-01-15',
    },
    {
      id: '2',
      nombre: 'María González',
      empresa: 'Consultores Empresariales',
      email: 'maria.gonzalez@consultores.com',
      telefono: '555-987-6543',
      estado: 'Activo',
      fechaRegistro: '2023-02-20',
    },
    {
      id: '3',
      nombre: 'Carlos Rodríguez',
      empresa: 'Industrias Modernas',
      email: 'carlos.rodriguez@indmodernas.com',
      telefono: '555-456-7890',
      estado: 'Inactivo',
      fechaRegistro: '2023-03-10',
    },
    {
      id: '4',
      nombre: 'Ana Martínez',
      empresa: 'Servicios Financieros',
      email: 'ana.martinez@servfinancieros.com',
      telefono: '555-234-5678',
      estado: 'Pendiente',
      fechaRegistro: '2023-04-05',
    },
    {
      id: '5',
      nombre: 'Roberto Sánchez',
      empresa: 'Construcciones Urbanas',
      email: 'roberto.sanchez@construurbanas.com',
      telefono: '555-876-5432',
      estado: 'Activo',
      fechaRegistro: '2023-05-12',
    },
  ];

  // Cargar datos de clientes
  useEffect(() => {
    // En un entorno real, aquí haríamos una llamada a la API
    // const fetchClientes = async () => {
    //   try {
    //     const response = await fetch('/api/clientes');
    //     if (!response.ok) throw new Error('Error al cargar los clientes');
    //     const data = await response.json();
    //     setClientes(data);
    //     setFilteredClientes(data);
    //   } catch (err: any) {
    //     setError(err.message);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchClientes();

    // Para desarrollo, usamos datos de ejemplo
    setTimeout(() => {
      setClientes(clientesEjemplo);
      setFilteredClientes(clientesEjemplo);
      setLoading(false);
    }, 500);
  }, []);

  // Filtrar clientes cuando cambia el término de búsqueda o el filtro de estado
  useEffect(() => {
    let result = clientes;
    
    // Filtrar por término de búsqueda
    if (searchTerm) {
      result = result.filter(
        (cliente) =>
          cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtrar por estado
    if (filterEstado !== 'Todos') {
      result = result.filter((cliente) => cliente.estado === filterEstado);
    }
    
    setFilteredClientes(result);
  }, [searchTerm, filterEstado, clientes]);

  // Manejar la creación de un nuevo cliente
  const handleNuevoCliente = () => {
    router.push('/clientes/nuevo');
  };

  // Manejar la eliminación de un cliente
  const handleEliminarCliente = async (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar este cliente?')) {
      // En un entorno real, aquí haríamos una llamada a la API
      // try {
      //   const response = await fetch(`/api/clientes/${id}`, {
      //     method: 'DELETE',
      //   });
      //   if (!response.ok) throw new Error('Error al eliminar el cliente');
      //   setClientes(clientes.filter(cliente => cliente.id !== id));
      // } catch (err: any) {
      //   setError(err.message);
      // }

      // Para desarrollo, simplemente filtramos el cliente eliminado
      setClientes(clientes.filter(cliente => cliente.id !== id));
      setFilteredClientes(filteredClientes.filter(cliente => cliente.id !== id));
    }
  };

  // Función para obtener el color de la insignia según el estado
  const getBadgeColor = (estado: string) => {
    switch (estado) {
      case 'Activo':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Inactivo':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Clientes</h1>
            <button
              onClick={handleNuevoCliente}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Nuevo Cliente
            </button>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded relative mb-4" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
                <div className="flex-1">
                  <label htmlFor="search" className="sr-only">
                    Buscar
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      name="search"
                      id="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                      placeholder="Buscar por nombre, empresa o email"
                    />
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <label htmlFor="estado" className="sr-only">
                    Filtrar por estado
                  </label>
                  <select
                    id="estado"
                    name="estado"
                    value={filterEstado}
                    onChange={(e) => setFilterEstado(e.target.value)}
                    className="focus:ring-primary focus:border-primary h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 dark:text-gray-300 sm:text-sm rounded-md dark:bg-gray-700"
                  >
                    <option>Todos</option>
                    <option>Activo</option>
                    <option>Inactivo</option>
                    <option>Pendiente</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <div className="text-center py-10">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                  <p className="mt-2 text-gray-500 dark:text-gray-400">Cargando clientes...</p>
                </div>
              ) : filteredClientes.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-gray-500 dark:text-gray-400">No se encontraron clientes</p>
                </div>
              ) : (
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Nombre / Empresa
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Contacto
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Estado
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Fecha de Registro
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">Acciones</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredClientes.map((cliente) => (
                      <tr key={cliente.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white font-medium">{cliente.nombre.charAt(0)}</span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{cliente.nombre}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{cliente.empresa}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">{cliente.email}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{cliente.telefono}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeColor(cliente.estado)}`}>
                            {cliente.estado}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {new Date(cliente.fechaRegistro).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Link href={`/clientes/${cliente.id}`} className="text-primary hover:text-primary-dark mr-4">
                            Ver
                          </Link>
                          <Link href={`/clientes/${cliente.id}/editar`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4">
                            Editar
                          </Link>
                          <button
                            onClick={() => handleEliminarCliente(cliente.id)}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}