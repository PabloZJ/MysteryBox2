import React from 'react';
import { render } from '@testing-library/react';
import DynamicForm from '../../../components/molecules/DynamicForm';

describe('DynamicForm (Karma + Jasmine)', () => {

    const mockInputs = [
        { id: 'name', label: 'Nombre', type: 'text', value: '' },
        { id: 'email', label: 'Correo', type: 'email', value: '' }
    ];

    it('renderiza', () => {
        const { container } = render(<DynamicForm inputs={mockInputs} />);

        expect(container.textContent).toContain('Nombre');
        expect(container.textContent).toContain('Correo');
    });

});
