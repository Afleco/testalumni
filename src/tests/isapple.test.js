import isapple from '../helper/isapple'

describe('isapple', () => {
    it('debe retornar un booleano', () => {
        const result = isapple('manzana');
        expect(typeof result).toBe('boolean')
    })

    it('debe retornar true si la string es manzana', () => {
        const result = isapple('manzana');
        expect(result).toBe(true);
    })

    it('debe retornar false si la string no es manzana', () => {
        const result = isapple('pera');
        expect(result).toBe(false);
    })
});