import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/shared/Layout';
import CareerPage from './pages/CareerPage';
import SWOTPage from './pages/SWOTPage';
import NemesisPage from './pages/NemesisPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout currentPageName="Career"><CareerPage /></Layout>} />
        <Route path="/swot" element={<Layout currentPageName="SWOT"><SWOTPage /></Layout>} />
        <Route path="/nemesis" element={<Layout currentPageName="Nemesis"><NemesisPage /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;

