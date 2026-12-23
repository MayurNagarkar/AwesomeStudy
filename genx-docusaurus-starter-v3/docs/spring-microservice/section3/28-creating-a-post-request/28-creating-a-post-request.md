---
id: 28-creating-a-post-request
title: "Creating a POST request"
sidebar_label: "Creating a POST request"
sidebar_position: 8
slug: /spring-microservice/section3/28-creating-a-post-request
description: "Spring Boot 101: Building Our First REST API"
last_update:
  date: 2026-12-22
---

## Creating a POST request

```java title="HelloController.java"
// src/main/java/com/embarkx/FirstSpring/HelloController.java

package com.embarkx.FirstSpring;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for handling basic greeting requests.
 * @RestController combines @Controller and @ResponseBody, meaning return
 * values are written directly to the HTTP response body as plain text/JSON.
 */
@RestController
public class HelloController {

    /**
     * Handles HTTP GET requests to "/hello".
     * Can be tested directly in a web browser.
     */
    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }

    /**
     * Handles HTTP POST requests to "/hello".
     * Expects the raw request body to contain the `name`.
     * Note: POST requests cannot be tested via a normal browser address bar;
     * use an HTML <form>, curl, or an API client like Postman.
     */
    @PostMapping("/hello")
    public String helloPost(@RequestBody String name) {
        return "Hello" + name + "!";
    }
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Creating a POST request](/img/spring-microservice/section3/28-creating-a-post-request/28-creating-a-post-request.jpg)

</details>
