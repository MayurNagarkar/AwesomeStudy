---
id: 37-setting-up-user-service
title: "Setting up User Service"
sidebar_label: "Setting up User Service"
sidebar_position: 7
slug: /spring-microservice/section4/37-setting-up-user-service
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-23
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Setting up User Service

→ You don't need `@Autowired` on `UserController`'s constructor because<br/>
**Spring automatically uses constructor injection when a bean has a single constructor**.

→ Since Spring 4.3, if a class annotated with a stereotype like `@RestController` (or `@Component`, `@Service`, etc.) declares only one constructor, Spring treats constructor as implicit injection point without requiring an explicit `@Autowired`.

### Why It Works Here

- `UserController` has only one constructor: `public UserController(UserService userService)`.
- `UserService` is registered as a Spring bean via `@Service`.
- When Spring instantiates `UserController`, it resolves the `UserService` bean and passes it into that constructor.
- Making `userService` `final` also enforces immutability and guarantees it's initialized before the controller is used.

<hr/>

<Tabs>
  <TabItem value="userservice-java" label="UserService.java" default>

```java title="UserService.java"
package com.app.ecom;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {
    private List<User> userList = new ArrayList<>();

    public List<User> fetchAllUsers() {
        return userList;
    }

    public List<User> addUser(@RequestBody User user) {
        userList.add(user);
        return userList;
    }
}
```

  </TabItem>
  <TabItem value="usercontroller-java" label="UserController.java">

```java title="UserController.java"
package com.app.ecom;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/api/users")
    public List<User> getAllUsers() {
        return userService.fetchAllUsers();
    }

    @PostMapping("/api/users")
    public String createUser(@RequestBody User user) {
        userService.addUser(user);
        return "User Added successfully";
    }
}
```

  </TabItem>
</Tabs>

![Setting up User Service — image 1](/img/spring-microservice/section4/37-setting-up-user-service/37-setting-up-user-service-img-01.jpg)
