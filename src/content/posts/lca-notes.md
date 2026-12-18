---
title: "最近公共祖先LCA详解"
description: "从朴素暴力到在线倍增，理解最近公共祖先的求解思路、预处理步骤和 C++ 模板。"
date: 2026-12-06
type: "article"
tags: ["ACM"]
cover: "/images/albums/夏日口袋/白羽10.webp"
draft: false
---

> 本文由本人从 [CSDN 原文《最近公共祖先LCA详解》](https://blog.csdn.net/2503_90763816/article/details/158387858) 迁移，作者：不怡大人。
> 原文发布于 2026-02-26，本站迁移日期为 2026-12-06。迁移时整理了排版、公式变量和图片路径，代码保留原文实现。

## 前言

最近公共祖先（LCA）是处理树上距离问题常用的工具，算法也相对比较简洁。本文将详细介绍朴素暴力求解和在线倍增两种做法。

## 思维导图

![最近公共祖先求解方法思维导图](/images/posts/lca-notes/mind-map.png)

## 概念

最近公共祖先（LCA）是指在一棵树或图中，两个节点的共同祖先中距离它们最近的节点。对于有根树，若节点 u 和 v 的公共祖先为 w，且 w 的所有子节点均不是 u 和 v 的公共祖先，则 w 是 u 和 v 的最近公共祖先。

形象化的，如下图，节点 4 和节点 10 的最近公共祖先为节点 2，节点 11 和节点 6 的最近公共祖先为节点 1。

![树上节点及其最近公共祖先示意图](/images/posts/lca-notes/tree.png)

## 朴素暴力求解

### 思路

首先给你一棵树，对于树上的每一个节点，我们已知的条件有：这个节点的子节点，父节点以及这个节点的深度（令节点 1 深度为 0，那么节点 2 深度为 1，节点 4 深度为 2，以此类推）。

我们简单模拟一遍，对于求两个节点 x 和 y 的最近公共祖先，我们的做法是先将深度较大的节点往上跳至这两个节点深度相同，如果深度相同时这两个节点不同则将这两个节点同时往上跳，当第一次出现 x 和 y 相同时即为这两个节点的最近公共祖先。

于是，就有了朴素暴力求 LCA 的一般步骤。

### 一般步骤

1、用 dfs 预处理出每个节点的父节点和深度

我们用 `dep[i]` 记录每个节点的深度，`f[i]` 记录 i 节点的父节点。

```cpp
// u为当前节点，p为父节点，d为当前节点深度
void dfs(int u, int p, int d)
{
    dep[u] = d;
    f[u] = p;
    for (int v : vec[u])
    {
        if (v == p)
            continue;
        dfs(v, u, d + 1);
    }
}
```

2、将深度较大的节点往上跳至两个节点深度相同

```cpp
    if (dep[x] < dep[y]) // 让x深度大于y
        swap(x, y);
    while (dep[x] != dep[y])
        x = f[x];
```

3、将两个节点同时往上跳至两个节点相同

```cpp
    while (x != y) // 同时向上跳
        x = f[x], y = f[y];
```

### 模板

~~怎么连暴力做法也要模板？~~

```cpp
int dep[N], f[N];
vector<int> vec[N];

// u为当前节点，p为父节点，d为当前节点深度
void dfs(int u, int p, int d)
{
    dep[u] = d;
    f[u] = p;
    for (int v : vec[u])
    {
        if (v == p)
            continue;
        dfs(v, u, d + 1);
    }
}
int LCA(int x, int y)
{
    if (dep[x] < dep[y]) // 让x深度大于y
        swap(x, y);
    while (dep[x] != dep[y])
        x = f[x];
    while (x != y) // 同时向上跳
        x = f[x], y = f[y];
    return x;
}
```

在最坏的情况下，两个节点往上跳的时候最多会把所有节点都遍历一遍，时间复杂度为 O(n)，对于 m 次查询，时间复杂度为 O(n*m)。效率较低，因此我们需要对这一种方法进行优化。

## 在线倍增求解

### 思路

我们可以发现节点向上跳的过程较为繁琐，每次跳跃只能向上跳一层，节点的跳跃次数较多。因此我们可以对这一步进行二进制下的倍增优化。

基于二进制倍增的思想，我们向上跳跃时不再一层一层的跳，而是每次以 `2^j` 往上跳。

### 一般步骤

步骤还是跟朴素暴力解法一样，只不过增加了倍增的内容。

1、用 dfs 预处理树上每个节点的深度和每个节点通过 `2^j` 倍递增后到达的节点

我们用 `dep[i]` 记录每个节点的深度，`f[i][j]` 记录 i 节点倍增 `2^j` 倍的父节点。

倍增的递推公式为：`f[i][j]=f[f[i][j-1]][j-1]`

```cpp
// u为当前节点，p为父节点，d为当前节点深度
void dfs(int u, int p, int d)
{
    dep[u] = d;
    f[u][0] = p;
    for (int i = 1; i <= 20; i++)
        f[u][i] = f[f[u][i - 1]][i - 1];
    for (int v : vec[u])
    {
        if (v == p)
            continue;
        dfs(v, u, d + 1);
    }
}
```

2、将深度较大的节点往上跳至两个节点深度相同

将跳跃过程改为二进制倍增的方式，每次向上跳 `2^j`。

```cpp
    if (dep[x] < dep[y]) // 让x深度大于y
        swap(x, y);
    for (int i = 20; i >= 0; i--) // 深度跳至相同
        if (dep[x] - dep[y] >= (1 << i))
            x = f[x][i];
```

3、将两个节点同时往上跳至两个节点相同

我们要将这两个节点尽可能的往后跳，因此我们从后往前枚举，跳至第一个祖宗节点不同的节点，因为这两个祖宗节点不同，因此最终的答案为这两个节点的下一个节点。

```cpp
    for (int i = 20; i >= 0; i--)
        if (f[x][i] != f[y][i]) // 同时向上跳
            x = f[x][i], y = f[y][i];
```

### 模板

```cpp
// dep[i]记录每个节点的深度,f[i][j]记录i节点倍增j倍的父节点
int dep[N], f[N][22];
vector<int> vec[N];

// u为当前节点，p为父节点，d为当前节点深度
void dfs(int u, int p, int d)
{
    dep[u] = d;
    f[u][0] = p;
    for (int i = 1; i <= 20; i++)
        f[u][i] = f[f[u][i - 1]][i - 1];
    for (int v : vec[u])
    {
        if (v == p)
            continue;
        dfs(v, u, d + 1);
    }
}
int LCA(int x, int y)
{
    if (dep[x] < dep[y]) // 让x深度大于y
        swap(x, y);
    for (int i = 20; i >= 0; i--) // 深度跳至相同
        if (dep[x] - dep[y] >= (1 << i))
            x = f[x][i];
    if (x == y)//已经相同则返回
        return x;
    for (int i = 20; i >= 0; i--)
        if (f[x][i] != f[y][i]) // 同时向上跳
            x = f[x][i], y = f[y][i];
    return f[x][0];//由于x和y不同，下一个节点即为答案
}
```

---

原文作者：不怡大人。本文沿用 [CSDN 原文](https://blog.csdn.net/2503_90763816/article/details/158387858) 标注的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议。
