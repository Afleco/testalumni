import { render, screen } from '@testing-library/react';
import FormUsuario from '../components/FormUsuario';
import userEvent from '@testing-library/user-event';

describe('FormUsuario componente', () => {

    let button;
    let campoTexto;
    let cabecera;
    
    beforeEach(() => {
        render(<FormUsuario />);
        button = screen.getByRole('button', { name: 'Submit' });
        campoTexto = screen.getByLabelText('Nombre');
        cabecera = screen.getByRole('heading', { level: 2 });
    });

    it('comprobar que se renderiza el botón', () => {
        expect(button).toBeInTheDocument();
    });

    it('comprobar que se renderiza el campo de texto', () => {
        expect(campoTexto).toBeInTheDocument();
    });

    it('comprobar que se renderiza la cabecera de nivel 2', () => {
        expect(cabecera).toBeInTheDocument();
    });

    it('comprobar que cuando el usuario escribe su nombre y pica el botón se borra el nombre', async () => {
        const user = userEvent.setup();
        
        await user.clear(campoTexto);
        await user.type(campoTexto, 'Alejandro');
        await user.click(button);
        
        expect(campoTexto).toHaveValue('');
    });
});