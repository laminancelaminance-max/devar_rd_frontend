import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Bath, 
  Coffee, 
  Edit3,
  Plus, 
  Save, 
  Trash2,
  AlertCircle,
  DollarSign,
  FileText,
  X,
  RefreshCw,
  ChevronDown,
  Check,
  FolderOpen
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { renovationCategories } from '../data/renovationData.js';

const RenovationPlanner = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryData, setCategoryData] = useState({
    sections: [],
    items: [],
    laborOnly: 0,
    allInclusive: 0
  });
  const [editingSection, setEditingSection] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [editingSubItem, setEditingSubItem] = useState({ sectionIndex: null, itemIndex: null });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showAddSectionModal, setShowAddSectionModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Check if API is available
  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/health', { timeout: 3000 });
      if (response.data.success) {
        setApiAvailable(true);
        fetchCategories();
      } else {
        setApiAvailable(false);
        setError('Backend server is running but not responding properly');
        setLoading(false);
      }
    } catch (err) {
      setApiAvailable(false);
      setError('Cannot connect to backend server. Please make sure it\'s running on port 5000');
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      setCategories(response.data);
      
      if (response.data.length > 0) {
        // Just select the first category
        setSelectedCategory(response.data[0]);
        fetchCategoryData(response.data[0]._id);
      } else {
        // No categories found, create default ones
        createDefaultCategories();
      }
    } catch (err) {
      setError('Failed to load categories');
      setLoading(false);
    }
  };

  const createDefaultCategories = async () => {
    setIsCreating(true);
    try {
      // Try to create each category from the data file
      const createdCategories = [];
      
      for (const categoryData of renovationCategories) {
        try {
          const response = await axios.post('http://localhost:5000/api/categories', categoryData);
          console.log('Category created/fetched:', response.data);
          createdCategories.push(response.data);
        } catch (err) {
          console.error(`Error with category ${categoryData.name}:`, err);
          // If duplicate, try to fetch it
          if (err.response?.status === 400 && err.response?.data?.message?.includes('duplicate')) {
            const categoriesResponse = await axios.get('http://localhost:5000/api/categories');
            const existing = categoriesResponse.data.find(c => c.name === categoryData.name);
            if (existing) {
              createdCategories.push(existing);
            }
          }
        }
      }
      
      // Refresh categories list
      const updatedCategories = await axios.get('http://localhost:5000/api/categories');
      setCategories(updatedCategories.data);
      
      if (createdCategories.length > 0) {
        setSelectedCategory(createdCategories[0]);
        setCategoryData({
          sections: createdCategories[0].sections || [],
          items: createdCategories[0].items || [],
          laborOnly: createdCategories[0].laborOnly || 0,
          allInclusive: createdCategories[0].allInclusive || 0
        });
      }
      
      setSuccess(`${createdCategories.length} categories loaded successfully!`);
      setTimeout(() => setSuccess(null), 3000);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to create/load categories');
      setLoading(false);
    } finally {
      setIsCreating(false);
    }
  };

  const fetchCategoryData = async (categoryId) => {
    try {
      console.log('Fetching category data for ID:', categoryId);
      const response = await axios.get(`http://localhost:5000/api/categories/${categoryId}/full`);
      console.log('Category data received:', response.data);
      
      setCategoryData({
        sections: response.data.sections || [],
        items: response.data.items || [],
        laborOnly: response.data.laborOnly || 0,
        allInclusive: response.data.allInclusive || 0
      });
      setLoading(false);
      setIsCreating(false);
    } catch (err) {
      console.error('Error fetching category data:', err);
      setError('Failed to load category data');
      setLoading(false);
      setIsCreating(false);
    }
  };

  const handleSave = async () => {
    if (!selectedCategory) return;
    
    setSaving(true);
    try {
      console.log('Saving category data:', categoryData);
      
      const response = await axios.put(`http://localhost:5000/api/categories/${selectedCategory._id}`, {
        name: selectedCategory.name,
        sections: categoryData.sections,
        items: categoryData.items,
        laborOnly: categoryData.laborOnly,
        allInclusive: categoryData.allInclusive
      });
      
      console.log('Save response:', response.data);
      
      // Update the category in the list
      setCategories(categories.map(cat => 
        cat._id === selectedCategory._id ? response.data : cat
      ));
      
      setSuccess('Changes saved successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Error saving:', err.response?.data || err.message);
      setError('Failed to save changes: ' + (err.response?.data?.message || err.message));
      setTimeout(() => setError(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProject = async () => {
    if (!selectedCategory) return;
    
    setSaving(true);
    try {
      const userId = localStorage.getItem('userId') || 'demo-user-' + Math.random().toString(36).substr(2, 9);
      if (!localStorage.getItem('userId')) {
        localStorage.setItem('userId', userId);
      }
      
      const projectName = prompt('Enter a name for this project:', selectedCategory.name + ' Project');
      
      if (!projectName) {
        setSaving(false);
        return;
      }
      
      // Calculate total cost based on items
      const totalCost = categoryData.allInclusive || 
        categoryData.items.reduce((sum, item) => {
          const price = parseFloat(item.maxCoverage?.replace(/[^0-9.-]+/g, '')) || 0;
          return sum + price;
        }, 0);
      
      const projectData = {
        userId,
        projectName,
        categoryId: selectedCategory._id,
        items: categoryData.items.map(item => ({
          itemId: item._id,
          customName: item.name,
          customDescription: '',
          userQuantity: 1,
          customPrice: parseFloat(item.maxCoverage?.replace(/[^0-9.-]+/g, '')) || 0,
          isActive: true
        })),
        customItems: [],
        totalCost: totalCost,
        status: 'active'
      };
      
      const response = await axios.post('http://localhost:5000/api/projects', projectData);
      console.log('Project saved:', response.data);
      
      setSuccess('Project saved successfully!');
      setTimeout(() => setSuccess(null), 3000);
      
      // Ask if user wants to view saved orders
      if (window.confirm('Project saved! Would you like to view your saved orders?')) {
        navigate('/saved-orders');
      }
    } catch (err) {
      console.error('Error saving project:', err.response?.data || err.message);
      setError('Failed to save project: ' + (err.response?.data?.message || err.message));
      setTimeout(() => setError(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPDF = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${selectedCategory?.name} - Renovation Quote</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            h1 { color: #2563eb; }
            h2 { color: #374151; margin-top: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #e5e7eb; padding: 12px; text-align: left; }
            th { background-color: #f3f4f6; }
            .price-box { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .section { margin-bottom: 30px; }
            .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>${selectedCategory?.name}</h1>
          <p>Generated on: ${new Date().toLocaleDateString()}</p>
          
          ${categoryData.sections.map(section => `
            <div class="section">
              <h2>${section.name}</h2>
              ${section.description ? `<p>${section.description}</p>` : ''}
              ${section.subItems?.length ? `
                <ul>
                  ${section.subItems.map(item => `<li>${item}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          `).join('')}

          <div class="price-box">
            <h3>Pricing</h3>
            <p><strong>Labor Only:</strong> $${categoryData.laborOnly?.toLocaleString() || '0'}</p>
            <p><strong>All Inclusive:</strong> $${categoryData.allInclusive?.toLocaleString() || '0'}</p>
          </div>

          <h2>Items & Materials</h2>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Maximum Coverage</th>
              </tr>
            </thead>
            <tbody>
              ${categoryData.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.maxCoverage || 'N/A'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="footer">
            <p>This is a preliminary estimate. Final pricing may vary based on actual measurements and selections.</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    checkApiHealth();
  };

  // Section functions
  const updateSection = (index, field, value) => {
    const newSections = [...categoryData.sections];
    newSections[index][field] = value;
    setCategoryData({ ...categoryData, sections: newSections });
  };

  const saveSection = () => {
    setEditingSection(null);
    setEditingSubItem({ sectionIndex: null, itemIndex: null });
  };

  // SubItem functions
  const startEditingSubItem = (sectionIndex, itemIndex) => {
    setEditingSubItem({ sectionIndex, itemIndex });
  };

  const updateSubItem = (sectionIndex, itemIndex, value) => {
    const newSections = [...categoryData.sections];
    newSections[sectionIndex].subItems[itemIndex] = value;
    setCategoryData({ ...categoryData, sections: newSections });
  };

  const saveSubItem = () => {
    setEditingSubItem({ sectionIndex: null, itemIndex: null });
  };

  const deleteSubItem = (sectionIndex, itemIndex) => {
    if (window.confirm('Delete this sub-item?')) {
      const newSections = [...categoryData.sections];
      newSections[sectionIndex].subItems.splice(itemIndex, 1);
      setCategoryData({ ...categoryData, sections: newSections });
      if (editingSubItem.sectionIndex === sectionIndex && editingSubItem.itemIndex === itemIndex) {
        setEditingSubItem({ sectionIndex: null, itemIndex: null });
      }
    }
  };

  const addSubItem = (sectionIndex) => {
    const newSections = [...categoryData.sections];
    if (!newSections[sectionIndex].subItems) {
      newSections[sectionIndex].subItems = [];
    }
    newSections[sectionIndex].subItems.push('New item');
    setCategoryData({ ...categoryData, sections: newSections });
    // Auto-edit the new item
    startEditingSubItem(sectionIndex, newSections[sectionIndex].subItems.length - 1);
  };

  const deleteSection = (sectionIndex) => {
    if (window.confirm('Delete this section?')) {
      const newSections = categoryData.sections.filter((_, i) => i !== sectionIndex);
      setCategoryData({ ...categoryData, sections: newSections });
      if (editingSection === sectionIndex) {
        setEditingSection(null);
      }
      if (editingSubItem.sectionIndex === sectionIndex) {
        setEditingSubItem({ sectionIndex: null, itemIndex: null });
      }
    }
  };

  // Item functions
  const updateItem = (index, field, value) => {
    const newItems = [...categoryData.items];
    newItems[index][field] = value;
    setCategoryData({ ...categoryData, items: newItems });
  };

  const saveItem = () => {
    setEditingItem(null);
  };

  const deleteItem = (index) => {
    if (window.confirm('Delete this item?')) {
      const newItems = categoryData.items.filter((_, i) => i !== index);
      setCategoryData({ ...categoryData, items: newItems });
      setEditingItem(null);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 mb-2">Loading renovation planner...</p>
          <p className="text-sm text-gray-400">Connecting to backend at localhost:5000</p>
        </div>
      </div>
    );
  }

  // API Not Available State
  if (!apiAvailable) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-8 text-center">
          <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="text-red-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Connection Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm font-medium text-gray-700 mb-2">To fix this:</p>
            <ol className="text-sm text-gray-600 list-decimal list-inside space-y-1">
              <li>Make sure MongoDB is running</li>
              <li>Check that backend server is running on port 5000</li>
              <li>Run: <code className="bg-gray-200 px-1 rounded">cd backend && node server.js</code></li>
            </ol>
          </div>
          <button
            onClick={handleRetry}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2 mx-auto"
          >
            <RefreshCw size={18} />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  // Main Render
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Renovation Planner</h1>
            <p className="text-gray-600 mt-1">Plan and customize your renovation project</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/saved-orders')}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2"
            >
              <FolderOpen size={18} />
              Saved Orders
            </button>
            <button
              onClick={handleDownloadPDF}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center gap-2"
            >
              <FileText size={18} />
              Download PDF
            </button>
            <button
              onClick={handleSaveProject}
              disabled={saving || isCreating}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Project'}
            </button>
            <button
              onClick={handleSave}
              disabled={saving || isCreating}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Alerts */}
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

      {success && (
        <div className="bg-green-50 border border-green-200 p-4 mb-6 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-green-500" size={20} />
            <p className="text-green-700">{success}</p>
          </div>
          <button onClick={() => setSuccess(null)} className="text-green-500 hover:text-green-700">
            <X size={18} />
          </button>
        </div>
      )}

      {/* Category Dropdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Select Category</h2>
        <div className="relative">
          <button
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="w-full md:w-96 px-4 py-3 bg-white border border-gray-300 rounded-lg flex items-center justify-between hover:border-blue-500 focus:outline-none focus:border-blue-500"
          >
            <span className="text-gray-700">
              {selectedCategory ? selectedCategory.name : 'Choose a category...'}
            </span>
            <ChevronDown size={20} className="text-gray-500" />
          </button>

          {showCategoryDropdown && (
            <div className="absolute z-10 mt-1 w-full md:w-96 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {categories.map((category) => (
                <button
                  key={category._id}
                  onClick={() => {
                    setSelectedCategory(category);
                    fetchCategoryData(category._id);
                    setShowCategoryDropdown(false);
                    setEditingSection(null);
                    setEditingItem(null);
                    setEditingSubItem({ sectionIndex: null, itemIndex: null });
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors ${
                    selectedCategory?._id === category._id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {category.name?.toLowerCase().includes('bath') && <Bath size={18} className="text-blue-500" />}
                    {category.name?.toLowerCase().includes('kitchen') && <Coffee size={18} className="text-green-500" />}
                    {category.name?.toLowerCase().includes('basement') && <Home size={18} className="text-yellow-500" />}
                    {!category.name?.toLowerCase().includes('bath') && 
                     !category.name?.toLowerCase().includes('kitchen') && 
                     !category.name?.toLowerCase().includes('basement') && 
                      <Home size={18} className="text-gray-500" />
                    }
                    <span className="font-medium text-gray-800">{category.name}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      {selectedCategory && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Sections */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Work Sections</h2>
                <button
                  onClick={() => setShowAddSectionModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                >
                  <Plus size={18} />
                  Add Section
                </button>
              </div>

              <div className="space-y-6">
                {categoryData.sections.map((section, sectionIndex) => (
                  <div key={`section-${sectionIndex}-${section.name}`} className="border border-gray-200 rounded-lg p-4">
                    {/* Section Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        {editingSection === sectionIndex ? (
                          <input
                            type="text"
                            value={section.name}
                            onChange={(e) => updateSection(sectionIndex, 'name', e.target.value)}
                            className="text-lg font-semibold text-gray-800 w-full px-2 py-1 border border-blue-500 rounded"
                            autoFocus
                          />
                        ) : (
                          <h3 className="text-lg font-semibold text-gray-800">{section.name}</h3>
                        )}
                        
                        {editingSection === sectionIndex ? (
                          <textarea
                            value={section.description || ''}
                            onChange={(e) => updateSection(sectionIndex, 'description', e.target.value)}
                            className="w-full mt-2 px-2 py-1 border border-blue-500 rounded text-gray-600"
                            rows="2"
                            placeholder="Section description..."
                          />
                        ) : (
                          section.description && (
                            <p className="text-gray-600 mt-1">{section.description}</p>
                          )
                        )}
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        {editingSection === sectionIndex ? (
                          <button
                            onClick={saveSection}
                            className="p-2 text-green-600 hover:bg-green-50 rounded"
                            title="Save section"
                          >
                            <Check size={16} />
                          </button>
                        ) : (
                          <button
                            onClick={() => setEditingSection(sectionIndex)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            title="Edit section"
                          >
                            <Edit3 size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteSection(sectionIndex)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                          title="Delete section"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Sub Items */}
                    {section.subItems && section.subItems.length > 0 && (
                      <ul className="space-y-2 ml-4 mt-3">
                        {section.subItems.map((item, itemIndex) => (
                          <li key={`subitem-${sectionIndex}-${itemIndex}`} className="text-gray-600 flex items-start group">
                            <span className="mr-2">•</span>
                            {editingSubItem.sectionIndex === sectionIndex && editingSubItem.itemIndex === itemIndex ? (
                              <div className="flex-1 flex items-center gap-2">
                                <input
                                  type="text"
                                  value={item}
                                  onChange={(e) => updateSubItem(sectionIndex, itemIndex, e.target.value)}
                                  className="flex-1 px-2 py-1 border border-blue-500 rounded text-sm"
                                  autoFocus
                                />
                                <button
                                  onClick={saveSubItem}
                                  className="text-green-600 hover:text-green-700"
                                  title="Save"
                                >
                                  <Check size={14} />
                                </button>
                                <button
                                  onClick={() => deleteSubItem(sectionIndex, itemIndex)}
                                  className="text-red-500 hover:text-red-700"
                                  title="Delete"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ) : (
                              <>
                                <span className="flex-1">{item}</span>
                                <div className="opacity-0 group-hover:opacity-100 flex gap-1 ml-2">
                                  <button
                                    onClick={() => startEditingSubItem(sectionIndex, itemIndex)}
                                    className="text-blue-600 hover:text-blue-700"
                                    title="Edit"
                                  >
                                    <Edit3 size={14} />
                                  </button>
                                  <button
                                    onClick={() => deleteSubItem(sectionIndex, itemIndex)}
                                    className="text-red-500 hover:text-red-700"
                                    title="Delete"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Add Sub Item Button */}
                    {(editingSection === sectionIndex || editingSubItem.sectionIndex === sectionIndex) && (
                      <button
                        onClick={() => addSubItem(sectionIndex)}
                        className="mt-3 text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        <Plus size={14} />
                        Add sub item
                      </button>
                    )}
                  </div>
                ))}

                {categoryData.sections.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No sections added yet. Click "Add Section" to create one.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & Items */}
          <div className="lg:col-span-1">
            {/* Pricing Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Pricing</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Labor Only ($)</label>
                  <div className="relative">
                    <DollarSign size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      value={categoryData.laborOnly || 0}
                      onChange={(e) => setCategoryData({ 
                        ...categoryData, 
                        laborOnly: parseFloat(e.target.value) || 0 
                      })}
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">All Inclusive ($)</label>
                  <div className="relative">
                    <DollarSign size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      value={categoryData.allInclusive || 0}
                      onChange={(e) => setCategoryData({ 
                        ...categoryData, 
                        allInclusive: parseFloat(e.target.value) || 0 
                      })}
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Items Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Items & Materials</h2>
                <button
                  onClick={() => setShowAddItemModal(true)}
                  className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 flex items-center gap-1 text-sm"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {categoryData.items.map((item, itemIndex) => (
                  <div key={`item-${itemIndex}-${item.name}`} className="border border-gray-200 rounded-lg p-3">
                    {editingItem === itemIndex ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItem(itemIndex, 'name', e.target.value)}
                          className="w-full px-2 py-1 border border-blue-500 rounded text-sm"
                          placeholder="Item name"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={item.maxCoverage || ''}
                            onChange={(e) => updateItem(itemIndex, 'maxCoverage', e.target.value)}
                            className="flex-1 px-2 py-1 border border-blue-500 rounded text-sm"
                            placeholder="Max coverage (e.g., $600)"
                          />
                          <button
                            onClick={saveItem}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                            title="Save"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => deleteItem(itemIndex)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between group">
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          {item.maxCoverage && (
                            <p className="text-sm text-gray-600">{item.maxCoverage}</p>
                          )}
                        </div>
                        <button
                          onClick={() => setEditingItem(itemIndex)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded opacity-0 group-hover:opacity-100"
                          title="Edit"
                        >
                          <Edit3 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}

                {categoryData.items.length === 0 && (
                  <div className="text-center py-4 text-gray-500">
                    No items added yet. Click "Add Item" to create one.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Section Modal */}
      {showAddSectionModal && (
        <AddSectionModal
          onClose={() => setShowAddSectionModal(false)}
          onAdd={(newSection) => {
            setCategoryData({ 
              ...categoryData, 
              sections: [...categoryData.sections, newSection] 
            });
            setShowAddSectionModal(false);
          }}
        />
      )}

      {/* Add Item Modal */}
      {showAddItemModal && (
        <AddItemModal
          onClose={() => setShowAddItemModal(false)}
          onAdd={(newItem) => {
            setCategoryData({ 
              ...categoryData, 
              items: [...categoryData.items, newItem] 
            });
            setShowAddItemModal(false);
          }}
        />
      )}
    </div>
  );
};

// Add Section Modal
const AddSectionModal = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      description: description.trim(),
      subItems: []
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Add New Section</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="e.g., Demolition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              rows="3"
              placeholder="Describe this work section..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700"
            >
              Add Section
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded font-medium hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Add Item Modal
const AddItemModal = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [maxCoverage, setMaxCoverage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      maxCoverage: maxCoverage.trim()
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Add New Item</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="e.g., Shower doors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Coverage</label>
            <input
              type="text"
              value={maxCoverage}
              onChange={(e) => setMaxCoverage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="e.g., $600 or $2/sqft"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700"
            >
              Add Item
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded font-medium hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RenovationPlanner;