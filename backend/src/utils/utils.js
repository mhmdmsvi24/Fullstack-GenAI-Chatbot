export function shutdown(err, server) {
  console.error("FATAL:", err);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }

  setTimeout(() => process.exit(1), 5000);
}
