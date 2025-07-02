//searchbar.js

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom'; 
// import './styles.css';

// function SearchBar() {
//     const [query, setQuery] = useState('');
//     const [selectedOption, setSelectedOption] = useState('');
//     const [isDropdownVisible, setIsDropdownVisible] = useState(false);

//     const navigate = useNavigate();

//     const handleInputChange = (e) => {
//         setQuery(e.target.value);
//     };

//     const handleOptionChange = (e) => {
//         const selectedGenre = e.target.value;
//         setSelectedOption(selectedGenre);
//         // Navigate to search results page when genre is selected
//         if (selectedGenre) {
//             navigate(`/search-results?category=${selectedGenre}`); // Navigate without needing a story name
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter' && query.trim() !== '') {
//             handleSearch();
//         }
//     };

//     const handleSearch = () => {
//         if (query.trim() !== '') {
//             navigate(`/search-results?query=${query}&category=${selectedOption}`);
//         } else {
//             alert('Please enter a search term');
//         }
//     };

//     const toggleDropdown = () => {
//         setIsDropdownVisible(!isDropdownVisible);
//     };

//     return (
//         <div className="background-container">
//             <div 
//                 style={{ 
//                     display: 'flex', 
//                     flexDirection: 'column', 
//                     alignItems: 'center', 
//                     justifyContent: 'center', 
//                     height: '100vh',
//                     marginTop: '-200px', 
//                 }}
//             > 
//                 <div style={{ textAlign: 'center', marginBottom: '20px' }}>
//                     <h1 style={{ fontSize: '80px' }}>Tale Time</h1>
//                 </div>

//                 <div 
//                     style={{ 
//                         display: 'flex', 
//                         alignItems: 'center', 
//                         justifyContent: 'center', 
//                         border: '2px solid #F55C5E', 
//                         borderRadius: '30px', 
//                         padding: '10px 20px',
//                         position: 'relative'
//                     }}
//                 >
//                     <button 
//                         onClick={() => navigate('/')} 
//                         style={{
//                             backgroundColor: 'transparent', 
//                             border: 'none', 
//                             fontSize: '18px', 
//                             marginRight: '20px', 
//                             cursor: 'pointer',
//                             outline: 'none'
//                         }}
//                     >
//                         Home
//                     </button>

//                     <span style={{ borderLeft: '2px solid #F55C5E', height: '30px', marginRight: '20px' }}></span>

                    
//                     <div style={{ position: 'relative' }}>
//                         <button 
//                             onClick={toggleDropdown} 
//                             style={{
//                                 backgroundColor: 'transparent', 
//                                 border: 'none', 
//                                 fontSize: '18px', 
//                                 marginRight: '20px', 
//                                 cursor: 'pointer',
//                                 outline: 'none'
//                             }}
//                         >
//                             Genre
//                         </button>

//                         {isDropdownVisible && (
//                             <div 
//                                 style={{ 
//                                     position: 'absolute', 
//                                     top: '40px', 
//                                     left: '0', 
//                                     zIndex: 1, 
//                                     backgroundColor: '#fff', 
//                                     border: '1px solid #F55C5E', 
//                                     borderRadius: '10px',
//                                     padding: '5px',
//                                     width: '150px',
//                                     textAlign: 'center'
//                                 }}
//                             >
//                                 <select 
//                                     value={selectedOption} 
//                                     onChange={handleOptionChange} 
//                                     style={{ 
//                                         width: '100%', 
//                                         padding: '8px', 
//                                         borderRadius: '5px', 
//                                         border: '1px solid #F55C5E' 
//                                     }}
//                                 >
//                                     <option value="">Select Genre</option>
//                                     <option value="Fairy tale">Fairytale</option>
//                                     <option value="Folktale">Folktale</option>
//                                     <option value="Comedy">Comedy</option>
//                                     <option value="Fable">Fable</option>
//                                     <option value="Moral">Moral</option>
//                                     <option value="Scary">Scary</option>
                                    
//                                 </select>
//                             </div>
//                         )}
//                     </div>

//                     <span style={{ borderLeft: '2px solid #F55C5E', height: '30px', marginRight: '20px' }}></span>

//                     <input
//                         type="text"
//                         value={query}
//                         onChange={handleInputChange}
//                         onKeyPress={handleKeyPress}
//                         placeholder="Search..."
//                         style={{
//                             padding: '8px',
//                             border: 'none',
//                             outline: 'none',
//                             fontSize: '16px',
//                             textAlign: 'center',
//                             width: '150px'
//                         }}
//                     />

//                     <span style={{ borderLeft: '2px solid #F55C5E', height: '30px', marginRight: '10px', marginLeft: '10px' }}></span>

//                     <button 
//                         onClick={handleSearch} 
//                         style={{
//                             backgroundColor: 'transparent', 
//                             border: 'none', 
//                             fontSize: '18px', 
//                             cursor: 'pointer',
//                             outline: 'none'
//                         }}
//                     >
//                         <i className="fa fa-search"></i> Search
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SearchBar;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './styles.css';

function SearchBar() {
    const [query, setQuery] = useState('');
    const [selectedOption, setSelectedOption] = useState('');
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleOptionChange = (e) => {
        const selectedGenre = e.target.value;
        setSelectedOption(selectedGenre);
        if (selectedGenre) {
            navigate(`/search-results?category=${selectedGenre}`);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && query.trim() !== '') {
            handleSearch();
        }
    };

    const handleSearch = () => {
        if (query.trim() !== '') {
            navigate(`/search-results?query=${query}&category=${selectedOption}`);
        } else {
            alert('Please enter a search term');
        }
    };

    const toggleDropdown = () => {
        setIsDropdownVisible(!isDropdownVisible);
    };

    const handleMicSearch = () => {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            alert('Speech recognition is not supported in this browser.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const spokenQuery = event.results[0][0].transcript.trim();
            setQuery(spokenQuery);
            navigate(`/search-results?query=${encodeURIComponent(spokenQuery)}`);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            alert('Error with speech recognition. Please try again.');
        };

        recognition.onend = () => {
            console.log('Speech recognition ended.');
        };

        recognition.start();
    };
    
    return (
        <div className="background-container">
            <div 
                style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    height: '100vh',
                    marginTop: '-200px',
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <h1 style={{ fontSize: '80px' }}>Tale Time</h1>
                </div>

                <div 
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        border: '2px solid #F55C5E', 
                        borderRadius: '30px', 
                        padding: '10px 20px',
                        position: 'relative'
                    }}
                >
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Search..."
                        style={{
                            padding: '8px',
                            border: 'none',
                            outline: 'none',
                            fontSize: '16px',
                            textAlign: 'center',
                            width: '200px'
                        }}
                    />

                    <button 
                        onClick={handleSearch} 
                        style={{
                            backgroundColor: 'transparent', 
                            border: 'none', 
                            fontSize: '18px', 
                            marginLeft: '10px', 
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        <i className="fa fa-search"></i> Search
                    </button>

                    <button 
                        onClick={handleMicSearch} 
                        style={{
                            backgroundColor: 'transparent', 
                            border: 'none', 
                            fontSize: '18px', 
                            marginLeft: '10px', 
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                        title="Click to speak"
                    >
                        <i className="fa fa-microphone"></i>
                    </button>
                </div>

                <div style={{ position: 'relative', marginTop: '20px' }}>
                    <button 
                        onClick={toggleDropdown} 
                        style={{
                            backgroundColor: 'transparent', 
                            border: 'none', 
                            fontSize: '18px', 
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        Select Genre
                    </button>

                    {isDropdownVisible && (
                        <div 
                            style={{ 
                                position: 'absolute', 
                                top: '30px', 
                                left: '0', 
                                zIndex: 1, 
                                backgroundColor: '#fff', 
                                border: '1px solid #F55C5E', 
                                borderRadius: '10px',
                                padding: '10px',
                                width: '150px'
                            }}
                        >
                            <select 
                                value={selectedOption} 
                                onChange={handleOptionChange} 
                                style={{ 
                                    width: '100%', 
                                    padding: '8px', 
                                    borderRadius: '5px', 
                                    border: '1px solid #F55C5E' 
                                }}
                            >
                                <option value="">Select Genre</option>
                                <option value="Fairy tale">Fairytale</option>
                                <option value="Folktale">Folktale</option>
                                <option value="Comedy">Comedy</option>
                                <option value="Fable">Fable</option>
                                <option value="Moral">Moral</option>
                                <option value="Scary">Scary</option>
                            </select>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SearchBar;
