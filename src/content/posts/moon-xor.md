---
title: "线性基——2026杭电春季联赛第三场1005月球异或"
description: "把二进制线性基推广到三进制：月球异或的运算模拟、线性基构造与可达性查询。"
date: 2026-12-06
type: "article"
tags: ["ACM"]
cover: "/images/albums/夏日口袋/䌷1.webp"
draft: false
---

> 本文由本人从 [CSDN 原文《线性基——2026杭电春季联赛第三场1005月球异或》](https://blog.csdn.net/2503_90763816/article/details/159805576) 迁移，作者：不怡大人。
> 原文发布于 2026-04-03，本站迁移日期为 2026-12-06。迁移时整理了排版和图片路径，代码保留原文实现。

## 前言

本人蒟蒻，如有错误还请指出。

前不久刚学了线性基，结果就用上了。线性基 yyds！

~~没学过线性基的出门左拐~~

放一个之前写的[线性基笔记](/posts/linear-basis-notes/)

[原题链接](https://acm.hdu.edu.cn/contest/problem?cid=1199&pid=1005)

## 题目大意

新定义三进制下的异或运算 <img class="article-formula" src="/images/posts/moon-xor/formula-1.png" alt="x\circledast y=\sum_{i\geq 0}3^i\left ( \left ( a_i+b_i \right ) \%\ 3 \right )" width="257" height="25" />。

再给你一个长度为 `n` 的数组，你可以选择一个序号，使 <img class="article-formula" src="/images/posts/moon-xor/formula-2.png" alt="v_i\leftarrow v_i\circledast v_i" width="100" height="15" /> 或者 <img class="article-formula" src="/images/posts/moon-xor/formula-3.png" alt="v_i\leftarrow 0" width="56" height="17" />。

然后有 `q` 次询问，每次问是否可以通过若干次操作，使得 <img class="article-formula" src="/images/posts/moon-xor/formula-4.png" alt="v_1\circledast v_2\circledast ... \circledast v_n = s" width="178" height="16" />。

## 思路

显然，这题与原线性基模板题的区别只在于：**把二进制改为了三进制！**

那么我们就先来考虑，这个三进制是如何异或的？

根据题目所给的公式可知，两个数异或时，每一位最后的结果应为这两个数在三进制下这一位数之和取模于 3。如果令 `x` 的第 `i` 位为 `a_i`，`y` 的第 `i` 位为 `b_i`，那么第 `i` 位的异或结果为 <img class="article-formula" src="/images/posts/moon-xor/formula-5.png" alt="\left ( a_i+b_i \right ) \%\ 3" width="103" height="21" />。

以下面 <img class="article-formula" src="/images/posts/moon-xor/formula-6.png" alt="8\circledast 12" width="53" height="16" /> 为例：

![三进制异或计算示意图](/images/posts/moon-xor/ternary-xor.png)

只需简单模拟一遍即可

```cpp
void init()//预处理3的幂次
{
    fact[0] = 1;
    for (int i = 1; i < 40; i++)
        fact[i] = fact[i - 1] * 3;
}
int cal(int x, int y) // 计算三进制下x^y的结果
{
    int res = 0, p = 0;
    while (x || y)
    {
        res += (x + y) % 3 * fact[p];
        x /= 3;
        y /= 3;
        p++;
    }
    return res;
}
```

接下来考虑怎么构造线性基

构造方法与原构造方法相同，唯一的区别就是二进制改为了三进制。

在二进制下，每一位只有 `0/1` 两种可能，而在三进制下，每一位有 `0/1/2` 三种可能。由于 <img class="article-formula" src="/images/posts/moon-xor/formula-8.png" alt="1\circledast 1=2" width="79" height="16" />，<img class="article-formula" src="/images/posts/moon-xor/formula-9.png" alt="2\circledast 2=1" width="80" height="16" />，因此当我们遇到三进制下这一位为 2 时，我们只需要将他异或上他自己，这样这一位就会变为 1，这样一来就和二进制一样了。当我们需要把 1 异或成 0 时，我们需要异或上三次 1，即 <img class="article-formula" src="/images/posts/moon-xor/formula-10.png" alt="1\circledast 1\circledast 1=0" width="113" height="16" />。

```cpp
int find(int x, int p) // 求x在三进制下第p位的值
{
    while (p--)
        x /= 3;
    return x % 3;
}
bool insert(int val, int idx)
{
    for (int i = 39; i >= 0; i--)
    {
        int t = find(val, i);
        if (t)
        {
            if (!d[i])
            {
                if (t == 2) // 这一位为2时异或他自己使其变为1
                    val = cal(val, val);
                d[i] = val;
                return true;
            }
            if (t == 1) // 这一位为1时需要多异或一次1
                val = cal(val, val);
            val = cal(val, d[i]);
        }
    }
    return false;
}
```

查询是否可以得到 `s` 也是和二进制下线性基的查询一样，只需要看能否将其插入到线性基中，若不能插入，即在中途被异或成 0 了，说明可以被线性基中的一些数异或得到。

由于 0 也是允许的，特判即可。

```cpp
bool check(int val)
{
    if (val == 0)
        return true;
    for (int i = 39; i >= 0; i--)
    {
        int t = find(val, i);
        if (t)
        {
            if (!d[i])
                return false;
            if (t == 1)
                val = cal(val, d[i]);
            val = cal(val, d[i]);
        }
    }
    return true;
}
```

这样，你就成功写出这道题了！

## 代码

下面是 AC 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
#define int long long
#define endl '\n'
typedef pair<int, int> pii;
const int INF = 1e18;
const int N = 1e6 + 5, mod = 998244353;
int n, m;
int a[N];

int d[61], p[61], fact[61];

void init() // 预处理3的幂次
{
    fact[0] = 1;
    for (int i = 1; i < 40; i++)
        fact[i] = fact[i - 1] * 3;
}
int cal(int x, int y) // 计算三进制下x^y的结果
{
    int res = 0, p = 0;
    while (x || y)
    {
        res += (x + y) % 3 * fact[p];
        x /= 3;
        y /= 3;
        p++;
    }
    return res;
}
int find(int x, int p) // 求x在三进制下第p位的值
{
    while (p--)
        x /= 3;
    return x % 3;
}
bool insert(int val, int idx)
{
    for (int i = 39; i >= 0; i--)
    {
        int t = find(val, i);
        if (t)
        {
            if (!d[i])
            {
                if (t == 2) // 这一位为2时异或他自己使其变为1
                    val = cal(val, val);
                d[i] = val;
                return true;
            }
            if (t == 1) // 这一位为1时需要多异或一次1
                val = cal(val, val);
            val = cal(val, d[i]);
        }
    }
    return false;
}
bool check(int val)
{
    if (val == 0)
        return true;
    for (int i = 39; i >= 0; i--)
    {
        int t = find(val, i);
        if (t)
        {
            if (!d[i])
                return false;
            if (t == 1)
                val = cal(val, d[i]);
            val = cal(val, d[i]);
        }
    }
    return true;
}
void clear()
{
    for (int i = 0; i < 40; i++)
        d[i] = p[i] = 0;
}

void solve()
{
    clear();
    cin >> n >> m;
    for (int i = 1; i <= n; i++)
    {
        int x;
        cin >> x;
        insert(x, i);
    }
    while (m--)
    {
        int x;
        cin >> x;
        if (check(x))
            cout << "Yes" << endl;
        else
            cout << "No" << endl;
    }
}
signed main()
{
    ios::sync_with_stdio(0);
    cin.tie(0);
    cout.tie(0);
    init();
    int _ = 1;
    cin >> _;
    while (_--)
        solve();
}
```

---

原文作者：不怡大人。本文沿用 [CSDN 原文](https://blog.csdn.net/2503_90763816/article/details/159805576) 标注的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议。
