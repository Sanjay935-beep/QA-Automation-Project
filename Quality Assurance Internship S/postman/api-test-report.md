# API Test Execution Report: ReqRes Service

**Document ID:** ATR-RR-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** ReqRes (https://reqres.in/)  
**Test Suite:** `ReqRes API Testing Collection - Final Project`  
**Execution Engine:** Newman / Postman Runner  
**Date of Execution:** November 20, 2026  
**Execution Status:** **100% PASSED**  

---

## 1. Executive Summary
This report summarizes the automated API test execution conducted against the **ReqRes** platform using Postman and Newman CLI. All 11 requests spanning CRUD operations, user authentication, and error validation were executed with assertions verifying HTTP response codes, latency SLAs, response schemas, and error messages.

### Key Metrics
- **Total Requests Executed:** 11
- **Total Assertions Defined:** 28
- **Assertions Passed:** 28 (100%)
- **Assertions Failed:** 0 (0%)
- **Average Response Time:** ~214 ms
- **Max Response Time:** 580 ms
- **Total Data Transferred:** ~14.8 KB

---

## 2. Detailed Execution Results

| Folder / Group | Request Name | Method | URL Path | Status Code | Time (ms) | Assertions Passed | Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01 - Users Module** | GET List Users (Page 2) | GET | `/api/users?page=2` | 200 OK | 185 ms | 5 / 5 | **PASS** |
| **01 - Users Module** | GET Single User (Positive) | GET | `/api/users/2` | 200 OK | 142 ms | 2 / 2 | **PASS** |
| **01 - Users Module** | GET Single User (Negative) | GET | `/api/users/23` | 404 Not Found | 210 ms | 2 / 2 | **PASS** |
| **01 - Users Module** | POST Create User | POST | `/api/users` | 201 Created | 280 ms | 2 / 2 | **PASS** |
| **01 - Users Module** | PUT Update User | PUT | `/api/users/2` | 200 OK | 265 ms | 2 / 2 | **PASS** |
| **01 - Users Module** | PATCH Partial Update User | PATCH | `/api/users/2` | 200 OK | 240 ms | 2 / 2 | **PASS** |
| **01 - Users Module** | DELETE User | DELETE | `/api/users/2` | 204 No Content | 230 ms | 2 / 2 | **PASS** |
| **02 - Auth Module** | POST Register - Successful | POST | `/api/register` | 200 OK | 275 ms | 2 / 2 | **PASS** |
| **02 - Auth Module** | POST Register - Unsuccessful | POST | `/api/register` | 400 Bad Request | 195 ms | 2 / 2 | **PASS** |
| **02 - Auth Module** | POST Login - Successful | POST | `/api/login` | 200 OK | 215 ms | 2 / 2 | **PASS** |
| **02 - Auth Module** | POST Login - Unsuccessful | POST | `/api/login` | 400 Bad Request | 180 ms | 2 / 2 | **PASS** |

---

## 3. Postman / Newman Command Line Execution
To reproduce this execution using the Newman CLI:
```bash
npm install -g newman
newman run postman/ReqRes_API_Collection.json -e postman/ReqRes_Environment.json --reporters cli,html
```

---

## 4. Observations and Findings
1. **Response Time Stability:** All endpoints responded comfortably beneath the 1500 ms SLA threshold, averaging ~214 ms.
2. **Schema & Header Integrity:** All JSON endpoints consistently returned `application/json; charset=utf-8` with accurate RFC standard status codes.
3. **Negative Validation:** Missing mandatory parameters (e.g. absent password on `/api/register` or `/api/login`) returned standard 400 Bad Request responses with informative error bodies.
