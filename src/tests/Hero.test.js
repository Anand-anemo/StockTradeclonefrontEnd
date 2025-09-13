import Hero from '../landing_page/home/Hero';
import {render,screen} from '@testing-library/react';

describe('Hero Component',()=>{
    test('renders hero image',()=>{
        render(<Hero/>);
        const heroimage=screen.getByAltText('Hero Image');
        expect(heroimage).toBeInTheDocument();
    })
})