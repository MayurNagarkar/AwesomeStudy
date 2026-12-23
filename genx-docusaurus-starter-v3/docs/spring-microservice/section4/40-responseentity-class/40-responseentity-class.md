---
id: 40-responseentity-class
title: "ResponseEntity Class"
sidebar_label: "ResponseEntity Class"
sidebar_position: 10
slug: /spring-microservice/section4/40-responseentity-class
description: "ResponseEntity Class"
last_update:
  date: 2026-12-23
---

## ResponseEntity Class

**Q] How to customize the HTTP status code in Spring Boot?**<br/>
→ By default, when a controller returns a plain object,<br/>
Spring Boot automatically sends a **`200 OK`** status even if the result is empty or `null`.<br/>
→ To control the status code, wrap your response inside **`ResponseEntity<T>`** and<br/>
return it from the controller:

- **200 OK (Found):** `return ResponseEntity.ok(user);`
- **404 Not Found (Null/Missing):** `return ResponseEntity.notFound().build();`
- **Custom Status:** `return new ResponseEntity<>(user, HttpStatus.CREATED);`

:::note
**In short:**
instead of returning **a raw object**,
return a **ResponseEntity** to control both <u>the response body</u> and <u>the HTTP status code</u>.
:::

```java title="UserController.java"
package com.app.ecom;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/api/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.fetchAllUsers());
    }

    @GetMapping("/api/users/{id}")
    public ResponseEntity<User> getAllUsers(@PathVariable Long id) {
        User user = userService.fetchUser(id);
        if(user == null) {
            return ResponseEntity.notFound().build();
        }
        return new ResponseEntity(user, HttpStatus.OK);
    }

    @PostMapping("/api/users")
    public ResponseEntity<String> createUser(@RequestBody User user) {
        userService.addUser(user);
        return ResponseEntity.ok("User Added successfully");
    }
}
```

---

<details className="accr">
<summary>Source Image</summary>

![ResponseEntity Class](/img/spring-microservice/section4/40-responseentity-class/40-responseentity-class.jpg)

</details>
