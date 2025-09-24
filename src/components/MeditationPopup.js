import React, { useState } from 'react';
import useSound from 'use-sound';
import { X, PlayCircle, PauseCircle } from 'lucide-react';

const MeditationPopup = ({ onClose }) => {
  const [play, { pause, stop, isPlaying }] = useSound(
    '/meditation.mp3'
  );

  const handleToggleExercise = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handleStopMusic = () => {
    stop();
  };

  const handleClose = () => {
    if (isPlaying) {
      pause();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-dark-blue bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-ivory dark:bg-ebony p-8 rounded-2xl shadow-2xl w-full max-w-lg mx-4 text-center relative">
        <button onClick={handleClose} className="absolute top-4 right-4 text-dark-blue dark:text-dark-blue hover:text-cinnabar">
          <X className="w-6 h-6" />
        </button>
        <h3 className="text-3xl font-bold text-dark-blue dark:text-seafoam-green mb-6">Guided Meditation</h3>

        <div className="flex flex-col items-center justify-center mb-8">
          <div className="relative w-48 h-48 mb-4">
            <div className="absolute inset-0 border-4 border-teal-green dark:border-seafoam-green rounded-full opacity-50 animate-pulse-slow"></div>
            <div className="relative w-full h-full flex items-center justify-center">
              <span className="text-2xl font-semibold text-dark-blue dark:text-dark-blue">
                {isPlaying ? 'Music Playing...' : 'Start Music'}
              </span>
            </div>
          </div>

          <div className="flex space-x-4">
            <button onClick={handleToggleExercise} className="bg-dark-blue text-white py-2 px-6 rounded-full shadow-lg hover:bg-dark-blue transition-colors flex items-center space-x-2">
              {isPlaying ? (
                <>
                  <PauseCircle className="w-5 h-5" />
                  <span>Pause Music</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-5 h-5" />
                  <span>Play Music</span>
                </>
              )}
            </button>

            <button onClick={handleStopMusic} className="bg-red-600 text-white py-2 px-6 rounded-full shadow-lg hover:bg-red-800 transition-colors">
              Stop Music
            </button>
          </div>
        </div>

        <div className="text-left text-dark-blue dark:text-dark-blue">
          <h4 className="text-xl font-bold mb-2">Instructions:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Find a comfortable position and close your eyes.</li>
            <li>Follow the rhythm of the animation to guide your breathing.</li>
            <li>Focus on the sound of the music to clear your mind.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MeditationPopup;
