---
id: 39-getting-single-user
title: "Getting Single User"
sidebar_label: "Getting Single User"
sidebar_position: 9
slug: /spring-microservice/section4/39-getting-single-user
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-23
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Getting Single User

**→  Path Variable**<br/>
http://localhost:8080/api/users/{id}<br/>
Eg: https://www.amazon.com/dp/B092XZBXTF

**→** To generate a method in IntelliJ IDEA directly from where you are calling it in your file, Place your text cursor directly on the red method name and press **`Alt + Enter`** (Windows/Linux) or **`Option + Return`** (macOS).

<Tabs>
  <TabItem value="usercontroller-java" label="UserController.java" default>

```java title="UserController.java"
package com.app.ecom;

import org.springframework.web.bind.annotation.*;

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

    @GetMapping("/api/users/{id}")
    public User getAllUsers(@PathVariable Long id) {
        return userService.fetchUser(id);
    }

    @PostMapping("/api/users")
    public String createUser(@RequestBody User user) {
        userService.addUser(user);
        return "User Added successfully";
    }
}
```

  </TabItem>
  <TabItem value="userservice-java" label="UserService.java">

```java title="UserService.java"
package com.app.ecom;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {
    private List<User> userList = new ArrayList<>();
    private Long nextId = 1L;

    public List<User> fetchAllUsers() {
        return userList;
    }

    public List<User> addUser(@RequestBody User user) {
        user.setId(nextId++);
        userList.add(user);
        return userList;
    }

    public User fetchUser(Long id) {
        for (User user : userList) {
            if(user.getId().equals(id)) {
                return user;
            }
        }
        return null;
    }
}
```

  </TabItem>
</Tabs>

![Getting Single User — image 1](/img/spring-microservice/section4/39-getting-single-user/39-getting-single-user-img-01.jpg)![Getting Single User — image 2](/img/spring-microservice/section4/39-getting-single-user/39-getting-single-user-img-02.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![Getting Single User](/img/spring-microservice/section4/39-getting-single-user/39-getting-single-user.jpg)

</details>
