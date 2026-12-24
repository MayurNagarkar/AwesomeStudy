---
id: 06-inversion-of-control-ii
title: "Inversion of control II"
sidebar_label: "Inversion of control II"
sidebar_position: 7
slug: /spring-codingninja/section1/06-inversion-of-control-ii
description: "Inversion of control II"
last_update:
  date: 2026-12-23
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Inversion of control II

<Tabs>
  <TabItem value="table-java" label="Table.java" default>

```java title="Table.java"
package com.embarkx.FirstSpring;

public interface Table {
    public String showDetails();
}
```

  </TabItem>
  <TabItem value="shorttable-java" label="ShortTable.java">

```java title="ShortTable.java"
package com.embarkx.FirstSpring;

public class ShortTable implements Table {
    double height;
    double length;

    public ShortTable() {
        this.height = 15.5;
        this.length = 25.5;
    }

    @Override
    public String showDetails() {
        return "the table has height " + this.height + " and length" + this.length;
    }
}
```

  </TabItem>
  <TabItem value="longtable-java" label="LongTable.java">

```java title="LongTable.java"
package com.embarkx.FirstSpring;

public class LongTable implements Table {
    double height;
    double length;

    public LongTable() {
        this.height = 40.5;
        this.length = 100.5;
    }

    @Override
    public String showDetails() {
        return "the table has height " + this.height + " and length" + this.length;
    }
}
```

  </TabItem>
</Tabs>

---

<details className="accr">
<summary>Source Image</summary>

![Inversion of control II](/img/spring-codingninja/section1/06-inversion-of-control-ii/06-inversion-of-control-ii.jpg)

</details>
