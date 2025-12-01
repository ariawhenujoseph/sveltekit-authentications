import { superValidate, message } from "sveltekit-superforms";
import type { PageServerLoad } from "./$types";
import { zod4 } from "sveltekit-superforms/adapters";
import { fail, type Actions } from "@sveltejs/kit";
import { passwordUpdateSchema } from "$lib/schemas/authentication";

export const load: PageServerLoad = async () => {
    const form = await superValidate(zod4(passwordUpdateSchema));
    return { form };
}


export const actions: Actions = {
    default: async ({ request, locals: { supabase } }) => {
        const form = await superValidate(request, zod4(passwordUpdateSchema));
        if (!form.valid) return fail(400, { form });

        const { password } = form.data;

        const { error: supabaseError } = await supabase.auth.updateUser({
            password
        });

        if (supabaseError) return message(form, supabaseError.message);

        return message(form, "Password updated successfully!");
    }
}