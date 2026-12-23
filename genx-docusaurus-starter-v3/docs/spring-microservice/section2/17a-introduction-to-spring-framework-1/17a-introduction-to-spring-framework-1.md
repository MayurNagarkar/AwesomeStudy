---
id: 17a-introduction-to-spring-framework-1
title: "Introduction to Spring Framework 1"
sidebar_label: "Introduction to Spring Framework 1"
sidebar_position: 2
slug: /spring-microservice/section2/17a-introduction-to-spring-framework-1
description: "16 What Is A Web Framework"
last_update:
  date: 2026-12-21
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction to Spring Framework 1

:::note
Spring is Java based <br/>
SpringBoot is Spring based
:::

→ Using Spring, developing Enterprise app is easy.<br/>
→ Spring manages Lifecycle and Configuration of objects (beans).

<hr/>

![Introduction to Spring Framework 1 — image 1](/img/spring-microservice/section2/17a-introduction-to-spring-framework-1/17a-introduction-to-spring-framework-1-img-01.jpg)

**Inversion of Control (IoC)** is a core feature of the Spring Framework that flips how object dependencies are managed:

- **Traditional programming:** Your objects are responsible for creating and managing their own dependencies.
- **With IoC:** That responsibility is inverted—instead of your objects handling it, the **framework (Spring)** takes charge of creating and managing those dependencies for you.

:::note
**Inversion of Control (IoC)** means handing over the job of creating and managing object dependencies from your own code to the Spring Framework.

How it do this? Using **Dependency Injection

Dependency Injection (DI)** is the technique Spring uses to implement **IoC**.
dependency injection which allows it to define the dependency of the class externally,
and it provides them to the class whenever the class needs it during the runtime.
:::

<hr/>

<Tabs>
  <TabItem value="file-1" label="MessageService.java" default>

  ```java title="MessageService.java"
  public interface MessageService {
      String getMessage();
  }

  public class EmailService implements MessageService {
      public String getMessage() {
          return "Email message";
      }
  }
  ```

  </TabItem>
  <TabItem value="regular" label="Regular">

  ```java title="Regular"
  public class SMSClient {
      private MessageService messageService;

      /*
      EmailService object Mange by SMSClient ( Tightly Coupled )
      what about 100 of such dependency!
      */
      public SMSClient() {
          this.messageService = new EmailService();
          // Dependency created within SMSClient
      }

      public void sendMessage() {
          String message = messageService.getMessage();
          // Logic to send SMS using the message
      }
  }
  ```

  </TabItem>
  <TabItem value="withioc" label="withIOC">

```java title="withIOC"
public class SMSClient {
    private MessageService messageService;

    /*
    In constructor of SMSClient has dependency on messageService.
    But instead of creating the message service instance,
    we are providing it through the constructor And
    Springs IoC container manages the life cycle of this bean.

    Spring Framework automatically injects
    the appropriate implementation of messageService into this constructor,
    such as Email Service.
    */
    public SMSClient(MessageService messageService) {
        this.messageService = messageService;
    }

    public void sendMessage() {
        String message = messageService.getMessage();
        // Logic to send SMS using the message
    }
}
```

  </TabItem>
</Tabs>
