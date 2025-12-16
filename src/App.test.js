import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
    it('renders learn react link', () => { // <--- CAMBIAR A 'it'
      render(<App />);
      const linkElement = screen.getByText(/learn react/i);
      
      // Nota: .toBeInTheDocument() es de jest-dom. 
      // Si te da error aquí también, cámbialo a un matcher estándar de Jasmine:
      expect(linkElement).toBeTruthy(); 
    });
});
