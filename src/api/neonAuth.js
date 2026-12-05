import { createClient } from "@neon/neon-js";

const client = createClient(import.meta.env.VITE_NEON_DATABASE_URL || "https://ep-morning-butterfly-b619rj2l.neonauth.c-2.sa-east-1.aws.neon.tech/neondb/auth");

export async function getUserSession() {
    try {
        const { data, error } = await client.auth.getSession();

        if (error) {
            throw new Error(`It was not possible to get session: Status ${error}`)
        }

        if (data?.session) {
            console.log('User is logged in:', data)
            return {data, error: null};
        } else {
            console.log('User is not logged')
            return {data, error: null}
        }
    } catch(err) {
        console.error(err)
        return {data: null, error: {reason: err, message: err.message || "Unexpected error", status: true}}
    }
}

export async function createUserAccount(email, password, name) {
    try {
        const { data, error } = await client.auth.signUp.email({
            email: email,
            password: password,
            name: name,
        })

        if (error) {
            throw new Error(`It was not possible to create user account: Status ${error}`)
        }

        console.log('User has been created!', data?.user)
        return {data, error: null};
    } catch(err) {
        console.error(err)
        return {data: null, error: {reason: err, message: err.message || "Unexpected error", status: true}}
    }
}

export async function signIn(email, password) {
    try {
        const { data, error } = await client.auth.signIn.email({
            email: email,
            password: password
        })

        if (error) {
            throw new Error(`It was not possible to connect in your account: Status ${error}`)
        }

        console.log("You're signed in: ", data?.user.email)
        return {data, error: null};
    } catch(err) {
        console.log(err)
        return {data: null, error: {reason: err, message: err.message || "Unexpected error", status: true}}
    }
}