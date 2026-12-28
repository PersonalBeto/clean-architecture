import { ConflictError } from "../../../shared/domain/errors/domain.errors.ts"
import { User } from "../../domain/entities/user.entity.ts"
import type { UserRepository } from "../../domain/repositories/user.repository.ts"


export class RegisterUserUseCase {
    private readonly userRepository: UserRepository
    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository
    }

    // We can change the method name to something more explicit, such as register.
    async execute(name: string, email: string): Promise<User> {
        const user = User.create(name, email)

        if ( await this.userRepository.findByEmail(user.email) ) {
            throw new ConflictError(`El usuario con el correo ${user.email} ya existe.`)
        }

        await this.userRepository.save(user)

        return user
    }

}