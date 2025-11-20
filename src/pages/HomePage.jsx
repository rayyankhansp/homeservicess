import React, { useEffect, useState } from 'react';
import HomeServicesSearch from '../components/HomeServicesSearchComponent';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const shown = sessionStorage.getItem('hs_modal_shown');
      if (!shown) {
        setTimeout(() => setShowModal(true), 400);
        sessionStorage.setItem('hs_modal_shown', '1');
      }
    } catch (e){ setShowModal(true); }
  }, []);

  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gray-50">
      <div style={{flex:1}} className="max-w-3xl">
        <HomeServicesSearch wpBase="mock" />
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold">क्या आप सेवा प्रदान करना चाहते हैं या सेवा लेना चाहते हैं?</h3>
            <p className="mt-2 text-sm text-gray-600">Are you a Service Provider or looking to hire one?</p>
            <div className="mt-4 flex gap-3 justify-end">
              <button className="px-4 py-2 rounded border" onClick={() => setShowModal(false)}>Skip</button>
              <button className="px-4 py-2 rounded bg-teal-600 text-white" onClick={() => { setShowModal(false); navigate('/login'); }}>Join Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
