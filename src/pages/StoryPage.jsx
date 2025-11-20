import React, { useState } from 'react';
import StoryModal from '../components/StoryModal';

const MOCK_STORIES = [
  { id: 1, title: 'Ravi Kumar — Plumber', subtitle: 'Jaipur • 2h', image: 'https://images.unsplash.com/photo-1581092795364-1a6ff5a9e6a3?w=1200&q=80', isOnline: true },
  { id: 2, title: 'Suman Electric — Electrician', subtitle: 'Jaipur • 5h', image: 'https://images.unsplash.com/photo-1581091012184-7b6d29b5f2d4?w=1200&q=80', isOnline: false },
  { id: 3, title: 'Asha — Salon at Home', subtitle: 'Tonk • 1d', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=80', isOnline: true },
  { id: 4, title: 'Car Care Garage', subtitle: 'Sikar • 3d', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80', isOnline: true },
  { id: 5, title: 'Deepak — Carpenter', subtitle: 'Bikaner • 7h', image: 'https://images.unsplash.com/photo-1591017441603-1a6b1d7fd8e6?w=1200&q=80', isOnline: false },
];

export default function StoryPage() {
  const [active, setActive] = useState(null);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Stories</h2>
        <p className="text-sm text-gray-600 mb-6">Quick stories from local service providers — tap to view.</p>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {MOCK_STORIES.map(story => (
            <div key={story.id} className="flex-shrink-0 w-44" onClick={() => setActive(story)}>
              <div className="relative rounded-lg overflow-hidden shadow-md">
                <img src={story.image} alt={story.title} className="w-full h-56 object-cover" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <div className={`w-9 h-9 rounded-full border-2 ${story.isOnline ? 'ring-2 ring-green-400' : 'ring-2 ring-gray-300'}`}>
                    <img src={story.image} alt="avatar" className="w-full h-full object-cover rounded-full" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent text-white">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold truncate">{story.title}</div>
                    <div className="text-xs">{story.subtitle}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_STORIES.map(story => (
            <div key={story.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
              <img src={story.image} alt={story.title} className="w-20 h-20 object-cover rounded-md" />
              <div className="flex-1">
                <div className="font-semibold">{story.title}</div>
                <div className="text-xs text-gray-500">{story.subtitle}</div>
                <div className="mt-2 text-sm text-gray-600">{story.isOnline ? <span className="inline-block px-2 py-1 rounded-full bg-green-100 text-green-700">Online</span> : <span className="inline-block px-2 py-1 rounded-full bg-gray-100 text-gray-700">Offline</span>}</div>
              </div>
              <div>
                <button className="px-3 py-2 bg-teal-600 text-white rounded" onClick={() => setActive(story)}>View</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <StoryModal story={active} onClose={() => setActive(null)} />
    </div>
  );
}
