import { getUserById } from '../../src/js-foundation/03-callbacks';

describe('js-foundation/03-callbacks',() => {
    test('getUserById should return an error if user does not exist',(done)=>{
        const id = 10;
        getUserById(id, (err , user)=>{
            expect(err).toBe(`User not found with id ${id}`);
            expect(user).toBeUndefined();
            done();
        }); 
    });

    test('getUserById should return John Doe or Jane Doe',(done)=>{
        const id = 2;
        getUserById(id, (err , user)=>{
            expect(err).toBeUndefined();
            expect(user).toEqual({id: 2, name: "Jane Doe"});
            done();
        }); 
    });
});


