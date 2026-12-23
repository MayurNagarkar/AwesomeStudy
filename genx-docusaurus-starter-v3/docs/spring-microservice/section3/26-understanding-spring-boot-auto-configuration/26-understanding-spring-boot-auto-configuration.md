---
id: 26-understanding-spring-boot-auto-configuration
title: "Understanding Spring Boot Auto-Configuration"
sidebar_label: "Understanding Spring Boot Auto-Configuration"
sidebar_position: 6
slug: /spring-microservice/section3/26-understanding-spring-boot-auto-configuration
description: "Spring Boot 101: Building Our First REST API"
last_update:
  date: 2026-12-22
---

## Understanding Spring Boot Auto-Configuration

1. When you run a Spring Boot application,
2. Auto-configuration sets up
  - **Embedded Tomcat startup:**
    - An embedded Apache Tomcat server is auto-configured and started to listen for incoming HTTP requests.
    - dispatcherServlet heart of any Spring MVC routes incoming request to appropriate Controller methods

  - **DispatcherServlet registration:**
    - Spring Boot auto-configures and registers the `DispatcherServlet`  'dispatcherServlet ' bean
  - **Request routing:**
    - Acting as the front controller at the heart of Spring MVC, `DispatcherServlet` intercepts incoming requests and dispatches them to matching controller handler methods.

<hr/>

**`@RestController`:**<br/>
A stereotype annotation combining `@Controller` and `@ResponseBody`.<br/>
 It marks the class as a web request handler, registers it as a Spring bean in the `ApplicationContext`, <br/>
and writes return values directly to the HTTP response body (rather than resolving a view template).<br/>.<br/>
**`@GetMapping("/hello")`:**<br/>
A composed shortcut for `@RequestMapping(method = RequestMethod.GET, path = "/hello")`<br/>
that maps HTTP `GET /hello` requests to `hello() method`.

```java title="HelloController.java"
// src/main/java/com/embarkx/FirstSpring/HelloController.java
package com.embarkx.FirstSpring;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {
    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Understanding Spring Boot Auto-Configuration](/img/spring-microservice/section3/26-understanding-spring-boot-auto-configuration/26-understanding-spring-boot-auto-configuration.jpg)

</details>
