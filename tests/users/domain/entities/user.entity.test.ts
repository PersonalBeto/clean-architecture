import { describe, expect, test } from "vitest";
import { User } from "../../../../src/users/domain/entities/user.entity.ts";
import { ValidationError } from "../../../../src/shared/domain/errors/domain.errors.ts";



describe('User Entity', () => {
    test('Crea un nevo usuario verificando su nomnbre e imail', () => {
        const user = User.create('   mariana  ', '  mariana@example.coM ')

        expect(user).toBeInstanceOf(User)
        expect(user.name).toBe('mariana')
        expect(user.email).toBe('mariana@example.com')
    })

    test.each(['', '    ', '\t\n'])('rechaza el nombre vacío %j', (name) => {
        expect(() => User.create(name, 'mariana@example.com')).toThrow(
            new ValidationError('El nombre es obligatorio.')
        )
    })

    test.each(['', '    example.com', '\t\n'])('rechaza el correo %j', (email) => {
        expect(() => User.create('mariana', email)).toThrow(
            new ValidationError('El email debe contener una @.')
        )
    })

    test('Acepta un email con @ deacuerdo a la regla de la entidad', () => {
        const user = User.create('mariana', 'mariana@example.com')

        expect(user.email).toBe('mariana@example.com')
    })

    test('No permite modificar los datos, ya que son readonly', () => {
        const user = User.create('mariana', 'mariana@example.com')

        expect(Reflect.set(user, 'name', 'maria mariana')).toBe(false)
        expect(Reflect.set(user, 'email', 'maria.mariana@example.com')).toBe(false)
    })    

})