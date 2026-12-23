---
id: 24-designing-our-first-hello-world-api
title: "Designing our First Hello World API"
sidebar_label: "Designing our First Hello World API"
sidebar_position: 4
slug: /spring-microservice/section3/24-designing-our-first-hello-world-api
description: "Spring Boot 101: Building Our First REST API"
last_update:
  date: 2026-12-22
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Designing our First Hello World API

<Tabs>
  <TabItem value="hellocontroller-java" label="HelloController.java" default>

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

  </TabItem>
  <TabItem value="firstspringapplication-java" label="FirstSpringApplication.java">

```java title="FirstSpringApplication.java"
package com.embarkx.FirstSpring;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FirstSpringApplication {

    public static void main(String[] args) {
       SpringApplication.run(FirstSpringApplication.class, args);
    }

}
```

  </TabItem>
</Tabs>

![Designing our First Hello World API — image 1](/img/spring-microservice/section3/24-designing-our-first-hello-world-api/24-designing-our-first-hello-world-api-img-01.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![Designing our First Hello World API](/img/spring-microservice/section3/24-designing-our-first-hello-world-api/24-designing-our-first-hello-world-api.jpg)

</details>
