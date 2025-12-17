import { identifyNode } from "./utils";

export class LoadBalancer {
  constructor(nodesWithWeights) {
    this.HASH_SPACE = 1000;

    // ---- Weighted nodes ----
    this.nodes = [];
    this.nodeHealth = {};
    this.metrics = {}; // 👈 NEW

    nodesWithWeights.forEach(({ node, weight }) => {
      for (let i = 0; i < weight; i++) {
        this.nodes.push(node);
      }
      this.nodeHealth[node] = true;
      this.metrics[node] = 0; // 👈 INIT
    });

    this.nodeRanges = this.createNodeRanges(this.nodes);

    // ---- Rate limiting ----
    this.rateLimitMap = {};
    this.MAX_REQUESTS = 3;
    this.WINDOW_MS = 60 * 1000;
  }

  hashIP(ip) {
    let hash = 0;
    for (let i = 0; i < ip.length; i++) {
      hash += ip.charCodeAt(i);
    }
    return hash % this.HASH_SPACE;
  }

  createNodeRanges(nodes) {
    const rangeSize = Math.floor(this.HASH_SPACE / nodes.length);
    const ranges = [];

    let start = 0;
    for (let i = 0; i < nodes.length; i++) {
      const end =
        i === nodes.length - 1 ? this.HASH_SPACE - 1 : start + rangeSize - 1;

      ranges.push({ node: nodes[i], start, end });
      start = end + 1;
    }

    return ranges;
  }

  checkRateLimit(ip) {
    const now = Date.now();

    if (!this.rateLimitMap[ip]) {
      this.rateLimitMap[ip] = { count: 1, windowStart: now };
      return true;
    }

    const record = this.rateLimitMap[ip];

    if (now - record.windowStart > this.WINDOW_MS) {
      record.count = 1;
      record.windowStart = now;
      return true;
    }

    if (record.count >= this.MAX_REQUESTS) {
      return false;
    }

    record.count++;
    return true;
  }

  routeRequest(ip) {
    if (!this.checkRateLimit(ip)) {
      console.log(`[RATE LIMIT] IP blocked: ${ip}`);
      return "RATE_LIMITED";
    }

    const hash = this.hashIP(ip);
    let rangeIndex = this.nodeRanges.findIndex(
      (r) => hash >= r.start && hash <= r.end
    );

    for (let i = 0; i < this.nodeRanges.length; i++) {
      const index = (rangeIndex + i) % this.nodeRanges.length;
      const candidateNode = this.nodeRanges[index].node;

      if (this.nodeHealth[candidateNode]) {
        this.metrics[candidateNode]++; // 👈 TRACK METRIC

        const timestamp = new Date().toISOString();
        console.log(
          `[${timestamp}] IP: ${ip} -> ${identifyNode(candidateNode)}`
        );
        return candidateNode;
      }
    }

    throw new Error("No healthy nodes available");
  }

  // 👇 Expose metrics
  getMetrics() {
    return this.metrics;
  }
}
