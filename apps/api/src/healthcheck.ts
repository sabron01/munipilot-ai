const port = process.env.API_PORT ?? "3001";
fetch(`http://127.0.0.1:${port}/api/v1/health`)
  .then((response) => {
    if (!response.ok) process.exitCode = 1;
  })
  .catch(() => {
    process.exitCode = 1;
  });
