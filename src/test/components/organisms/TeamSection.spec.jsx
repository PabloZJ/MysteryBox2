import React from 'react';
import { render } from '@testing-library/react';
import TeamSection from '../../../components/organisms/TeamSection';

describe('TeamSection', () => {
    it('debería renderizar el título del equipo', () => {
        const { getByText } = render(<TeamSection />);
        expect(getByText('Nuestro Equipo')).toBeTruthy();
    });

    it('debería renderizar las tarjetas del equipo', () => {
        const { getByText } = render(<TeamSection />);
        expect(getByText('Pablo Zúñiga')).toBeTruthy();
        expect(getByText('Sebastian Vargas')).toBeTruthy();
        expect(getByText('Lucas Aliaga')).toBeTruthy();
    });
});
