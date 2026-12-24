---
id: 41-making-use-of-java-streams
title: "Making use of Java Streams"
sidebar_label: "Making use of Java Streams"
sidebar_position: 11
slug: /spring-microservice/section4/41-making-use-of-java-streams
description: "Making use of Java Streams"
last_update:
  date: 2026-12-23
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Making use of Java Streams

<Tabs>
  <TabItem value="userservice-java" label="UserService.java" default>

```java title="UserService.java"
package com.app.ecom;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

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

    // stream() returns a Stream<User>
    // findFirst() returns the Optional<User>.
    public Optional<User> fetchUser(Long id) {
        return userList.stream()
                .filter(user -> user.getId().equals(id))
                .findFirst();
    }
}
```

  </TabItem>
  <TabItem value="usercontroller-java" label="UserController.java">

```java title="UserController.java"
package com.app.ecom;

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

    /*
    userService.fetchUser(1) runs
    The service finds the User and returns it wrapped inside an Optional:
    
    Result: Optional<User> (containing the found User object).
    
    .map(ResponseEntity::ok) transforms the value
    Because the Optional is present (not empty), 
    .map() passes the User into ResponseEntity.ok(user). 
    This creates a ResponseEntity with HTTP status 200 OK and the User as its body, 
    still wrapped in an Optional:
    
    Result: Optional<ResponseEntity<User>>
    
    .orElseGet(...) unwraps and returns it
    .orElseGet() sees that the Optional already holds a value, 
    so it simply unwraps and returns that ResponseEntity<User>.
    
    Result: ResponseEntity<User> (200 OK + User object).
     */
    @GetMapping("/api/users/{id}")
    public ResponseEntity<User> getAllUsers(@PathVariable Long id) {
        return userService.fetchUser(id)
                .map(ResponseEntity::ok)
                .orElseGet(()->ResponseEntity.notFound().build());
    }

    @PostMapping("/api/users")
    public ResponseEntity<String> createUser(@RequestBody User user) {
        userService.addUser(user);
        return ResponseEntity.ok("User Added successfully");
    }
}
```

  </TabItem>
</Tabs>
