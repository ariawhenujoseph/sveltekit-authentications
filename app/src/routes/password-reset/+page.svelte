<script>
	import { superForm } from 'sveltekit-superforms';

    let { data } = $props();

    const { form, errors, enhance, message } = superForm(data.form);
</script>

{#if $message}
    <small>{$message}</small>
{/if}

<section>
    <form action="" method="POST" use:enhance>
        <div>
            <input type="email" name="email" bind:value={$form.email} placeholder="Enter your email">
            {#if $errors.email}
                {$errors.email}
            {/if}
        </div>
        <button type="submit" class="cursor-pointer">Send</button>
    </form>
</section>