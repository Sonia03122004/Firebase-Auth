import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import GratitudeLogList from './GratitudeLogList';
import { PlusCircle, Notebook, Heart, X } from 'lucide-react';

const GratitudeLog = ({ onClose }) => {
  const [things, setThings] = useState(['', '', '']);
  const [message, setMessage] = useState('');
  const [userId, setUserId] = useState(null);
  const [showPastLogs, setShowPastLogs] = useState(false);

  useState(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleInputChange = (index, value) => {
    const newThings = [...things];
    newThings[index] = value;
    setThings(newThings);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!userId) {
      setMessage("You must be logged in to save.");
      return;
    }
    const filteredThings = things.filter(thing => thing.trim() !== '');
    if (filteredThings.length === 0) {
      setMessage("Please write at least one thing you are grateful for.");
      return;
    }
    try {
      await addDoc(collection(db, 'gratitude-logs'), {
        userId: userId,
        things: filteredThings,
        timestamp: serverTimestamp(),
      });
      setMessage("Gratitude log saved successfully!");
      setThings(['', '', '']);
    } catch (error) {
      console.error("Error saving gratitude log:", error);
      setMessage("Failed to save log. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="absolute inset-0 bg-dark-blue opacity-80" onClick={onClose}></div>
      <div className="relative bg-ivory dark:bg-ebony p-8 rounded-2xl shadow-2xl w-full max-w-2xl mx-auto text-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-dark-blue dark:text-ivory hover:text-cinnabar">
          <X className="h-6 w-6" />
        </button>
        <h3 className="text-3xl font-bold text-dark-blue dark:text-dark-blue mb-6 text-center">Gratitude Log</h3>
        <p className="text-sm text-dark-blue dark:text-dark-blue text-center mb-6">
          Focus on three positive things to shift your perspective.
        </p>
        <form onSubmit={handleSave} className="space-y-4">
          {things.map((thing, index) => (
            <div key={index} className="flex items-center bg-ivory dark:bg-ivory rounded-full shadow-inner p-3">
              <span className="text-xl text-dark-blue dark:text-dark-blue mr-3">{index + 1}.</span>
              <input
                type="text"
                placeholder={`I am grateful for... (${3 - index} things left)`}
                className="w-full bg-transparent border-none focus:outline-none text-dark-blue dark:text-dark-blue"
                value={thing}
                onChange={(e) => handleInputChange(index, e.target.value)}
              />
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-dark-blue dark:bg-seafoam-green text-white font-bold py-3 px-4 rounded-full shadow-lg transition-colors duration-200 transform hover:scale-105 hover:bg-dark-blue dark:hover:bg-teal-green"
          >
            <div className="flex items-center justify-center space-x-2">
              <PlusCircle className="h-5 w-5" />
              <span>Save Entry</span>
            </div>
          </button>
        </form>
        {message && (
          <p className={`mt-4 text-center text-sm font-semibold ${message.includes('success') ? 'text-green-600' : 'text-cinnabar'}`}>
            {message}
          </p>
        )}

        {/* Button to open the pop-up */}
        <button
          onClick={() => setShowPastLogs(true)}
          className="w-full mt-4 bg-dark-blue dark:bg-seafoam-green text-white font-bold py-3 px-4 rounded-full shadow-lg transition-colors duration-200 transform hover:scale-105 hover:bg-dark-blue dark:hover:bg-teal"
        >
          <div className="flex items-center justify-center space-x-2">
            <Notebook className="h-5 w-5" />
            <span>View Past Logs</span>
          </div>
        </button>

        {/* The Pop-up/Modal for Past Logs */}
        {showPastLogs && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-dark-blue p-8 rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] overflow-y-auto relative">
              <button
                onClick={() => setShowPastLogs(false)}
                className="absolute top-4 right-4 text-dark-blue dark:text-ivory text-xl font-bold"
              >
                <X className="w-6 h-6" />
              </button>
              <GratitudeLogList userId={userId} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GratitudeLog;
