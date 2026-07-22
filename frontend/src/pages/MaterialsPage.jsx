import { useState, useEffect } from 'react';
import { materialService } from '../api/materialService';
import { courseService } from '../api/courseService';

const MaterialsPage = () => {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    materialType: 'PDF',
    sequenceOrder: 0,
  });
  const [uploadFile, setUploadFile] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      loadMaterials(selectedCourse);
    }
  }, [selectedCourse]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (err) {
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const loadMaterials = async (courseId) => {
    try {
      setLoading(true);
      const data = await materialService.getMaterialsByCourse(courseId);
      setMaterials(data);
    } catch (err) {
      setError('Failed to load materials');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'sequenceOrder' ? parseInt(value) : value,
    }));
  };

  const handleFileChange = (e) => {
    setUploadFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse) {
      setError('Please select a course');
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        await materialService.updateMaterial(
          editingId,
          formData.title,
          formData.description,
          formData.materialType,
          formData.sequenceOrder
        );
      } else {
        await materialService.createMaterial(
          selectedCourse,
          formData.title,
          formData.description,
          formData.materialType,
          formData.sequenceOrder
        );
      }
      await loadMaterials(selectedCourse);
      resetForm();
    } catch (err) {
      setError('Failed to save material');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (materialId) => {
    if (!uploadFile) {
      setError('Please select a file');
      return;
    }

    try {
      setLoading(true);
      await materialService.uploadFile(materialId, uploadFile);
      await loadMaterials(selectedCourse);
      setUploadFile(null);
    } catch (err) {
      setError('Failed to upload file');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (material) => {
    setFormData({
      title: material.title,
      description: material.description,
      materialType: material.materialType,
      sequenceOrder: material.sequenceOrder,
    });
    setEditingId(material.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      try {
        setLoading(true);
        await materialService.deleteMaterial(id);
        await loadMaterials(selectedCourse);
      } catch (err) {
        setError('Failed to delete material');
      } finally {
        setLoading(false);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      materialType: 'PDF',
      sequenceOrder: 0,
    });
    setEditingId(null);
    setShowForm(false);
    setUploadFile(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Gestão de Materiais</h1>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecione um Curso
          </label>
          <select
            value={selectedCourse || ''}
            onChange={(e) => setSelectedCourse(e.target.value ? parseInt(e.target.value) : null)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">-- Selecione um curso --</option>
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        {selectedCourse && (
          <>
            <button
              onClick={() => setShowForm(!showForm)}
              className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {showForm ? 'Cancelar' : 'Novo Material'}
            </button>

            {showForm && (
              <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipo de Material
                    </label>
                    <select
                      name="materialType"
                      value={formData.materialType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="PDF">PDF</option>
                      <option value="VIDEO">Vídeo</option>
                      <option value="DOCUMENT">Documento</option>
                      <option value="PRESENTATION">Apresentação</option>
                      <option value="LINK">Link</option>
                    </select>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ordem de Sequência
                  </label>
                  <input
                    type="number"
                    name="sequenceOrder"
                    value={formData.sequenceOrder}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                >
                  {loading ? 'Salvando...' : editingId ? 'Atualizar' : 'Criar'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map(material => (
                <div key={material.id} className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{material.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{material.description}</p>
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                      {material.materialType}
                    </span>
                  </div>
                  {material.fileUrl && (
                    <div className="mb-4">
                      <a
                        href={material.fileUrl}
                        download
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Baixar Arquivo
                      </a>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(material)}
                      className="flex-1 px-3 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(material.id)}
                      className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MaterialsPage;
