import { Session } from "@supabase/supabase-js";
import { supabase } from "./config";

export async function fetchUserDetails(session?: Session) {
    return await supabase.from('user-details').select()
}

export async function signUpNewUser(email: string, password: string) {
    return await supabase.auth.signUp({ email, password })
}

export async function signInWithEmail(email: string, password: string) {
    return await supabase.auth.signInWithPassword({ email, password })
}

export async function resetPasswordForEmail(email: string) {
    await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'http://example.com/account/update-password',
    })
}