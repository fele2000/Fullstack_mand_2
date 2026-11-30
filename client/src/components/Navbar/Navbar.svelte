<script>
  import { Link, navigate } from "svelte-routing";
  import { user } from "../../stores/userStore.js";
  import { fetchPost } from "../../util/api.js";
  import { toast } from "svelte-sonner";

  async function logout() {
    await fetchPost("/api/auth/logout");
    user.set(null);
    toast.success("Logged out");
    navigate("/");
  }
</script>

<nav>
  <Link to="/">Home</Link>
  <Link to="/cards">Top Cards</Link>
  <Link to="/commanders">Top Commanders</Link>
  <Link to="/commander-of-the-day">Commander of the Day</Link>

  {#if $user}
    <Link to="/favorites">Favorites</Link>
    <span>{$user.email}</span>
    <button onclick={logout}>Log out</button>
  {:else}
    <Link to="/login">Login</Link>
  {/if}
</nav>
