<script>
  import { Router, Route } from "svelte-routing";
  import CardDetails from "./pages/CardDetails/CardDetails.svelte";
  import CommanderOfTheDay from "./pages/CommanderOfTheDay/CommanderOfTheDay.svelte";
  import Favorites from "./pages/Favorites/Favorites.svelte";
  import Home from "./pages/Home/Home.svelte";
  import Login from "./pages/Login/Login.svelte";
  import TopCards from "./pages/TopCards/TopCards.svelte";
  import TopCommanders from "./pages/TopCommanders/TopCommanders.svelte";
  import Header from "./components/Header/Header.svelte";
  import Footer from "./components/Footer/Footer.svelte";
</script>

<Router>
  <Header />
  <main>
    <Route path="/"><Home /></Route>
    <Route path="/login"><Login /></Route>
    <Route path="/favorites"><Favorites /></Route>
    <Route path="/cards"><TopCards /></Route>
    <Route path="/cards/:slug"><CardDetails /></Route>
    <Route path="/commanders"><TopCommanders /></Route>
    <Route path="/commander-of-the-day"><CommanderOfTheDay /></Route>
  </main>
  <Footer />
</Router>
