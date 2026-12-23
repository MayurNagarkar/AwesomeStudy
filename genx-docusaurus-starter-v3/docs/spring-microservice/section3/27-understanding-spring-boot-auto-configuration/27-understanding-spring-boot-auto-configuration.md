---
id: 27-understanding-spring-boot-auto-configuration
title: "Introduction to application.properties"
sidebar_label: "Introduction to application.properties"
sidebar_position: 7
slug: /spring-microservice/section3/27-understanding-spring-boot-auto-configuration
description: "Spring Boot 101: Building Our First REST API"
last_update:
  date: 2026-12-22
---

## Introduction to application.properties

→  **src/main/resources/application.properties (or application.yaml)** file used to do configuration in Spring.

```sql title="application.properties"
spring.application.name=FirstSpring
server.port=9090

spring.datasource.url=jdbc:mysql://localhost/test
spring.datasource.username=root
spring.datasource.password=secret
spring.jpa.hibernate.ddl-auto=update
```

https://docs.spring.io/spring-boot/appendix/application-properties/

---

<details className="accr">
<summary>Source Image</summary>

![Introduction to application.properties](/img/spring-microservice/section3/27-understanding-spring-boot-auto-configuration/27-understanding-spring-boot-auto-configuration.jpg)

</details>
