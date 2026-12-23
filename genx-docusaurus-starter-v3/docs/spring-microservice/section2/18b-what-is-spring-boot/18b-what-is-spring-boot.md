---
id: 18b-what-is-spring-boot
title: "What is Spring Boot"
sidebar_label: "What is Spring Boot 2"
sidebar_position: 5
slug: /spring-microservice/section2/18b-what-is-spring-boot
description: "What is Spring Boot"
last_update:
  date: 2026-12-21
---

## What is Spring Boot

### Components of Spring Boot

<hr/>

**Spring Boot Starters** are curated sets of convenient, pre-configured dependencies that act like ready-to-use ingredient kits for your application—saving you from manually adding and matching individual libraries.

- For building a REST API or web application: `spring-boot-starter-web` *(both use the same starter)*
- For a database application (JPA/Hibernate): `spring-boot-starter-data-jpa`

<hr/>

**Auto-Configuration** automatically sets up your Spring Boot application based on the dependencies you add in `pom.xml`, removing the need for manual configuration.

- Example: Adding a database dependency in `pom.xml` automatically creates the necessary database configuration—you only need to provide the basic connection details (like username, password, and host) in your properties file.

<hr/>

**Spring Boot Actuator** provides non-functional (production-ready) features to monitor and manage your application—such as checking if the application is up and running, tracking how many requests are coming in, and tracing HTTP requests.

<hr/>

**Embedded Server** means Spring Boot includes a built-in server (like Apache Tomcat by default) directly inside every application—so you don't need to install, configure, or deploy to an external server separately. You can simply run the app as a standalone Java application.

<hr/>

**Spring Boot DevTools** is a set of developer-friendly tools that speeds up the development process—making coding and testing faster and more convenient.

- Automatic Restart: Automatically restarts the application whenever you save changes to your code, so you don't have to stop and start it manually.
- LiveReload: Automatically refreshes your browser when static resources (like HTML, CSS, or JavaScript) change.
- Sensible Dev Defaults: Automatically disables caching (such as for templates) during development so you always see the latest updates immediately.

---

<details className="accr">
<summary>Source Image</summary>

![What is Spring Boot](/img/spring-microservice/section2/18b-what-is-spring-boot/18b-what-is-spring-boot.jpg)

</details>
