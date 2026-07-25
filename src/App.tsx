import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/layout/Layout';
import { QuemSomos } from './pages/QuemSomos';
import { Servicos } from './pages/Servicos';
import { ComoTrabalhamos } from './pages/ComoTrabalhamos';
import { Portefolio } from './pages/Portefolio';
import { Contactos } from './pages/Contactos';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<QuemSomos />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/como-trabalhamos" element={<ComoTrabalhamos />} />
            <Route path="/portefolio" element={<Portefolio />} />
            <Route path="/contactos" element={<Contactos />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;
