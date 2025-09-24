import React, { useState } from 'react';
import { X } from 'lucide-react';
import { db, auth } from '../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

const MoodLogPopup = ({ onClose }) => {
  const [mood, setMood] = useState(null);
  const [entry, setEntry] = useState('');
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '🙂', label: 'Good' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😟', label: 'Anxious' },
    { emoji: '😞', label: 'Sad' },
    { emoji: '😡', label: 'Angry' },
  ];

  const handleSave = async () => {
    if (!mood || !entry) {
      setMessage('Please select a mood and write an entry.');
      return;
    }

    setIsSaving(true);
    setMessage('Saving your mood log...');

    try {
      const user = auth.currentUser;
      if (!user) {
        setMessage('You must be logged in to save your mood log.');
        setIsSaving(false);
        return;
      }

      await addDoc(collection(db, 'mood-logs'), {
        userId: user.uid,
        mood: mood,
        entry: entry,
        timestamp: serverTimestamp(),
      });

      setMessage('Mood log saved successfully!');
      setMood(null);
      setEntry('');
    } catch (error) {
      console.error('Error saving mood log:', error);
      setMessage('Failed to save mood log. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="absolute inset-0 bg-dark-blue opacity-80" onClick={onClose}></div>
      <div className="relative bg-ivory dark:bg-ebony text-dark-blue dark:text-ivory rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-dark-blue dark:text-ivory hover:text-cinnabar">
          <X className="h-6 w-6" />
        </button>
        <h3 className="text-3xl font-extrabold mb-4">Mood Journaling</h3>
        <p className="text-sm mb-6">
          How are you feeling today?
        </p>

        <div className="flex justify-around mb-6">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => setMood(m.label)}
              className={`p-3 rounded-full text-4xl transform transition-transform hover:scale-110
                          ${mood === m.label ? 'bg-seafoam-green shadow-lg' : 'bg-ivory dark:bg-dark-blue'}
                          focus:outline-none`}
            >
              {m.emoji}
            </button>
          ))}
        </div>

        <textarea
          className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-green resize-none
                     bg-white dark:bg-ebony text-dark-blue dark:text-ivory"
          placeholder="Write a few words about your day..."
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        />

        <button
          onClick={handleSave}
          className="w-full mt-4 bg-teal-green dark:bg-seafoam-green text-white font-bold py-3 px-4 rounded-full shadow-lg transition-colors duration-200 transform hover:scale-105 hover:bg-dark-blue dark:hover:bg-teal-green"
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Mood'}
        </button>

        {message && (
          <p className={`mt-4 text-center text-sm font-semibold ${message.includes('success') ? 'text-green-600' : 'text-cinnabar'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default MoodLogPopup;
