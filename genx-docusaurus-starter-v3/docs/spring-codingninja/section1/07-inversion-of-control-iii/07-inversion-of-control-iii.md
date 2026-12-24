---
id: 07-inversion-of-control-iii
title: "Inversion of control III"
sidebar_label: "Inversion of control III"
sidebar_position: 8
slug: /spring-codingninja/section1/07-inversion-of-control-iii
description: "Inversion of control III"
last_update:
  date: 2026-12-24
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Inversion of control III

<Tabs>
  <TabItem value="firstspringapplication-java" label="FirstSpringApplication.java" default>

```java title="FirstSpringApplication.java"
// ByOurself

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

       Table shortTable = new ShortTable();
       Table longTable = new LongTable();

       if (size.equals("long")) {
          System.out.println(longTable.showDetails());
       } else {
          System.out.println(shortTable.showDetails());
       }
    }
}
```

  </TabItem>
  <TabItem value="firstspringapplication-java-2" label="FirstSpringApplication.java">

```java title="FirstSpringApplication.java"
// BySpring

package com.embarkx.FirstSpring;

// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.context.support.ClassPathXmlApplicationContext;

import java.util.Scanner;

//@SpringBootApplication
public class FirstSpringApplication {

    public static void main(String[] args) {
       // SpringApplication.run(TestingSpringDemoApplication.class, args);

       System.out.println("Welcome ! please use a size of table");
       Scanner scanner = new Scanner(System.in);
       String size = scanner.nextLine();

       // src/main/resources/applicationContext.xml
       ClassPathXmlApplicationContext context =
             new ClassPathXmlApplicationContext("applicationContext.xml");
       Table longTable = (Table)context.getBean("longTable");
       Table shortTable = (Table)context.getBean("shortTable");

       if (size.equals("long")) {
          System.out.println(longTable.showDetails());
       } else {
          System.out.println(shortTable.showDetails());
       }
    }
}
```

  </TabItem>
  <TabItem value="applicationcontext-xml" label="applicationContext.xml">

```xml title="applicationContext.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="
        http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="shortTable" class="com.embarkx.FirstSpring.ShortTable"/>
    <bean id="longTable" class="com.embarkx.FirstSpring.LongTable"/>

</beans>
```

  </TabItem>
</Tabs>

![Inversion of control III — image 1](/img/spring-codingninja/section1/07-inversion-of-control-iii/07-inversion-of-control-iii-img-01.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![Inversion of control III](/img/spring-codingninja/section1/07-inversion-of-control-iii/07-inversion-of-control-iii.jpg)

</details>
