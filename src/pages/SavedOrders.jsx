import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Bath, 
  Coffee, 
  FileText,
  Calendar,
  DollarSign,
  Trash2,
  Eye,
  Download,
  X,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SavedOrders = () => {
  const [savedProjects, setSavedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSavedProjects();
  }, []);

  const fetchSavedProjects = async () => {
    try {
      // For demo purposes, get user ID from localStorage or use a default
      const userId = localStorage.getItem('userId') || 'demo-user-123';
      
      const response = await axios.get(`http://localhost:5000/api/projects/user/${userId}`);
      setSavedProjects(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to load saved projects');
      setLoading(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`http://localhost:5000/api/projects/${projectId}`);
        setSavedProjects(savedProjects.filter(p => p._id !== projectId));
        if (selectedProject?._id === projectId) {
          setShowDetailsModal(false);
        }
      } catch (err) {
        setError('Failed to delete project');
      }
    }
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setShowDetailsModal(true);
  };

  const handleContinueEditing = (project) => {
    // Navigate to planner with this project
    navigate('/', { state: { loadProject: project } });
  };

  const handleDownloadPDF = (project) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${project.projectName || project.categoryId?.name} - Renovation Quote</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            h1 { color: #2563eb; }
            h2 { color: #374151; margin-top: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #e5e7eb; padding: 12px; text-align: left; }
            th { background-color: #f3f4f6; }
            .price-box { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .section { margin-bottom: 30px; }
            .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
            .date { color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${project.projectName || project.categoryId?.name}</h1>
            <div class="date">Created: ${new Date(project.createdAt).toLocaleDateString()}</div>
          </div>
          
          <div class="price-box">
            <h3>Project Summary</h3>
            <p><strong>Status:</strong> ${project.status}</p>
            <p><strong>Total Cost:</strong> $${project.totalCost?.toLocaleString() || '0'}</p>
          </div>

          <h2>Items</h2>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${project.items?.map(item => `
                <tr>
                  <td>${item.customName || item.itemId?.name}</td>
                  <td>${item.userQuantity || 0}</td>
                  <td>$${item.customPrice || 0}</td>
                  <td>$${(item.userQuantity * (item.customPrice || 0))}</td>
                </tr>
              `).join('')}
              ${project.customItems?.map(item => `
                <tr>
                  <td>${item.name} (Custom)</td>
                  <td>${item.userQuantity || 0}</td>
                  <td>$${item.price || 0}</td>
                  <td>$${(item.userQuantity * (item.price || 0))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const getCategoryIcon = (categoryName) => {
    if (categoryName?.toLowerCase().includes('bath')) return <Bath className="text-blue-500" size={24} />;
    if (categoryName?.toLowerCase().includes('kitchen')) return <Coffee className="text-green-500" size={24} />;
    return <Home className="text-gray-500" size={24} />;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading saved orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Saved Orders</h1>
            <p className="text-gray-600 mt-1">View and manage your saved renovation projects</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Home size={18} />
            New Project
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 mb-6 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-red-500" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
          <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700">
            <X size={18} />
          </button>
        </div>
      )}

      {/* Projects Grid */}
      {savedProjects.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No saved projects yet</h3>
          <p className="text-gray-500 mb-6">Start planning your renovation and save your first project</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-flex items-center gap-2"
          >
            <Home size={18} />
            Start Planning
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProjects.map((project) => (
            <div
              key={project._id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getCategoryIcon(project.categoryId?.name)}
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {project.projectName || project.categoryId?.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        <Calendar size={14} className="inline mr-1" />
                        {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'completed' ? 'bg-green-100 text-green-700' :
                    project.status === 'active' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Items:</span>
                    <span className="font-medium">{(project.items?.length || 0) + (project.customItems?.length || 0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Cost:</span>
                    <span className="font-semibold text-blue-600">
                      ${project.totalCost?.toLocaleString() || '0'}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewProject(project)}
                    className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded hover:bg-gray-200 flex items-center justify-center gap-1 text-sm"
                  >
                    <Eye size={16} />
                    View
                  </button>
                  <button
                    onClick={() => handleContinueEditing(project)}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-1 text-sm"
                  >
                    <ChevronRight size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDownloadPDF(project)}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                    title="Download PDF"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteProject(project._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Details Modal */}
      {showDetailsModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-800">
                {selectedProject.projectName || selectedProject.categoryId?.name}
              </h3>
              <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {/* Project Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-sm text-gray-600">Created</p>
                  <p className="font-medium">{new Date(selectedProject.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-sm text-gray-600">Last Updated</p>
                  <p className="font-medium">{new Date(selectedProject.updatedAt).toLocaleDateString()}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-medium capitalize">{selectedProject.status}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-sm text-gray-600">Total Cost</p>
                  <p className="font-bold text-blue-600">${selectedProject.totalCost?.toLocaleString()}</p>
                </div>
              </div>

              {/* Items List */}
              <h4 className="font-semibold text-gray-800 mb-3">Items</h4>
              <div className="space-y-3 mb-6">
                {selectedProject.items?.map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{item.customName || item.itemId?.name}</p>
                        {item.customDescription && (
                          <p className="text-sm text-gray-600">{item.customDescription}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${item.customPrice || 0}</p>
                        <p className="text-sm text-gray-600">Qty: {item.userQuantity || 0}</p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {selectedProject.customItems?.map((item, idx) => (
                  <div key={`custom-${idx}`} className="border border-gray-200 rounded p-3 bg-blue-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{item.name} <span className="text-xs text-blue-600">(Custom)</span></p>
                        {item.description && (
                          <p className="text-sm text-gray-600">{item.description}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${item.price || 0}</p>
                        <p className="text-sm text-gray-600">Qty: {item.userQuantity || 0}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleContinueEditing(selectedProject)}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Continue Editing
                </button>
                <button
                  onClick={() => handleDownloadPDF(selectedProject)}
                  className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
                >
                  Download PDF
                </button>
                <button
                  onClick={() => handleDeleteProject(selectedProject._id)}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedOrders;