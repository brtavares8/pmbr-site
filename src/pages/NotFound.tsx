import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Página não encontrada</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md">
          Desculpe, a página que procura não existe ou foi removida.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Voltar à Página Inicial
          </Button>
        </Link>
      </div>
    </div>
  );
}
