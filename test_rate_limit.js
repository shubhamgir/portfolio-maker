fetch("https://api.github.com/users/octocat/repos")
  .then(r => {
    console.log("Status:", r.status);
    console.log("Headers:", r.headers.get("x-ratelimit-remaining"));
  })
  .catch(console.error);
