

import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import stories1 from './stories1.json';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './res.css';

function ResultsPage() {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const query = searchParams.get('query')?.trim().toLowerCase() || '';
    const genre = searchParams.get('category') || '';

    const [currentUtterance, setCurrentUtterance] = useState(null);
    const [playingStoryId, setPlayingStoryId] = useState(null);
    const [voices, setVoices] = useState([]);
    const [selectedStory, setSelectedStory] = useState(null);
    const [highlightedText, setHighlightedText] = useState('');
    const storyIndexRef = useRef(0);
    const storyChunksRef = useRef([]);

    useEffect(() => {
        const fetchVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);
        };

        fetchVoices();
        window.speechSynthesis.onvoiceschanged = fetchVoices;

        const handleVisibilityChange = () => {
            if (document.hidden) {
                window.speechSynthesis.cancel();
                setPlayingStoryId(null);
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            window.speechSynthesis.cancel();
            setPlayingStoryId(null);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    const filteredData = stories1.filter(item => {
        const titleMatches = item.Title.toLowerCase().includes(query);
        const genreMatches = genre ? item.Genre.toLowerCase() === genre.toLowerCase() : true;
        return titleMatches && genreMatches;
    });

    const playStory = (storyText, storyId) => {
        if ('speechSynthesis' in window) {
            if (playingStoryId === storyId && currentUtterance) {
                if (window.speechSynthesis.paused) {
                    window.speechSynthesis.resume();
                    return;
                } else {
                    window.speechSynthesis.cancel();
                    setPlayingStoryId(null);
                    return;
                }
            } else {
                window.speechSynthesis.cancel();
                setPlayingStoryId(null);
            }

            const storyChunks = storyText.split(/[.,]/).filter(Boolean);
            storyChunksRef.current = storyChunks;
            storyIndexRef.current = 0;

            const speakNextChunk = () => {
                const index = storyIndexRef.current;
                if (index < storyChunks.length) {
                    const chunk = storyChunks[index].trim() + '.';
                    const utterance = new SpeechSynthesisUtterance(chunk);
                    utterance.rate = 0.8;
                    utterance.pitch = 1.2;

                    const kidFriendlyVoice = voices.find(voice =>
                        voice.name.toLowerCase().includes('child') ||
                        voice.name.toLowerCase().includes('female') ||
                        voice.name.toLowerCase().includes('en-us')
                    );
                    if (kidFriendlyVoice) {
                        utterance.voice = kidFriendlyVoice;
                    }

                    setHighlightedText(chunk); 
                    window.speechSynthesis.speak(utterance);
                    setCurrentUtterance(utterance);
                    setPlayingStoryId(storyId);

                    utterance.onend = () => {
                        setTimeout(() => {
                            storyIndexRef.current++;
                            speakNextChunk();
                        }, 100);
                    };

                    utterance.onboundary = (event) => {
                        if (event.name === 'word') {
                            const spokenText = storyText.substring(event.charIndex, event.charIndex + event.charLength);
                            setHighlightedText(spokenText);
                        }
                    };
                } else {
                    setPlayingStoryId(null);
                    setHighlightedText(''); 
                }
            };

            speakNextChunk();
        } else {
            alert('Text-to-Speech not supported in this browser.');
        }
    };

    return (
        <div className="results-container">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {filteredData.length > 0 ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {filteredData.map(item => (
                            <div 
                                key={item.Sno}
                                className="story-card" 
                                style={{
                                    border: '1px solid #000000',
                                    padding: '10px',
                                    margin: '10px',
                                    borderRadius: '5px',
                                    width: '300px',
                                    height: '300px',
                                    position: 'relative',
                                    cursor: 'pointer'
                                }}
                                onClick={() => setSelectedStory(item)} 
                            >
                                <h2>{item.Title}</h2>
                                <img 
                                    src={item.url} 
                                    alt={item.Title}
                                    style={{ width: '100%', height: '200px', objectFit: 'contain', borderRadius: '5px' }}
                                />
                                <i
                                    className={`fas ${playingStoryId === item.Sno ? 'fa-pause-circle' : 'fa-play-circle'}`}
                                    style={{
                                        position: 'absolute',
                                        right: '10px',
                                        bottom: '10px',
                                        fontSize: '24px',
                                        color:"#FF1493",
                                        cursor: 'pointer'
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation(); 
                                        playStory(item.Text, item.Sno); 
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No stories found matching your search.</p>
                )}

                {selectedStory && (
                    <div className="modal" style={modalStyles}>
                        <div className="modal-content" style={modalContentStyles}>
                            <h2>{selectedStory.Title}</h2>
                            <img 
                                src={selectedStory.url}
                                alt={selectedStory.Title}
                                style={{ width: '100%', height: '200px', objectFit: 'contain', borderRadius: '5px' }}
                            />
                            <div className="subtitles" style={subtitleStyles}>
                                <p>{highlightedText}</p>
                            </div>
                            <button onClick={() => playStory(selectedStory.Text, selectedStory.Sno)}>Play</button>
                            <button onClick={() => setSelectedStory(null)}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

const modalStyles = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.6)', 
  zIndex: 1000, 
  backdropFilter: 'blur(5px)', 
};

const modalContentStyles = {
  background: '#fdf2e9', 
  borderRadius: '12px',
  padding: '20px',
  maxWidth: '500px',
  minHeight: '300px',
  textAlign: 'center',
  position: 'relative',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', 
  overflowY: 'auto', 
  animation: 'slideIn 0.5s ease-out', 
};

const subtitleStyles = {
  margin: '10px 0',
  fontSize: '20px',
  color: '#FFB6C1', 
  fontFamily: '"Comic Sans MS", "Chalkboard", sans-serif',
  fontStyle: 'italic',
  minHeight: '40px',
  display: 'flex',
  alignItems: 'center', 
  justifyContent: 'center',
  textShadow: '2px 2px 3px rgba(0, 0, 0, 0.2)', 
};
export default ResultsPage;
