---
id: 38-challenge-managing-id-s
title: "Challenge: Managing ID’s"
sidebar_label: "Challenge: Managing ID’s"
sidebar_position: 8
slug: /spring-microservice/section4/38-challenge-managing-id-s
description: "Level up with Spring Boot: Building Our SECOND Project [eCommerce Microservice]"
last_update:
  date: 2026-12-23
---

## Challenge: Managing ID’s

→ So right now we have a problem, if we are creating a user without passing in the ID,<br/>
the user gets created with id as null.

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
}
```

![Challenge: Managing ID’s — image 1](/img/spring-microservice/section4/38-challenge-managing-id-s/38-challenge-managing-id-s-img-01.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![Challenge: Managing ID’s](/img/spring-microservice/section4/38-challenge-managing-id-s/38-challenge-managing-id-s.jpg)

</details>
