<script>
  console.log("Fetching API health...");
  fetch("/api/health")
    .then((response) => response.json())
    .then((data) => console.log(data));
</script>

<h1>Home</h1>
