<script>
	import { superForm } from 'sveltekit-superforms';

    let { data } = $props();
    const { form, errors, enhance, message } = superForm(data.form);
</script>

{#if $message}
    <small>{$message}</small>
{/if}
<section class="flex justify-center items-center h-screen">
    <form action="" method="POST" use:enhance>
        <div class="flex flex-col gap-2">
            <input type="text" bind:value={$form.username} name="username" placeholder="Username">
            {#if $errors.username}
                <small class="text-red-600">{$errors.username}</small>
            {/if}
        </div>
        <div class="flex flex-col gap-2">
            <input type="email" bind:value={$form.email} name="email" placeholder="email">
            {#if $errors.email}
                <small class="text-red-600">{$errors.email}</small>
            {/if}
        </div>
        <div class="flex flex-col gap-2">
            <input type="password" bind:value={$form.password} name="password" placeholder="password">
            {#if $errors.password}
                <small class="text-red-600">{$errors.password}</small>
            {/if}
        </div>
        <button type="submit" class="cursor-pointer">Register</button>
    </form>
</section>