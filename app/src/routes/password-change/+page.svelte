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
            <input type="password" name="password" bind:value={$form.password} placeholder="Enter your password">
            {#if $errors.password}
                {$errors.password}
            {/if}
        </div>
        <button type="submit" class="cursor-pointer">Send</button>
    </form>
</section>