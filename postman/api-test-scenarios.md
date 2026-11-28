# Postman API Test Scenarios: ReqRes Platform

**Document ID:** ATS-RR-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target API:** ReqRes (https://reqres.in/)  
**Environment:** Postman v10+ / Newman CLI  
**Author:** QA Engineering Team  

---

## 1. Overview
This document specifies the automated API test scenarios designed for Postman execution against the **ReqRes** RESTful API service. The scenarios encompass full CRUD lifecycle operations, authentication, validation errors, header conformance, and schema verification.

---

## 2. API Test Scenarios Matrix

| Scenario ID | Endpoint | Method | Scenario Title / Objective | Expected Status | Assertions Included |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **API_SCN_01** | `/api/users?page=2` | GET | Retrieve paginated user list and validate data structure. | 200 OK | Status 200, response time < 1500ms, Content-Type is JSON, page equals 2, user array is non-empty, first user object keys validated. |
| **API_SCN_02** | `/api/users/2` | GET | Fetch single existing user by ID (Positive). | 200 OK | Status 200, ID equals 2, email equals `janet.weaver@reqres.in`, name equals `Janet Weaver`. |
| **API_SCN_03** | `/api/users/23` | GET | Query non-existent user ID (Negative). | 404 Not Found | Status 404, response body is an empty JSON object. |
| **API_SCN_04** | `/api/users` | POST | Create a new user with valid name and job payload. | 201 Created | Status 201, returned name/job match request payload, `id` and `createdAt` timestamp generated. |
| **API_SCN_05** | `/api/users/2` | PUT | Completely update existing user information. | 200 OK | Status 200, job updated to `zion resident`, `updatedAt` timestamp present. |
| **API_SCN_06** | `/api/users/2` | PATCH | Partially update an existing user's job attribute. | 200 OK | Status 200, job attribute updated to `senior architect`, `updatedAt` present. |
| **API_SCN_07** | `/api/users/2` | DELETE | Delete an existing user from the service. | 204 No Content | Status 204, response body is completely empty. |
| **API_SCN_08** | `/api/register` | POST | Register new user with valid email and password. | 200 OK | Status 200, returned `id` is present, `token` is non-empty alphanumeric string. |
| **API_SCN_09** | `/api/register` | POST | Register user with missing password (Negative). | 400 Bad Request | Status 400, error message matches `"Missing password"`. |
| **API_SCN_10** | `/api/login` | POST | Authenticate user with valid credentials. | 200 OK | Status 200, valid session `token` returned with length > 10. |
| **API_SCN_11** | `/api/login` | POST | Authenticate user without password field (Negative). | 400 Bad Request | Status 400, error message matches `"Missing password"`. |
