---
id: 31-download-and-setup-postman-collection-for-this-course
title: "Understanding the Project we are going to build"
sidebar_label: "Understanding the Project we are going to build"
sidebar_position: 1
slug: /spring-microservice/section4/31-download-and-setup-postman-collection-for-this-course
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-22
---

## Understanding the Project we are going to build

1. **Client (Browser/Postman):** Sends an HTTP request (`GET`, `POST`, `PUT`, `DELETE`) to the embedded Tomcat **Server**.
2. **Controller (`@RestController`):** Catches the incoming request URL, reads the JSON/data, and passes it to the matching Service (`User`, `Product`, `Cart`, or `Order`).
3. **Service (`@Service`):** Runs the core business logic, rules, and validations, then calls the Repository.
4. **Repository (JPA):** Handles all database queries (CRUD) to save or fetch data from the **Database** (e.g., H2 / PostgreSQL).
5. **Response Back:** The result travels back up to the Controller and returns to the client as **JSON + an HTTP status code** (`200`, `201`, `404`, etc.).

![Understanding the Project we are going to build — image 1](/img/spring-microservice/section4/31-download-and-setup-postman-collection-for-this-course/31-download-and-setup-postman-collection-for-this-course-img-01.jpg)
