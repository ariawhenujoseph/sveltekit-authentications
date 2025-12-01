import { superValidate, message } from "sveltekit-superforms";
import type { PageServerLoad } from "./$types";
import { zod4 } from "sveltekit-superforms/adapters";
import { registrationSchema } from "$lib/schemas/authentication";
import { fail, redirect, type Actions } from "@sveltejs/kit";

export const load: PageServerLoad = async () => {
    const form = await superValidate(zod4(registrationSchema));
    return { form };
}

export const actions: Actions = {
    default: async ({ request, locals: { supabase } }) => {
        const form = await superValidate(request, zod4(registrationSchema));
        if (!form.valid) return fail(400, { form });

        const { username, email, password } = form.data;

        const { error: supabaseError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { username }
            }
        });

        if (supabaseError) {
            return message(form, supabaseError.message);
        }

        return redirect(303, "/login")
    }
}