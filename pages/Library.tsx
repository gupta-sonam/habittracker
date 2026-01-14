
import React, { useState } from 'react';
import { AppState, Tracker } from '../types';

interface LibraryProps {
  state: AppState;
  addTracker: (tracker: Tracker) => void;
  addCategory: (category: any) => void;
}

const Library: React.FC<LibraryProps> = ({ state, addTracker, addCategory }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTrackerName, setNewTrackerName] = useState('');
  const [selectedCat, setSelectedCat] = useState(state.categories[0]?.id || '');

  const handleAdd = () => {
    if (!newTrackerName.trim()) return;
    
    const category = state.categories.find(c => c.id === selectedCat);
    const newTracker: Tracker = {
      id: `track-${Date.now()}`,
      categoryId: selectedCat,
      name: newTrackerName,
      icon: category?.icon || '📝',
      color: category?.color || '#58CC02',
      streak: 0,
      lastCompleted: null,
      history: []
    };

    addTracker(newTracker);
    setNewTrackerName('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-800">Your Hub</h1>
        <p className="text-gray-500">Explore and create new trackers</p>
      </header>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 gap-4">
        {state.categories.map(cat => (
          <div 
            key={cat.id} 
            className="p-4 rounded-2xl border-2 border-b-4 bg-white transition-all active:translate-y-1 active:border-b-2"
            style={{ borderColor: cat.color }}
          >
            <span className="text-3xl block mb-2">{cat.icon}</span>
            <h3 className="font-bold text-gray-700">{cat.name}</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">
              {state.trackers.filter(t => t.categoryId === cat.id).length} Trackers
            </p>
          </div>
        ))}
        
        <button 
          onClick={() => setShowAddForm(true)}
          className="p-4 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <span className="text-2xl text-gray-400 mb-1">+</span>
          <span className="text-xs font-bold text-gray-400">Add Tracker</span>
        </button>
      </div>

      {/* Suggested Trackers */}
      <section>
        <h2 className="text-lg font-bold text-gray-700 mb-3">Popular Daily Quests</h2>
        <div className="space-y-3">
          {['Night Skin Routine', 'Morning Yoga', 'Hydration Goal'].map(habit => (
            <div key={habit} className="flex items-center justify-between bg-white p-4 rounded-2xl border-2 border-gray-100 duo-shadow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">✨</div>
                <span className="font-bold text-gray-700">{habit}</span>
              </div>
              <button className="text-blue-500 font-bold text-sm bg-blue-50 px-3 py-1 rounded-full border border-blue-100">ADD</button>
            </div>
          ))}
        </div>
      </section>

      {/* Add Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">New Tracker</h3>
              <button onClick={() => setShowAddForm(false)} className="text-gray-400">✕</button>
            </div>
            
            <input 
              value={newTrackerName}
              onChange={(e) => setNewTrackerName(e.target.value)}
              placeholder="What do you want to track?"
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-400 focus:outline-none font-medium"
            />

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Category</label>
              <div className="grid grid-cols-4 gap-2">
                {state.categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCat(cat.id)}
                    className={`p-3 rounded-xl text-2xl border-2 transition-all ${
                      selectedCat === cat.id ? 'border-blue-400 bg-blue-50' : 'border-gray-100'
                    }`}
                  >
                    {cat.icon}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleAdd}
              className="w-full bg-[#58CC02] hover:bg-[#46A302] text-white font-bold py-4 rounded-2xl duo-button-shadow transition-all"
            >
              CREATE TRACKER
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
