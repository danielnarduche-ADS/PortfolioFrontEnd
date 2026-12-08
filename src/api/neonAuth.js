import { createClient } from "@neon/neon-js";

const neonAuthUrl = import.meta.env.VITE_NEON_DATABASE_URL || "https://ep-morning-butterfly-b619rj2l.c-2.sa-east-1.aws.neon.tech/neondb";

const client = createClient(neonAuthUrl || "https://ep-morning-butterfly-b619rj2l.c-2.sa-east-1.aws.neon.tech/neondb");

export async function getUserSession() {
    try {
        const { data, error } = await client.auth.getSession();

        if (error) {
            throw new Error(error.message || "A connection failure occurred while running getUserSession.");
        }

        return { 
            data: data?.session ? data : null, 
            error: null 
        };

    } catch (err) {
        const isNetworkError = !navigator.onLine || /fetch|networkerror|load failed/i.test(err.message || "");

        return {
            data: null,
            error: {
                reason: err,
                message: isNetworkError 
                    ? "No internet connection. Check your network." 
                    : (err.message || "Unexpected error while checking the session."),
                status: true
            }
        };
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
            throw new Error(error.message || "A connection failure occurred while running createUserAccount.");
        }

        console.log('User has been created!', data?.user)
        return {data, error: null};
    } catch (err) {
        const isNetworkError = !navigator.onLine || /fetch|networkerror|load failed/i.test(err.message || "");

        return {
            data: null,
            error: {
                reason: err,
                message: isNetworkError 
                    ? "No internet connection. Check your network." 
                    : (err.message || "Unexpected error while creating the account."),
                status: true
            }
        };
    }
}

export async function signIn(email, password) {
    try {
        const { data, error } = await client.auth.signIn.email({
            email: email,
            password: password
        })

        if (error) {
            throw new Error(error.message || "A connection failure occurred while running signIn.");
        }

        console.log("You're signed in: ", data?.user.email)
        return {data, error: null};
    } catch (err) {
        const isNetworkError = !navigator.onLine || /fetch|networkerror|load failed/i.test(err.message || "");

        return {
            data: null,
            error: {
                reason: err,
                message: isNetworkError 
                    ? "No internet connection. Check your network." 
                    : (err.message || "Unexpected error while signing in."),
                status: true
            }
        };
    }
}

export async function signOut() {
    try {
        const { error } = await client.auth.signOut();

        if (error) {
            throw new Error(error.message || "A connection failure occurred while running signOut.")
        }

        return {data: null, error: null};
    } catch (err) {
        const isNetworkError = !navigator.onLine || /fetch|networkerror|load failed/i.test(err.message || "");

        return {
            data: null,
            error: {
                reason: err,
                message: isNetworkError 
                    ? "No internet connection. Check your network." 
                    : (err.message || "Unexpected error while signing out."),
                status: true
            }
        };
    }
}