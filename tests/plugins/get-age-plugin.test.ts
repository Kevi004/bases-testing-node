import { getAge } from '../../src/plugins/get-age.plugin';


describe('plugins/get-age.plugin.ts',() => {
    test('getAge() should return the age of a person',() => {
        const birthdate = '2001-02-20';
        const age = getAge(birthdate);
        expect(typeof age).toBe('number');
    });
});