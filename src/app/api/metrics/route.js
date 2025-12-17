import { LoadBalancer } from "@/lib/loadBalancer";

// NOTE: In real systems this would be a singleton.
// For assignment simplicity, we simulate usage.
const loadBalancer = new LoadBalancer([
  { node: "Node-A", weight: 2 },
  { node: "Node-B", weight: 1 },
]);

export async function GET() {
  return Response.json({
    message: "Load balancer metrics",
    metrics: loadBalancer.getMetrics(),
  });
}
