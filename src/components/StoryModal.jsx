import React from 'react';

export default function StoryModal({ story, onClose }) {
  if (!story) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div className="bg-black rounded-md overflow-hidden max-w-md w-full" style={{maxHeight: '90vh'}} onClick={e => e.stopPropagation()}>
        <img src={story.image} alt={story.title} className="w-full h-[80vh] object-cover" />
        <div className="p-4 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{story.title}</div>
              <div className="text-xs text-gray-500">{story.subtitle}</div>
            </div>
            <button onClick={onClose} className="px-3 py-1 border rounded">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
