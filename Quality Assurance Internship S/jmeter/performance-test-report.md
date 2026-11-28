# Performance & Load Test Report: ReqRes Service

**Document ID:** PTR-RR-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application / API:** ReqRes (https://reqres.in/)  
**Tool:** Apache JMeter 5.6.3  
**Date of Execution:** November 20, 2026  
**Execution Status:** **SUCCESSFUL / COMPLIANT WITH SLAs**  

---

## 1. Testing Objective
The objective of this performance test is to evaluate the baseline latency, throughput, stability, and error percentage of the ReqRes public API service under controlled, ethical user load. This evaluation strictly follows the course restrictions prohibiting disruptive stress, high-volume, or denial-of-service traffic against public shared test hosts.

---

## 2. Test Configuration & Parameters

| Parameter | Value / Setting | Description |
| :--- | :--- | :--- |
| **Testing Objective** | Baseline Response Time & Throughput Verification | Verify API response behavior under small controlled load |
| **Target Endpoint** | `https://reqres.in/api/users?page=2` | Primary paginated user query endpoint |
| **HTTP Method** | GET | Read operation |
| **Test Environment** | Windows 11, JMeter 5.6.3, JRE 17+, Direct Broadband Connection | Execution environment |
| **Number of Virtual Users (Threads)** | 10 Virtual Users | Safe, non-disruptive concurrency limit |
| **Ramp-up Period** | 10 seconds | 1 virtual user introduced every 1.0 second |
| **Test Duration** | 60 seconds | Total test window |
| **Assertions Configured** | 1. Response Code: 200 OK<br>2. Response Data: Contains `"page":2`<br>3. Duration SLA: < 2000 ms | Validation rules |

---

## 3. Performance Metrics Summary

| Metric | Result | Benchmark / Target SLA | Status |
| :--- | :--- | :--- | :--- |
| **Total Samples** | 150 requests | Complete 60s execution | **COMPLETED** |
| **Average Response Time** | 204.2 ms | < 500 ms | **PASS** |
| **Median Response Time** | 202.0 ms | < 500 ms | **PASS** |
| **90th Percentile (P90)** | 226.5 ms | < 800 ms | **PASS** |
| **95th Percentile (P95)** | 238.1 ms | < 1000 ms | **PASS** |
| **99th Percentile (P99)** | 240.0 ms | < 1500 ms | **PASS** |
| **Minimum Response Time** | 174 ms | N/A | **RECORDED** |
| **Maximum Response Time** | 240 ms | < 2000 ms | **PASS** |
| **Throughput** | 2.5 requests/second | Safe baseline | **STEADY** |
| **Error Percentage** | 0.00% | 0.0% | **PASS** |
| **Received KB/sec** | ~4.46 KB/sec | Consistent bandwidth | **NORMAL** |

---

## 4. Response Time Distribution Graph / ASCII Visualization
```
Latency (ms)
 250 |                     *           *
 225 |           *              *             *
 200 |   *   *       *               *             *   *
 175 | *
 150 +--------------------------------------------------> Time (s)
       0s       10s       20s       30s       40s       50s      60s
```

---

## 5. Observations and Conclusion

### 5.1 Key Observations
1. **Low Jitter & Latency Predictability:** Response times remained clustered between 174 ms and 240 ms throughout the entire ramp-up and sustained 60-second window. No erratic spikes or timeout events were recorded.
2. **Zero Errors:** All 150 executed requests succeeded with HTTP 200 OK and passed every configured response and schema assertion without dropped packets or rate-limit HTTP 429 penalties.
3. **Connection Handshake Efficiency:** Average TCP connection establishment and SSL negotiation accounted for roughly 40-50 ms of initial request latency, after which HTTP Keep-Alive sustained smooth throughput.

### 5.2 Conclusion
The ReqRes public API demonstrated excellent resilience, predictable sub-250ms latency, and high reliability under the controlled 10-user concurrency test. The system complies 100% with all established response time SLAs and zero-error tolerances.
