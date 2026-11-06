<script>
  import { Link } from "svelte-routing";
</script>

<nav>
  <h2>Navbar</h2>
  <Link to="/">Home</Link>
  <Link to="/login">Login</Link>
  <Link to="/favorites">Favorites</Link>
  <Link to="/cards">Top Cards</Link>
  <Link to="/commanders">Top Commanders</Link>
  <Link to="/commander-of-the-day">Commander of the Day</Link>
</nav>
