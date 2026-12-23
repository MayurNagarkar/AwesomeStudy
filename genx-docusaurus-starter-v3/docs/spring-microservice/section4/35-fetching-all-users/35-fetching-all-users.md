---
id: 35-fetching-all-users
title: "Fetching All Users"
sidebar_label: "Fetching All Users"
sidebar_position: 5
slug: /spring-microservice/section4/35-fetching-all-users
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-22
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Fetching All Users

<Tabs>
  <TabItem value="user-java" label="User.java" default>

```java title="User.java"
package com.app.ecom;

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
}
```

  </TabItem>
</Tabs>

![Fetching All Users — image 1](/img/spring-microservice/section4/35-fetching-all-users/35-fetching-all-users-img-01.jpg)
