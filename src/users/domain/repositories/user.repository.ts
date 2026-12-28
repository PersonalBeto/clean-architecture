/*
  This contract defines how we want to find and save the object, without selecting a storage technology.
  This invests the dependency toward  in an abstraction.
  Without it, our Use Cases would be coupled with a concrete repository.
*/
import type { User } from './../entities/user.entity.ts'

export interface UserRepository {
    findByEmail(email: string): Promise< User | undefined >
    save(user: User): Promise<void>
}