import { describe, expect, test } from "vitest";
import { InMemoryUserRepository } from "../../../../src/users/infraestructure/repositories/in-memory-user.repository.ts";
import { User } from "../../../../src/users/domain/entities/user.entity.ts";
import { ConflictError } from "../../../../src/shared/domain/errors/domain.errors.ts";

describe('InMemoryUserRepository', () => {
    test('Retorna undefined cuando el usuario no existe', async () => {
        const repository = new InMemoryUserRepository()

        const result = await repository.findByEmail('noexiste@example.com')

        expect(result).toBeUndefined()
    })

    test('Guarda un usuario y permite encontrarlo por su correo', async () => {
        const repository = new InMemoryUserRepository()
        const user = User.create('mariana', 'mariana@example.com')

        await repository.save(user)

        const result = await repository.findByEmail('mariana@example.com')
        expect(result).toBe(user)
    })

    test('Guarda varios usuarios de forma independiente', async () => {
        const repository = new InMemoryUserRepository()
        const mariana = User.create('mariana', 'mariana@example.com')
        const carlos = User.create('carlos', 'carlos@example.com')

        await repository.save(mariana)
        await repository.save(carlos)

        expect(await repository.findByEmail('mariana@example.com')).toBe(mariana)
        expect(await repository.findByEmail('carlos@example.com')).toBe(carlos)
    })

    test('Rechaza guardar un usuario con un correo ya registrado', async () => {
        const repository = new InMemoryUserRepository()
        const user = User.create('mariana', 'mariana@example.com')
        const duplicate = User.create('otra mariana', 'mariana@example.com')
        await repository.save(user)

        await expect(repository.save(duplicate)).rejects.toThrow(
            new ConflictError('El usuario con el correo mariana@example.com ya existe.')
        )
    })

    test('Conserva el usuario original cuando se rechaza un correo duplicado', async () => {
        const repository = new InMemoryUserRepository()
        const user = User.create('mariana', 'mariana@example.com')
        const duplicate = User.create('otra mariana', 'mariana@example.com')
        await repository.save(user)

        await expect(repository.save(duplicate)).rejects.toBeInstanceOf(ConflictError)

        expect(await repository.findByEmail('mariana@example.com')).toBe(user)
    })
})
