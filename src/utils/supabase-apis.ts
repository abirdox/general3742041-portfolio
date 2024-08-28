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

// Contact
export async function fetchContactByUser(session?: Session) {
    return await supabase.from('contact').select().eq('user_id', session?.user.id)
}

export async function createContactByUser(contact: any, session?: Session) {
    return await supabase.from('contact').insert(contact)
}

export async function updateContactByUser(contact: any, id: string, session?: Session) {
    return await supabase.from('contact').update(contact).eq('user_id', session?.user.id).eq('id', id).select()
}

// Experience
export async function fetchExperiencesByUser(session?: Session) {
    return await supabase.from('experience').select().eq('user_id', session?.user.id).order('start_date', { ascending: false })
}

export async function createExperienceByUser(experience: any, session?: Session) {
    return await supabase.from('experience').insert(experience)
}

export async function updateExperienceByUser(experience: any, id: string, session?: Session) {
    return await supabase.from('experience').update(experience).eq('user_id', session?.user.id).eq('id', id).select()
}

export async function deleteExperienceByUser(id: string, session?: Session) {
    return await supabase.from('experience').delete().eq('user_id', session?.user.id).eq('id', id).select()
}

// Storage
export async function removeFiles(names: string[]) {
    return await supabase
        .storage
        .from('public_bucket')
        .remove(names)
}

