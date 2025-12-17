import { LoadBalancer } from "@/lib/loadBalancer";
import { generateRandomIP } from "@/lib/utils";

export async function GET() {
  const loadBalancer = new LoadBalancer([
    { node: "Node-A", weight: 2 },
    { node: "Node-B", weight: 1 },
    { node: "Node-C", weight: 1 },
  ]);

  const results = {
    deterministicTest: [],
    randomTraffic: [],
    rateLimitTest: [],
    metricsAfterTraffic: {},
  };

  // 1️⃣ Deterministic test
  const fixedIP = "192.168.0.42";
  for (let i = 0; i < 3; i++) {
    results.deterministicTest.push(loadBalancer.routeRequest(fixedIP));
  }

  // 2️⃣ Random traffic simulation
  for (let i = 0; i < 10; i++) {
    const ip = generateRandomIP();
    results.randomTraffic.push({
      ip,
      node: loadBalancer.routeRequest(ip),
    });
  }

  // 3️⃣ Rate limit test
  const spamIP = "10.0.0.99";
  for (let i = 0; i < 5; i++) {
    results.rateLimitTest.push(loadBalancer.routeRequest(spamIP));
  }

  // 4️⃣ Metrics snapshot
  results.metricsAfterTraffic = loadBalancer.getMetrics();

  return Response.json(results);
}
