'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../components/layout/Navbar';

// Tipo para los casos
interface Caso {
  id: string;
  titulo: string;
  clienteId: string;
  clienteNombre: string;
  tipo: 'Civil' | 'Penal' | 'Laboral' | 'Administrativo' | 'Mercantil';
  estado: 'Abierto' | 'En proceso' | 'Cerrado' | 'Archivado';
  prioridad: 'Alta' | 'Media' | 'Baja';
  fechaInicio: string;
  fechaActualizacion: string;
  responsable: string;
}

export default function CasosPage() {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [filteredCasos, setFilteredCasos] = useState<Caso[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [filterTipo, setFilterTipo] = useState('Todos');
  const router = useRouter();

  // Datos de ejemplo para desarrollo
  const casosEjemplo: Caso[] = [
    {
      id: '1',
      titulo: 'Demanda por incumplimiento de contrato',
      clienteId: '1',
      clienteNombre: 'Juan Pérez',
      tipo: 'Civil',
      estado: 'Abierto',
      prioridad: 'Alta',
      fechaInicio: '2023-01-15',
      fechaActualizacion: '2023-06-20',
      responsable: 'Lic. Ana Gómez',
    },
    {
      id: '2',
      titulo: 'Reclamación de indemnización laboral',
      clienteId: '2',
      clienteNombre: 'María González',
      tipo: 'Laboral',
      estado: 'En proceso',
      prioridad: 'Media',
      fechaInicio: '2023-02-10',
      fechaActualizacion: '2023-06-15',
      responsable: 'Lic. Carlos Ruiz',
    },
    {
      id: '3',
      titulo: 'Disputa por propiedad intelectual',
      clienteId: '3',
      clienteNombre: 'Carlos Rodríguez',
      tipo: 'Mercantil',
      estado: 'Cerrado',
      prioridad: 'Alta',
      fechaInicio: '2023-03-05',
      fechaActualizacion: '2023-05-30',
      responsable: 'Lic. Laura Martínez',
    },
    {
      id: '4',
      titulo: 'Recurso administrativo contra multa',
      clienteId: '4',
      clienteNombre: 'Ana Martínez',
      tipo: 'Administrativo',
      estado: 'Abierto',
      prioridad: 'Baja',
      fechaInicio: '2023-04-20',
      fechaActualizacion: '2023-06-18',
      responsable: 'Lic. Roberto Sánchez',
    },
    {
      id: '5',
      titulo: 'Defensa en proceso penal',
      clienteId: '5',
      clienteNombre: 'Roberto Sánchez',
      tipo: 'Penal',
      estado: 'En proceso',
      prioridad: 'Alta',
      fechaInicio: '2023-05-01',
      fechaActualizacion: '2023-06-22',
      responsable: 'Lic. Elena Torres',
    },
  ];

  // Cargar datos de casos
  useEffect(() => {
    // En un entorno real, aquí haríamos una llamada a la API
    // const fetchCasos = async () => {
    //   try {
    //     const response = await fetch('/api/casos');
    //     if (!response.ok) throw new Error('Error al cargar los casos');
    //     const data = await response.json();
    //     setCasos(data);
    //     setFilteredCasos(data);
    //   } catch (err: any) {
    //     setError(err.message);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchCasos();

    // Para desarrollo, usamos datos de ejemplo
    setTimeout(() => {
      setCasos(casosEjemplo);
      setFilteredCasos(casosEjemplo);
      setLoading(false);
    }, 500);
  }, []);

  // Filtrar casos cuando cambia el término de búsqueda o los filtros
  useEffect(() => {
    let result = casos;
    
    // Filtrar por término de búsqueda
    if (searchTerm) {
      result = result.filter(
        (caso) =>
          caso.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          caso.clienteNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          caso.responsable.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtrar por estado
    if (filterEstado !== 'Todos') {
      result = result.filter((caso) => caso.estado === filterEstado);
    }
    
    // Filtrar por tipo
    if (filterTipo !== 'Todos') {
      result = result.filter((caso) => caso.tipo === filterTipo);
    }
    
    setFilteredCasos(result);
  }, [searchTerm, filterEstado, filterTipo, casos]);

  // Manejar la creación de un nuevo caso
  const handleNuevoCaso = () => {
    router.push('/casos/nuevo');
  };

  // Manejar la eliminación de un caso
  const handleEliminarCaso = async (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar este caso?')) {
      // En un entorno real, aquí haríamos una llamada a la API
      // try {
      //   const response = await fetch(`/api/casos/${id}`, {
      //     method: 'DELETE',
      //   });
      //   if (!response.ok) throw new Error('Error al eliminar el caso');
      //   setCasos(casos.filter(caso => caso.id !== id));
      // } catch (err: any) {
      //   setError(err.message);
      // }

      // Para desarrollo, simplemente filtramos el caso eliminado
      setCasos(casos.filter(caso => caso.id !== id));
      setFilteredCasos(filteredCasos.filter(caso => caso.id !== id));
    }
  };

  // Función para obtener el color de la insignia según el estado
  const getEstadoBadgeColor = (estado: string) => {
    switch (estado) {
      case 'Abierto':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'En proceso':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Cerrado':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      case 'Archivado':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  // Función para obtener el color de la insignia según la prioridad
  const getPrioridadBadgeColor = (prioridad: string) => {
    switch (prioridad) {
      case 'Alta':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'Media':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Baja':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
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
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Casos</h1>
            <button
              onClick={handleNuevoCaso}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Nuevo Caso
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
                      placeholder="Buscar por título, cliente o responsable"
                    />
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div>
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
                      <option>Abierto</option>
                      <option>En proceso</option>
                      <option>Cerrado</option>
                      <option>Archivado</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="tipo" className="sr-only">
                      Filtrar por tipo
                    </label>
                    <select
                      id="tipo"
                      name="tipo"
                      value={filterTipo}
                      onChange={(e) => setFilterTipo(e.target.value)}
                      className="focus:ring-primary focus:border-primary h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 dark:text-gray-300 sm:text-sm rounded-md dark:bg-gray-700"
                    >
                      <option>Todos</option>
                      <option>Civil</option>
                      <option>Penal</option>
                      <option>Laboral</option>
                      <option>Administrativo</option>
                      <option>Mercantil</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <div className="text-center py-10">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                  <p className="mt-2 text-gray-500 dark:text-gray-400">Cargando casos...</p>
                </div>
              ) : filteredCasos.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-gray-500 dark:text-gray-400">No se encontraron casos</p>
                </div>
              ) : (
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Caso / Cliente
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Tipo
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Estado
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Prioridad
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Responsable
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Última Actualización
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">Acciones</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredCasos.map((caso) => (
                      <tr key={caso.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{caso.titulo}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{caso.clienteNombre}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {caso.tipo}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoBadgeColor(caso.estado)}`}>
                            {caso.estado}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPrioridadBadgeColor(caso.prioridad)}`}>
                            {caso.prioridad}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {caso.responsable}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {new Date(caso.fechaActualizacion).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Link href={`/casos/${caso.id}`} className="text-primary hover:text-primary-dark mr-4">
                            Ver
                          </Link>
                          <Link href={`/casos/${caso.id}/editar`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4">
                            Editar
                          </Link>
                          <button
                            onClick={() => handleEliminarCaso(caso.id)}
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