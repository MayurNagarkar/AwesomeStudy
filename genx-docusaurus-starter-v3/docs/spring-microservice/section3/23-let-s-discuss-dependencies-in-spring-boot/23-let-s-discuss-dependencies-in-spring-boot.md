---
id: 23-let-s-discuss-dependencies-in-spring-boot
title: "Let’s discuss Dependencies in Spring Boot"
sidebar_label: "Let’s discuss Dependencies in Spring Boot"
sidebar_position: 3
slug: /spring-microservice/section3/23-let-s-discuss-dependencies-in-spring-boot
description: "Spring Boot 101: Building Our First REST API"
last_update:
  date: 2026-12-22
---

## Let’s discuss Dependencies in Spring Boot

→ Dependency refer to external library or modules that application need to function properly.<br/>
→ Spring use Maven or Gradle Build system to manage dependencies.<br/>
→ pom.xml manages all dependencies that are needed by our project<br/>
→ Spring boot provides a wide range of starter dependencies which are curated collection of commonly used and commonly needed by developers for a specific purposes and by including this, you can<br/>
reduce a lot of boilerplate code and you don't have to manage these individual dependencies manually.

```java title="pom.xml"
  <dependencies>
	<!-- Everything needed to build web application include in it -->
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc</artifactId>
	</dependency>

	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc-test</artifactId>
		<scope>test</scope>
	</dependency>
  </dependencies>
```

:::note
Use for other dependencies

https://mvnrepository.com/ <br/>
https://start.spring.io/
:::

---

<details className="accr">
<summary>Source Image</summary>

![Let’s discuss Dependencies in Spring Boot](/img/spring-microservice/section3/23-let-s-discuss-dependencies-in-spring-boot/23-let-s-discuss-dependencies-in-spring-boot.jpg)

</details>
