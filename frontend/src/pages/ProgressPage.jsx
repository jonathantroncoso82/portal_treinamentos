import { useState, useEffect } from 'react';
import { progressService } from '../api/progressService';

const ProgressPage = () => {
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setUserId(user.id);
      loadUserProgress(user.id);
    }
  }, []);

  const loadUserProgress = async (uid) => {
    try {
      setLoading(true);
      const data = await progressService.getUserProgress(uid);
      setProgressList(data);
    } catch (err) {
      setError('Failed to load progress');
    } finally {
      setLoading(false);
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getProgressStatus = (percentage) => {
    if (percentage === 100) return 'Concluído';
    if (percentage >= 50) return 'Em Progresso';
    return 'Iniciado';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Meu Progresso de Aprendizagem</h1>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Carregando progresso...</p>
          </div>
        ) : progressList.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Você ainda não iniciou nenhum curso</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {progressList.map(progress => (
              <div key={progress.id} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {progress.courseName}
                </h3>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      Progresso
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {progress.progressPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${getProgressColor(
                        progress.progressPercentage
                      )}`}
                      style={{ width: `${progress.progressPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Materiais Completados:</span>
                    <span className="font-semibold text-gray-900">
                      {progress.materialsCompleted} / {progress.totalMaterials}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-gray-900">
                      {getProgressStatus(progress.progressPercentage)}
                    </span>
                  </div>
                </div>

                {progress.lastAccessed && (
                  <div className="text-xs text-gray-500 mb-4">
                    Último acesso: {new Date(progress.lastAccessed).toLocaleDateString('pt-BR')}
                  </div>
                )}

                {progress.completedAt && (
                  <div className="text-xs text-green-600 font-semibold">
                    ✓ Concluído em {new Date(progress.completedAt).toLocaleDateString('pt-BR')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressPage;
