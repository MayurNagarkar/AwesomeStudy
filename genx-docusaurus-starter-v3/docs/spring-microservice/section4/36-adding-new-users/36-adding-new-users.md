---
id: 36-adding-new-users
title: "Adding New Users"
sidebar_label: "Adding New Users"
sidebar_position: 6
slug: /spring-microservice/section4/36-adding-new-users
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-23
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Adding New Users

<Tabs>
  <TabItem value="user-java" label="User.java" default>

```java title="User.java"
package com.app.ecom;

import lombok.Data;

/**
 * Represents a user model in the e-commerce application.
 * Used as a data transfer object (DTO) for API requests and responses.
 */
// Lombok annotation that automatically generates getters, setters,
// toString(), equals(), hashCode(), and a required-arguments constructor at compile time.
@Data
public class User {
    private Long id;
    private String firstName;
    private String LastName;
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

import java.util.ArrayList;
import java.util.List;

@RestController
public class UserController {
    private List<User> userList = new ArrayList<>();

    @GetMapping("/api/users")
    public List<User> getAllUsers() {
        return userList;
    }

    @PostMapping("/api/users")
    public List<User> createUser(@RequestBody User user) {
        userList.add(user);
        return userList;
    }
}
```

  </TabItem>
</Tabs>

![Adding New Users — image 1](/img/spring-microservice/section4/36-adding-new-users/36-adding-new-users-img-01.jpg)
