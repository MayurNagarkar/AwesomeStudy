---
id: 05-inversion-of-control-i
title: "Inversion of control I"
sidebar_label: "Inversion of control I"
sidebar_position: 6
slug: /spring-codingninja/section1/05-inversion-of-control-i
description: "Inversion of control I"
last_update:
  date: 2026-12-23
---

## Inversion of control I

```java title="FirstSpringApplication.java"
package com.embarkx.FirstSpring;

// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.Scanner;

//@SpringBootApplication
public class FirstSpringApplication {

    public static void main(String[] args) {
       // SpringApplication.run(TestingSpringDemoApplication.class, args);

       System.out.println("Welcome ! please use a size of table");
       Scanner scanner = new Scanner(System.in);
       String size = scanner.nextLine();
       if (size.equals("long")) {
          System.out.println("long table");
       } else {
          System.out.println("short table");
       }
    }
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Inversion of control I](/img/spring-codingninja/section1/05-inversion-of-control-i/05-inversion-of-control-i.jpg)

</details>
