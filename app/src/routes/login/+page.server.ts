import { message, superValidate } from "sveltekit-superforms";
import type { PageServerLoad } from "./$types";
import { zod4 } from "sveltekit-superforms/adapters";
import { loginSchema } from "$lib/schemas/authentication";
import { fail, redirect, type Actions } from "@sveltejs/kit";


export const load: PageServerLoad = async () => {
    const form = await superValidate(zod4(loginSchema));
    return { form };
}

export const actions: Actions = {
    default: async ({ request, locals: { supabase } }) => {
        const form = await superValidate(request, zod4(loginSchema));

        if (!form.valid) return fail(400, { form });

        const { email, password } = form.data;

        const { error: supabaseError } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (supabaseError) return message(form, supabaseError.message);

        return redirect(303, "/home")
    }
}