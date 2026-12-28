import { ConflictError } from "../../../shared/domain/errors/domain.errors.ts";
import type { UserRepository } from "../../domain/repositories/user.repository.ts";
import { User } from "../../domain/entities/user.entity.ts";

export class InMemoryUserRepository implements UserRepository {
    private readonly users = new Map<string, User>()

    async findByEmail(email: string): Promise<User | undefined> {
        return this.users.get(email)
    }

    async save(user: User): Promise<void> {
        if ( this.users.has(user.email) ) {
           throw new ConflictError(`El usuario con el correo ${user.email} ya existe.`)
        }

        this.users.set(user.email, user)
    }
}
