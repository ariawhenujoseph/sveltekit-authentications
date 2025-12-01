import { superValidate, message } from "sveltekit-superforms";
import type { PageServerLoad } from "./$types";
import { zod4 } from "sveltekit-superforms/adapters";
import { passwordResetSchema } from "$lib/schemas/authentication";
import { fail, redirect, type Actions } from "@sveltejs/kit";

export const load: PageServerLoad = async () => {
    const form = await superValidate(zod4(passwordResetSchema));
    return { form };
}

export const actions: Actions = {
    default: async ({ request, locals: { supabase } }) => {
        const form = await superValidate(request, zod4(passwordResetSchema));
        if (!form.valid) return fail(400, { form });

        const { email } = form.data;

        const { error: supabaseError } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: "http://localhost:5173/passage-change"
        });

        if (supabaseError) return message(form, supabaseError.message);

        return redirect(303, "/password-change");
    }
}