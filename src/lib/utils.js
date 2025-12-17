// Generates a random IP address
export function generateRandomIP() {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 256)).join(
    "."
  );
}

// Identifies the node handling the request
export function identifyNode(node) {
  return `Request handled by ${node}`;
}
