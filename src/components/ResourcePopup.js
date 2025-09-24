import React from 'react';
import { X } from 'lucide-react';

const ResourcePopup = ({ onClose }) => {
  const articles = [
    { title: 'Understanding and Managing Stress', link: 'https://www.psychologytoday.com/us/basics/stress' },
    { title: 'The Power of Mindfulness', link: 'https://www.mindful.org/meditation/mindfulness-getting-started/' },
    { title: 'Coping Mechanisms for Anxiety', link: 'https://www.healthline.com/health/mental-health/how-to-cope-with-anxiety' },
  ];

  const videos = [
    { title: '5-Minute Guided Meditation', link: 'https://www.youtube.com/watch?v=inpok4MKVLM' },
    { title: 'How to Practice Gratitude', link: 'https://www.youtube.com/watch?v=UtBsl3j0YRQ' },
    { title: 'The Science of Breathing', link: 'https://www.youtube.com/watch?v=_QTJOAI0UoU&t=44s' },
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="absolute inset-0 bg-dark-blue opacity-80" onClick={onClose}></div>
      <div className="relative bg-ivory dark:bg-ebony text-dark-blue dark:text-dark-blue rounded-2xl shadow-2xl p-8 max-w-4xl w-full text-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-dark-blue dark:text-dark-blue hover:text-cinnabar">
          <X className="h-6 w-6" />
        </button>
        <h3 className="text-3xl font-extrabold mb-6">Resource Library</h3>
        
        <div className="grid md:grid-cols-2 gap-8 text-left">
          {/* Articles Section */}
          <div>
            <h4 className="text-2xl font-bold mb-4">Articles</h4>
            <ul className="space-y-3">
              {articles.map((article, index) => (
                <li key={index}>
                  <a 
                    href={article.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-teal-green dark:text-seafoam-green hover:underline font-semibold transition-colors duration-200"
                  >
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Videos Section */}
          <div>
            <h4 className="text-2xl font-bold mb-4">Videos</h4>
            <ul className="space-y-3">
              {videos.map((video, index) => (
                <li key={index}>
                  <a 
                    href={video.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-teal-green dark:text-seafoam-green hover:underline font-semibold transition-colors duration-200"
                  >
                    {video.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcePopup;
