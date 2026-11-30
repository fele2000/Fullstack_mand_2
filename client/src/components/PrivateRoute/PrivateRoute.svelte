<script>
  import { navigate } from "svelte-routing";
  import { user } from "../../stores/userStore.js";

  let { children } = $props();

  $effect(() => {
    if ($user === null) {
      navigate("/login", { replace: true });
    }
  });
</script>

{#if $user}
  {@render children()}
{:else if $user === undefined}
  <p>Loading...</p>
{/if}
