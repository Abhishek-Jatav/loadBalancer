# 🚦 Load Balancer Redesign (Backend Assignment)

This project is a **backend-only load balancer redesign**, implemented **strictly as per the provided PDF constraints**.

It demonstrates **deterministic request routing**, **node stability**, and **basic traffic management**, all using **in-memory logic** and **no external systems**.

---

## 📌 Problem Summary

The goal of this assignment is to redesign an existing random-based load balancer into a **deterministic and predictable system** that:

* Routes the **same IP to the same backend node**
* Minimizes disruption when nodes are added or removed
* Works entirely **in-memory**
* Is **simple, readable, and beginner-friendly**

---

## 🛠 Tech Stack

* **Next.js (App Router)** – used only for backend API routes
* **JavaScript** – no TypeScript for simplicity
* **Node.js runtime**

❌ No database
❌ No Redis / queues
❌ No concurrency handling
❌ No external services

---

## 📂 Project Structure

```
src/
├── app/
│   └── api/
│       ├── simulate/
│       │   └── route.js     # Traffic simulation & validation
│       └── metrics/
│           └── route.js     # Metrics endpoint
│
├── lib/
│   ├── loadBalancer.js     # Core load balancer logic
│   └── utils.js            # Provided utility functions
```

---

## ⚙️ Core Features Implemented

### 1️⃣ Deterministic Routing (IP-based Hashing)

* Incoming IPs are hashed using a simple string hash
* Hash maps IPs to a fixed hash space
* Same IP always resolves to the same node

---

### 2️⃣ Node Stability (Consistent Behavior)

* Hash space is divided into ranges
* Each node owns a range
* When nodes change, **only affected IPs are reassigned**

---

### 3️⃣ Health Checks (In-Memory)

* Each node has a health status (`healthy / unhealthy`)
* Unhealthy nodes are skipped during routing
* Requests fall back to the next healthy node

---

### 4️⃣ Weighted Routing

* Nodes can have different weights
* Higher-weight nodes receive more traffic
* Implemented using a weighted node list

---

### 5️⃣ Rate Limiting (Per-IP)

* Simple in-memory rate limiting
* Configurable request limit per time window
* Excess requests are blocked

---

### 6️⃣ Logging

Every request logs:

* Timestamp
* Incoming IP
* Selected node

Example:

```
[2025-12-17T18:42:11.120Z] IP: 192.168.1.10 -> Node-A
```

---

### 7️⃣ Metrics Endpoint

* Tracks number of requests handled per node
* Exposed via `/api/metrics`
* Returns JSON only (no frontend)

---

## ▶️ How to Run the Project

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Development Server

```bash
npm run dev
```

Server runs at:

```
http://localhost:3000
```

---

## 🧪 Testing & Simulation

### 🔹 Simulate Traffic

```
GET /api/simulate
```

This endpoint:

* Tests deterministic routing
* Simulates random traffic
* Triggers rate limiting
* Returns metrics snapshot

---

### 🔹 View Metrics

```
GET /api/metrics
```

Example response:

```json
{
  "Node-A": 8,
  "Node-B": 4,
  "Node-C": 2
}
```

---

## ✅ Constraints Checklist (PDF Compliance)

* ✅ In-memory only
* ✅ Deterministic routing
* ✅ Beginner-friendly logic
* ✅ No concurrency handling
* ✅ No external tools or databases
* ✅ Provided utility functions retained

---

## 📈 What This Project Demonstrates

* Understanding of **load balancing fundamentals**
* Ability to design **predictable backend systems**
* Clean, readable backend logic
* Step-by-step incremental development

---

## 🧠 How to Explain This in an Interview

> "I built a deterministic load balancer using IP-based hashing. The system routes the same IP to the same backend node, supports weighted routing, health checks, rate limiting, and metrics — all using in-memory logic without external dependencies."

---

## 🏁 Final Notes

This project focuses on **clarity and correctness over complexity**, matching real-world backend interview expectations.

---

✅ **Assignment Complete**
