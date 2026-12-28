/* 
  We defined the object and its rules.
  The purpose of a private constructor is to always use the create method.
*/
import { ValidationError } from './../../../shared/domain/errors/domain.errors.ts'

export class User {
    readonly name: string
    readonly email: string

    private constructor( name: string, email: string ){
        this.name = name
        this.email = email

        /* JavaScipt does not recognize the readonly, 
           so the next line protects the object to from future changes.
        */
        Object.freeze(this)
    }

    static create( name: string, email: string ) : User{
        const cleanName = name.trim()
        const cleanEmail = email.trim().toLowerCase()

        if ( !cleanName ) throw new ValidationError('El nombre es obligatorio.')

        if ( !cleanEmail.includes('@') ) throw new ValidationError('El email debe contener una @.')
        
        return new User(cleanName, cleanEmail)
    }
}