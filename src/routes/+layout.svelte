<script lang="ts">
    import { dev } from '$app/env';
    import { inject } from '@vercel/analytics';
    import "../app.css";

    let { children } = $props();

    // The SvelteKit version of this package doesn't support SvelteKit 3 yet
    inject({ mode: dev ? 'development' : 'production' });
</script>
  {@render children()}