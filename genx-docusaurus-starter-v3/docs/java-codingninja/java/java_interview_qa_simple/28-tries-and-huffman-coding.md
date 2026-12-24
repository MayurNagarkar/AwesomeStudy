---
id: 28-tries-and-huffman-coding
title: "Tries and Huffman Coding"
sidebar_label: "Tries and Huffman Coding"
sidebar_position: 28
slug: /java-codingninja/java/java_interview_qa_simple/28-tries-and-huffman-coding
description: "Tries and Huffman Coding"
last_update:
  date: 2026-12-24
---

## Tries and Huffman Coding

> Trie vs. HashMap, `isTerminal`, Compressed/Suffix Tries & Huffman Coding

---

## Tries

### Q1. When should you choose a Trie over a HashMap for storing words?

Both take `O(word_length)` time (HashMap must hash every character). Choose a Trie when you want: (1) **Prefix / Auto-search** (autocomplete), and (2) **Space savings** because shared prefixes (like 1,000 words starting with `'A'`) are stored only once.

:::tip
Trie wins for Autocomplete + Shared Prefix space savings.
:::

### Q2. Why do we need 'isTerminal' in TrieNode, and how do Insert/Search/Remove work?

`isTerminal` marks where an actual word ends so a prefix like `AR` doesn't falsely match `ARE`. **Insert:** create missing nodes, set last node's `isTerminal = true`. **Search:** follow chars and check `isTerminal`. **Remove:** set `isTerminal = false` and delete useless childless nodes on the way back.

:::tip
`isTerminal` = word-end flag; Remove just flips it false & cleans unused leaves.
:::

### Q3. What are Compressed Tries and Pattern-Matching Tries?

**Compressed Tries** merge chains of single-child nodes to save space. **Pattern-Matching Tries** drop `isTerminal` (for prefixes) and insert all suffixes (e.g., `ben`, `en`, `n`) under root to match any substring.

:::tip
Compressed = merge single-child chains; Pattern-matching = insert all suffixes.
:::

---

## Huffman Coding

### Q4. How does Huffman Coding compress text, and what is its time complexity?

Huffman Coding is **lossless compression** (used in GZIP/PKZIP) that gives **shorter binary codes to frequent characters**: count frequencies → put nodes in a **min-priority queue** → repeatedly pop the 2 smallest nodes, merge them into a parent of their sum, and push back → label left edges `0` and right edges `1`. To decode, walk the tree from root using bits. Complexity: `O(n log n)`.

:::tip
Frequent char = short code; Min-Heap merges 2 smallest repeatedly → O(n log n).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Tries and Huffman Coding](/img/java-codingninja/java/java_interview_qa_simple/28-tries-and-huffman-coding/java_page-0028.jpg)

</details>