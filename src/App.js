
import './App.css';
import SearchBar from './SearchBar';
import ResultsPage from './ResultsPage';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<SearchBar />} />  {/* Home page with search bar */}
                <Route path="/search-results" element={<ResultsPage />} />  {/* Search results page */}
               
            </Routes>
        </Router>
    );
}

export default App;

