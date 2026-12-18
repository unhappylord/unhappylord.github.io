---
title: "2026牛客杭电多校补题速记"
description: "2026 年暑假牛客与杭电多校补题记录，整理各场题目的思路、关键代码和提交链接。"
date: 2026-12-06
type: "article"
tags: ["ACM"]
cover: "/images/albums/星之终途/7.webp"
draft: false
---

> 本文由本人从 [CSDN 原文《2026牛客杭电多校补题速记》](https://blog.csdn.net/2503_90763816/article/details/163981922) 迁移，作者：不怡大人。
> 原文发布于 2026-08-24，本站迁移日期为 2026-12-06。迁移时整理了排版和图片路径，题解、公式和代码保留原文内容。

## 前言

整个暑假打的非常红温，感觉之前从来没写过这么难的题。给我一种“全世界算竞水平提升一倍，唯独我不变”的感觉。一堆题都不会，但也学到了很多新知识。

由于本人水平有限，只根据自身水平进行补题，题解写的也比较简单，还没补的题后续可能还会补。如有错误，还请指出。

## 牛客多校1

### [G Precision Error?!](https://ac.nowcoder.com/acm/contest/133876/G)

~~这题也是题？~~

注意到，允许存在不超过0.01的误差，那么我们可以在距离为 1 的两堆各放 n 个点，保证相邻两个点在距离在误差范围内即可。

代码

咕咕~

### [J Show Hand](https://ac.nowcoder.com/acm/contest/133876/J)

大模拟，似乎没什么好说的？对每一种状况赋一个权值，分别枚举对方与你选的牌即可。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84056909)

### [C Fish Eating](https://ac.nowcoder.com/acm/contest/133876/C)

题解写的是用 Kruskal 重构树，不过好像也可以只用一个并查集？

题目中有一个地方很关键，鱼的大小是非递减放置的。如果把每个鱼看成是一个节点，新加进去的鱼一定能够吃掉周围所有的鱼。所以第一问的答案就是当前鱼的集合的大小。难点在第二问。

如果新的鱼 u 能够吃掉一个集合里最大的鱼 v，那么就把集合最大的鱼的父节点指向当前的鱼。`fa[v]=u`，令 i 节点鱼的大小为 `a[i]`，子树大小为 `sz[i]`，如果 v 节点要吃掉 u，那么 `a[v]>=a[u]-sz[i]+1`。我们令 `up[i]` 表示节点 i 要吃掉父节点所需的最小大小，那么第二问的答案就是 `max(0,up[i]-a[i])`。我们可以动态维护每个节点的 `up[i]`。如果新加进来一个节点，要把他子树里所有的 up 都取 max，这里可以直接在并查集里的 find 函数里实现父节点向子节点传递信息。

核心代码

```cpp
int find(int x)
{
    if (fa[x] != x)
    {
        int temp = find(fa[x]);
        up[x] = max(up[fa[x]], up[x]);//父节点向子节点传递up
        fa[x] = temp;
    }
    return fa[x];
}
```

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84169170)

### [H Rock-Paper-Scissors Master](https://ac.nowcoder.com/acm/contest/133876/H)

又是一个模拟题...

如果 k 很小，我们可以直接暴力枚举两个人出的牌和获得的牌并计算期望。

如果 k 很大，注意到当经过了足够多的轮次，双方的牌型逐渐趋于固定，每回合增加的得分也逐渐趋于固定。于是我们可以暴力枚举到10000轮，超过的部分根据每一轮增加的得分可以直接等比例计算得到。

思路并不难，只不过枚举双方的状态和计算期望的代码比较复杂。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84217962)

## 牛客多校2

整个暑假打的最史的一把

### [B Bitwise Maximization](https://ac.nowcoder.com/acm/contest/133877/B)

~~线性基什么时候变成人人都会的签到题了？~~

没学过线性基的可以看我之前的[笔记](/posts/linear-basis-notes/)。

令 sum 表示所有数的异或和，当 sum 的第 i 位为1时，说明第 i 位有奇数个1，那么我们无论怎么放，第 i 位都只能有一个1的贡献，所以我们只考虑 sum 第 i 位为0时能否拆成两个1。

对于每一个 `a[i]`，为了不考虑 sum 为1的位置，可以将 `a[i]` 异或上 `~sum`，再插入到线性基中，线性基中的最大值 res 可以分出两个贡献，答案就是 `res*2+sum`。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84162427)

### [G GCD Graph](https://ac.nowcoder.com/acm/contest/133877/G)

这题怎么过了这么多人？个人感觉这题并没有那么简单，分治+莫比乌斯+DAG DP。

如果 i 与 n 互质，那么 `cost(i,n)=1`。现在问题是，如果不互质，cost 是多少？

感性的想，i 与 n 不互质，那么 i 与 n 中间一定会有一个数 j，使得 j 与 i 和 n 都互质，即 `cost(i,n)=2`，通过打表也可以发现这种情况大多情况都成立。

那么我们就猜测 cost 只存在1和2的情况。然而写了一版给 WA 了，那么只能说明存在 cost 大于2。

继续思考，令 j 为第一个小于 n 的质数，如果 `i<=j<=n`，那么 cost 必然小于等于2，计算 i 到 j 中有多少个数与 n 互质，可以用莫比乌斯反演快速得到。如果 `i>j`，由于 j 与 n 相差很小，可以直接用 DAG DP 暴力求。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84164034)

### [L Lazy Shuffling](https://ac.nowcoder.com/acm/contest/133877/L)

求拓扑序的状压 DP 题，感觉这题远比 G 简单，可惜赛时被前面的题卡了没时间看这题。

如果 `p[i]>p[j] (i<j)`，那么交换位置后必然会产生 +1 或者 -1 的贡献，由于想要和的绝对值的答案最大，所有的贡献一定全是 +1 或全是 -1。而且这两种情况是对等的，只需要计算其中一种情况的答案，乘2就是最终的答案。

我们给所有 `p[j]<p[i]` 建立一条有向边，于是就变成了求一个有向图的拓扑序数量。

用 mask 标记每个节点之前要选哪些节点，状压 DP 即可解决。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84220682)

### [F Fabulous Tree](https://ac.nowcoder.com/acm/contest/133877/F)

一道比较复杂的树形 DP 题。

令 `dp[u][i]` 表示节点 u 的子树中的最小值比 u 节点的值小 i 的情况下与最大值是多少，那么 u 节点的答案就是最小的 `dp[u][i]+i`。如果 u 节点与子节点 v 相差了 w，那么有两种情况：

如果 u 节点值大于 v 节点，那么最小值与根节点 u 的差从 i 变成了 i+w，最大值变成了 `max(0,dp[v][i]-w)`；如果 u 节点值小于 v 节点，那么最小值与根节点 u 的差从 i 变成了 i-w，最大值变成了 `dp[v][i]+w`。

同一颗子树里同一个 i 要取 min，不同的子树间同一个 i 要取 max。为了避免不同子树间的影响，可以用一个 tmp 数组记录一下。

核心代码

```cpp
void dfs(int u, int fa)
{
    for (auto [v, w] : vec[u])
    {
        if (v == fa)
            continue;
        vector<int> tmp(W * 2 + 5, INF);
        dfs(v, u);
        for (int i = 0; i <= W * 2; i++)
        {
            if (i + w <= W * 2)//a[u]>a[v]
                tmp[i + w] = max(0, dp[v][i] - w);
            if (i - w >= 0)//a[u]<a[v]
                tmp[i - w] = min(tmp[i - w], dp[v][i] + w);
        }
        for (int i = 0; i <= W * 2; i++)
            dp[u][i] = max(dp[u][i], tmp[i]);
    }
    for (int i = 0; i <= W * 2; i++)
        ans[u] = min(ans[u], dp[u][i] + i);
}
```

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84244758)

## 牛客多校3

### [B Buy One More](https://ac.nowcoder.com/acm/contest/133878/B)

人人都会的推公式题唯独我不会推...

咕咕~

### [F Not Aqre 2](https://ac.nowcoder.com/acm/contest/133878/F)

矩阵快速幂+优化

一行总共满足条件的状态数量有 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-1.png" alt="3 \times 2^{n-1}=774" width="128" height="18" />，矩阵快速幂的时间复杂度是 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-2.png" alt="O(n^3log(m))" width="108" height="21" />，这种状态表示显然会超时，需要对状态进一步优化。

考虑到每一行的状态不是由具体的数字决定，而是由该行的形状决定，如第 i 个数要么等于第 i-2 个数，要么与 i-1 和 i-2 都不同。那么我们就可以省去第一个数，将状态压缩到 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-3.png" alt="2^{n-1}=258" width="92" height="16" />，代码写的好一点刚好可以极限通过（？）

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84260891)

### [G Matrix Marking](https://ac.nowcoder.com/acm/contest/133878/G)

二维差分+离散化，还是比较好想的。

对每个数分开考虑，对同一个数坐标离散化。枚举每一个数，从左往右枚举列，对于某一列，要给这一列的最低点与他左侧最高点所构成的矩形+1，这一列的最高点与他右侧最低点所构成的矩形+1。

预处理每一列的前缀最小值和后缀最大值，再用二维差分实现矩形加法。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84325266)

## 牛客多校4

### [C Retest Queue](https://ac.nowcoder.com/acm/contest/133879/C)

状压 DP+高维前缀和

用 st 记录当前状态下每个测试点是否被选，令 `f[i][st]` 表示在 st 状态下通过第 i 个测试点所消耗的时间。用高维前缀和可在 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-4.png" alt="O(m^22^m)" width="77" height="21" /> 实现。之后答案的状态转移就比较简单了。

一个很大的问题是，写成 `f[1<<M][M]`，会超时，写成 `f[M][1<<M]` 就过了（？）。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84284642)

## 牛客多校5

### [I Sequence Operation 2](https://ac.nowcoder.com/acm/contest/133880/I)

构造题

对于第 i 位，如果第 i 位是 1 并且 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-5.png" alt="i\neq 2^j" width="49" height="22" />，那么可以在第 i 位异或上 i 在二进制下的最高位。例如：5=4^1，14=8^6。从而消掉第 i 位的1并将1从高位往低位传递。但由于异或的数不能为0，所以在 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-6.png" alt="i=2^j" width="49" height="16" /> 时没法消掉1。于是在这一步操作后，我们只剩下了 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-7.png" alt="2^j" width="16" height="16" /> 上的1。

剩下的1我们可以从低位往高位两两合并，这样就只剩下最多一个1了。

如果某一位异或上了他本身，这种情况不合法，特判即可。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84302953)

### [C Number](https://ac.nowcoder.com/acm/contest/133880/C)

比较抽象的构造题

![Number 进位与不进位穿插构造示意图](/images/posts/2026-multi-school-notes/diagram-8.png)

如图，先考虑十进制下是如何构造的，Q 向右偏移两位，进位与不进位穿插，这样会多出两个位置，再按图中方式塞回到原来的地方。

知道十进制是如何构造的之后，B 进制仿照十进制的方法构造即可。

B 小于等于2和奇数的情况打表发现不存在，B 等于4时上述构造规则不成立，需要特判。

不过这种构造方法感觉有点离谱，赛时很难想出来......

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84331794)

### [B Enlarged Badge](https://ac.nowcoder.com/acm/contest/133880/B)

666，闵可夫斯基和都来了，暂时不打算学...

咕咕~

## 牛客多校6

### [F Full Alphabet](https://ac.nowcoder.com/acm/contest/133881/F)

KMP/Z函数+拓扑序+状压 DP

令第 i 位开始的 border 长度为 x，那么第 x+1 位的字符必须严格小于第 i+x 位的字符。border 可以用 KMP 或 Z 函数快速得到。

之后再对这两个字符建立一条有向边，于是就得到了26个字母的拓扑序。

求该26个字母的拓扑序数量，方法和第二场的 L 题一模一样，用 mask 标记每个节点之前要选哪些节点，状压 DP 即可解决。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84376966)

### [I Integer Function](https://ac.nowcoder.com/acm/contest/133881/I)

超超超复杂的数位 DP

令 `dp[i][flag][b1][b2][jin]` 表示第 i 位为止是否贴紧上边界，第一个数是否选过，第二个数是否选过，第二个数是否进位。由于加法存在进位的影响，所以从低位往高位 DP。

对于每一位 i，枚举这一位是否选，令第一个数选了 num，d 的第 i 位为 pd，那么第二个数就是 `(num+pd+jin)%2`，新的进位就是 `(num+pd+jin)/2`，然后再枚举这一位是否选就可以得到递推式。如果之前某个数已经选过了，那么这一次就不能再选了。

从低位往高位计算时可以用记忆化搜索。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84575060)

## 牛客多校7

### [A Infiltrate Angel's Domain](https://ac.nowcoder.com/acm/contest/133882/A)

超复杂的贪心题

从高位往低位枚举，如果某一位能不异或就不异或，否则就将这一位异或并计算答案。

这样贪心显然是对的，但最大的问题是如何判断这一位能不能不异或。

我们可以记录一下当前必须要异或的有哪些位置。当枚举到第 i 位时，想要让整个序列保持不递减，那么每个数要尽可能小。所以从左往右枚举每一个数，找第一个大于等于前一个数的数。

如何找第一个大于等于前一个数的数呢？我的做法是从高位往低位 DP 找第一个大于前一个数和是否等于前一个数。官方的方法似乎更简洁，从高位往低位判断该位不选是否仍然大于等于前一个数。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84585850)

### [D Tenkaichi Budōkai](https://ac.nowcoder.com/acm/contest/133882/D)

贪心+树状数组/线段树，感觉是这三题里最简单的一题。

令 P 当前待选 `p[i]`，Q 当前待选 `q[i]`，显然如果 `p[i]` 等于 `q[i]` 则立即停止，如果其中有一个等于冠军选手 x 则必然选另一个。

如果这两个人都不是 x，那就要考虑谁胜谁败。感性的想，离停止（即在另一个数组里前面还有几个人）最近的人一定先选，因为这个距离失败最近的人最危险。

如何计算一个人在另一个数组里前面还有几个人？如果当前删掉的人的编号为 i，在另一个数组里的位置为 j，那么就在另一个数组里的第 j 位置+1表示这个位置删掉了一个人，第 i 位置前面删掉了几个人就是他的前缀和。由于这个前缀和需要动态维护，所以可以用树状数组或线段树动态维护单点加和区间查询。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84579942)

### [H Modulo Triples](https://ac.nowcoder.com/acm/contest/133882/H)

超阴间的构造题

![Modulo Triples 三元组构造示意图](/images/posts/2026-multi-school-notes/diagram-9.png)

如图，构造 x=y+z，把3的倍数拎出来，按如图方式构造，最后剩下的一个数单独和1与0组。

我并不清楚人类的大脑要如何才能在赛时想出这种构造方法......

## 牛客多校8

### [M KV Cache](https://ac.nowcoder.com/acm/contest/133883/M)

纯字典树题

添加字符串时统计字典树中边的数量，如果数量超过上限了，优先把最晚出现的节点删掉，如果有多个节点同时出现，优先把深度最大的节点删掉。

代码

咕咕~

## 牛客多校9

### [D Escape Root](https://ac.nowcoder.com/acm/contest/133884/D)

很喜欢这道树上启发式合并的题

记录每个节点有哪些人，同时记录每个人到达根节点的时间点。把每一个节点还没消失的人传递给他的父节点，同时记录他的父节点有哪些人在同一时刻到达根节点。对于每一个节点，我们可以知道当前节点子树内有哪些人没有消失，同时还知道当前节点的子树内有哪些人在同一时刻到达根节点，再把同一时刻到达根节点的人删掉，再把没消失的人传递给父节点。

如果暴力的将一个节点所有没有消失的人传递给父节点，最坏的情况下所有的节点都把所有的人传递给父节点，时间复杂度是 O(nm) 肯定会超时。由于一个节点需要获取子树的所有没消失的人，孩子节点信息要传递给父节点，不同的子树间不能有影响，这显然是树上启发式合并的板子题，时间复杂度 O(mlogn)。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84503489)

### [F Light the Lamp](https://ac.nowcoder.com/acm/contest/133884/F)

贪心+状压

![Light the Lamp 正方形合并示意图](/images/posts/2026-multi-school-notes/diagram-10.png)

如图，一开始每个点都能看成一个1x1的正方形，用栈维护正方形，从左往右枚举每一个正方形，看看当前正方形能不能与前一个（栈顶）正方形合并，能合并就合并，然后放回栈内。

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84501815)

## 牛客多校10

本场比赛我们队一共只过了三题，第一道计算几何，第二道推公式求极限，第三道推公式求积分，算法题写成了数学题...

### [K Team Formation](https://ac.nowcoder.com/acm/contest/133885/K)

状压 DP

对于每一种状态，先固定一个必须要选的人，再枚举剩下要选的两个人，再用记忆化搜索优化。

不过我不清楚这个时间复杂度为什么是够的......

[代码](https://ac.nowcoder.com/acm/contest/view-submission?submissionId=84583230)

### [B Slot Machine](https://ac.nowcoder.com/acm/contest/133885/B)

不知道咋队友推出的这个公式...暂时先不补

咕咕~

## 杭电多校1

### [1004 搭积木](https://acm.hdu.edu.cn/contest/problem?cid=1229&pid=1004)

每个节点视为一个连通块，记录每个连通块的 A 值与 B 值，把所有连通块放到堆里按照 A/B 升序排序，每次取出最小的两个合并再放回堆里。

[Submit #14660](https://acm.hdu.edu.cn/contest/view-code?cid=1229&rid=14660)

## 杭电多校2

### [1004 坪厕鸡](https://acm.hdu.edu.cn/contest/problem?cid=1230&pid=1004)

大模拟，把每支队伍最早的提交放到等待队列里，再把等待队列里提交时间最早的放到评测队列里，把最早评测完成的队伍的最早提交再放到等待队列里。

[Submit #4146](https://acm.hdu.edu.cn/contest/view-code?cid=1230&rid=4146)

### [1007 另一个 shu 论问题](https://acm.hdu.edu.cn/contest/problem?cid=1230&pid=1007)

树上启发式合并+莫比乌斯反演

对于每一个节点，需要找出所有子树中是该节点倍数的点的数量和不同子树内 gcd 等于该节点的点的数量。

对于每一个节点，他的子树内有哪些点需要用树上启发式合并快速找到。

要找出所有子树中是该节点倍数的点的数量，只需要在找一个节点的同时，计算子树内有几个点是父节点的倍数。

要计算不同子树内 gcd 等于该节点的点的数量，可以先找出所有节点两两组合 gcd 为该节点的数量，再减去同一个子树内 gcd 等于父节点的数量，两两组合的 gcd 可以用莫比乌斯反演快速求出。

代码

咕咕~

## 杭电多校3

### [1004 toys](https://acm.hdu.edu.cn/contest/problem?cid=1231&pid=1004)

本人不会网络流，等学会了再补喵~

### [1002 The World Cup](https://acm.hdu.edu.cn/contest/problem?cid=1231&pid=1002)

数学题

如果只考虑赌夺冠，对于第 i 支队伍夺冠，花费1元可以获得 `x[i]` 元，也就是说想要获得1元需要花费 `1/x[i]` 元。由于答案求的是最坏情况，那么答案每加1，需要花费 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-11.png" alt="c=\sum \frac{1}{x_i}" width="75" height="25" /> 元。

如果只考虑赌不夺冠，对于第 i 支队伍夺冠，令其他队伍花费1元可以获得 `y[i]` 元，也就是说想要获得一元需要花费 `1/y[i]` 元。由于答案求的是最坏情况，那么答案每加1，需要花费 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-12.png" alt="d=\sum_{j\neq i}y_j" width="100" height="24" /> 元。

如果 c<=1，花费的钱小于等于赚的钱，正收益大，答案就是 m/c。否则，将 `y[j]` 从大到小排序，如果要押注 i 支队伍，赚1元所需花费 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-13.png" alt="d_i=\frac{\sum_{j=1}^{i}\frac{1}{y_j}}{i-1}" width="100" height="38" />，枚举 i 取 max 即可。

[Submit #15083](https://acm.hdu.edu.cn/contest/view-code?cid=1231&rid=15083&from=rank)

## 杭电多校4

### [1006 F. Median Shuffle](https://acm.hdu.edu.cn/contest/problem?cid=1232&pid=1006)

构造题

已知 a 是一个排列，那么能直接得出哪些数被作为了中位数。

对于一个排列中的第 i 个数，可以知道他最晚可以作为第 `min(i, n - i + 1)` 个中位数。令 `b[i]=min(i, n - i + 1)`，对每一个数赋 `b[i]` 的优先级，按 `b[i]` 从小到大排序。根据优先级依次填入中位数，如果前一个中位数小于当前中位数 i，那么就要放一个 i 和一个比 i 大的数；如果前一个中位数大于当前中位数 i，那么就放一个 i 和一个比 i 小的数。如果放不了则说明不存在。

[Submit #5637](https://acm.hdu.edu.cn/contest/view-code?cid=1232&rid=5637&from=rank)

## 杭电多校5

### [1012 仙人掌图](https://acm.hdu.edu.cn/contest/problem?cid=1233&pid=1012)

超复杂的 DFS

对于一条边 {u,v,c}，如果 c>1，那么这条边一定在一条长度为 c-1 的链上。这条链有三种连接方式：只跟 v 的子节点连；跟 u 的另一个子节点连；跟 u 的父节点连。

对于一个节点 u，将 c 相同但是在不同子节点上的链互相连接成长度为 c-1 的链，如果和父节点连的 c 相同则考虑是否需要将一条链延伸到父节点。每次将子节点的所有链两两配对，返回当前节点与父节点的链长。答案为相同的 c 连接成长度为 c-1 的链的方案数的累乘。如果无法将所有子节点两两配对，则无法构成仙人掌图。

[Submit #11414](https://acm.hdu.edu.cn/contest/view-code?cid=1233&rid=11414)

### [1004 探索宝物](https://acm.hdu.edu.cn/contest/problem?cid=1233&pid=1004)

超复杂的推公式

令 W 为所有 w 之和，令当前手中的宝物价值为 x，如果要重新选，那么期望价值会增加 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-14.png" alt="E=\frac{\sum_{v&gt;x}w_v(v-x)}{W}-c" width="175" height="29" />，可知 E 是随 x 递减的，所以能找到一个分界点 t，当 x<=t 时一定探索，否则一定不探索。

令重新探索一次的概率 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-15.png" alt="pl=\frac{\sum_{x&lt;=t}w_x}{W}" width="112" height="28" />，期望探索次数 <span class="article-formula-scroll" tabindex="0" role="region" aria-label="数学公式，可横向滚动"><img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-16.png" alt="E_{cnt}=1+pl+pl^2+......+pl^{n-1}=\frac{1-pl^n}{1-pl}" width="350" height="28" /></span>。对于 x>t 所贡献的期望为 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-17.png" alt="E_{cnt}\frac{w_x}{W}" width="55" height="21" />。对于 x<=t 所贡献的期望为 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-18.png" alt="tpl^n-(\frac{\sum_{v&lt;x}w_v}{W})^n" width="144" height="28" />。最后答案减去期望花费的钱 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-19.png" alt="cE_{cnt}" width="42" height="17" />。

[Submit #13441](https://acm.hdu.edu.cn/contest/view-code?cid=1233&rid=13441)

## 杭电多校6

### [1001 Grand Mex](https://acm.hdu.edu.cn/contest/problem?cid=1234&pid=1001)

2-SAT

无论怎么操作，一定存在一个权值为0的节点，因此 mex 一定不为0。

对于这棵树，如果让所有的父节点都指向其中一个孩子节点，那么所有节点的权值都小于2，因此 mex 最大为2。

根据上面两条性质可知，答案 mex 只能为1或2。现在只需判断什么情况下 mex 为1。

对于当前 u 节点，令与 u 节点有关的最晚的两条边为 x 和 y。如果不存在 y 那么 x 必须不能指向 u；如果存在 y 那么不能同时满足 x 指向 u 并且 y 不指向 u。

两个条件满足其一，这是一个经典的 2-SAT 问题。根据上面两条规则建立有向边，跑一个 Tarjan 缩点，如果一条边满足与不满足两个状态在同一个 SCC 中则说明无法构造 mex 为1，否则就按 dfn 给边赋值。

[Submit #13786](https://acm.hdu.edu.cn/contest/view-code?cid=1234&rid=13786)

### [1006 Gcd Master](https://acm.hdu.edu.cn/contest/problem?cid=1234&pid=1006)

快速傅里叶变换 FFT+欧拉函数，吓哭了，我将严肃学习 gcd

公式化简 <span class="article-formula-scroll" tabindex="0" role="region" aria-label="数学公式，可横向滚动"><img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-20.png" alt="\sum_{i=1}^{n}\sum_{j=i}^{n}\sum_{k=i}^{j}gcd(i,k)gcd(j,k)C_{j}^{k}=\sum_{i=1}^{k}\sum_{k=1}^{j}\sum_{j=1}^{n}gcd(i,k)gcd(j,k)C_{j}^{k}=\sum_{i=1}^{k}gcd(i,k)\sum_{k=1}^{j}\sum_{j=1}^{n}gcd(j,k)\frac{j!}{k!(j-k)!}=\sum_{d|k}\frac{k}{d}\varphi (d)\sum_{x|k,x|j}\varphi (x)\frac{j!}{k!(j-k)!}" width="669" height="88" /></span>

令 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-21.png" alt="\sum_{d|k}\frac{k}{d}\varphi (d)=A(k)" width="158" height="26" />

原式 <span class="article-formula-scroll" tabindex="0" role="region" aria-label="数学公式，可横向滚动"><img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-22.png" alt="=\sum_{x|j,x|k}\varphi (x)A(k)\frac{j!}{k!(j-k)!}=\sum_{x|j,x|k}\varphi (x)j!\frac{A(k)}{k!}\frac{1}{(j-k)!}" width="443" height="30" /></span>

A 可以预处理，右边部分显然是一个卷积的形式，可以枚举因子 x，用 FFT 求出每个 j 的答案，最后答案累加。

[Submit #13283](https://acm.hdu.edu.cn/contest/view-code?cid=1234&rid=13283&from=rank)

## 杭电多校7

### [1009 今晚吃草莓](https://acm.hdu.edu.cn/contest/problem?cid=1235&pid=1009)

线性 DP+滑动窗口

令 `dp[i][j][k]` 表示冲刺 i 次撞墙 j 次最后停留在 k 点的最小草莓数量。

对于撞墙和移动距离为 k 的情况，可以直接暴力枚举进行状态转移。对于移动距离小于 k 的情况，草莓数量是 `[-k+1,k-1]` 区间内的最小值，需要用滑动窗口实现状态转移。

[Submit #9262](https://acm.hdu.edu.cn/contest/view-code?cid=1235&rid=9262&from=rank)

### [1011 今晚吃电脑配件](https://acm.hdu.edu.cn/contest/problem?cid=1235&pid=1011)

启发式合并

把每个点看成一个连通块，对于同一个连通块内的点，我们对这些点进行01染色。不难发现如果对同一个颜色的数值+k，另一个颜色的数值就会-k。

对于每两个有大小关联的点，我们将这两个点所在的连通块合并。对于这两个点，存在这些情况：

如果这两个点的数值都已经固定，那么这两个数之和也是确定的，这两个连通块内所有点也都固定；

如果其中一个点已经固定，那么另一个没有固定的点也要标记为固定，这两个连通块内所有点也都固定；

如果这两个点的数值都没有固定，如果这两个点不在同一个连通块内，那么就合并两个连通块，并重新计算连通块内每个数的数值并染色；

如果这两个点在同一个连通块内，并且颜色相同，那么这两个点可以同时加上一个整数，之后整个连通块的数都固定；

如果颜色不同，那么无论怎么加减，这两个数之和都是固定的。

如果两个点数值固定但之和不等于2c则说明无法构造。可以统计每个连通块的每个颜色有哪些点，暴力合并两个连通块的所有点时间复杂度是 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-23.png" alt="O(n^2)" width="49" height="21" />，用启发式合并可以将复杂度降到 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-24.png" alt="O(nlogn)" width="78" height="20" />。

[Submit #12768](https://acm.hdu.edu.cn/contest/view-code?cid=1235&rid=12768&from=rank)

## 杭电多校8

### [1003 太近就不合法了](https://acm.hdu.edu.cn/contest/problem?cid=1236&pid=1003)

线性 DP+组合数学

首先假设不考虑不选 x，对于长度为 n 的数组，令第 i 个编号位置为 `b[i]`，相邻的两个编号只差绝对值不小于 k，则 `b[i]-b[i-1]>=k`，当已经选了 m 个编号，那么中间必须要空出 `(m-1)(k-1)` 个位置，只要剩下的位置里面挑 m 个选，方案数就是 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-25.png" alt="F_{n,m}=C_{n-(m-1)(t-1)}^m" width="172" height="23" />，由递推式 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-26.png" alt="F_{i,j}=F_{i-1,j}+F_{i-j,j}" width="170" height="20" /> 线性求解。

现在考虑不选 x 的情况，考虑容斥，答案是总方法数减去选 x 的方案数。如果要选 x，左边可以选 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-27.png" alt="F_{x-k}" width="40" height="17" />，右边可以选 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-28.png" alt="F_{n-x-k+1}" width="75" height="19" />，答案就是 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-29.png" alt="F_n-F_{x-k}-F_{n-x-k+1}" width="187" height="19" />。

[Submit #12483](https://acm.hdu.edu.cn/contest/view-code?cid=1236&rid=12483&from=rank)

### [1008 分数越小还是越大越好](https://acm.hdu.edu.cn/contest/problem?cid=1236&pid=1008)

树形 DP

对于最小可能得分，如果这棵树是一条链，那么把0和1放在链的两端点，mex 和为 2n-1，否则把 0,1,2 分别放在三个端点上，mex 和为 n+1。

对于最大可能得分，对于一条长度没为 m 的链，想要这条链的贡献最大，一定是将 0 到 m-1 的所有事都放在这条链上，并且 m 一定是放在链的两端点，那么这条链的最大值就是将 m 分别放到链的两端点的答案取 max。

找一条链上一个端点的前一个端点可以换根求。

[Submit #12237](https://acm.hdu.edu.cn/contest/view-code?cid=1236&rid=12237&from=rank)

## 杭电多校9

### [1007 小乖的在益起](https://acm.hdu.edu.cn/contest/problem?cid=1237&pid=1007)

随机哈希+树状数组/线段树

一共有 k 种口味，给前 k-1 种口味赋一个随机哈希值，再给最后一种口味赋负的前 k-1 种口味的哈希值求和，这样如果每种口味的数量都相同，哈希值求和也相同。

单点修改哈希值，区间查询哈希值之和，用线段树或树状数组很容易实现。

[Submit #8438](https://acm.hdu.edu.cn/contest/view-code?cid=1237&rid=8438)

### [1010 合法括号](https://acm.hdu.edu.cn/contest/problem?cid=1237&pid=1010)

构造题

如果这个括号串是合法括号串，显然我们都知道第一个括号一定是左括号，最后一个括号一定是右括号。

对于一个右括号，他对答案的贡献为左边的左括号数量减去左边右括号的数量。如果把减去的右括号的数量单独拎出来，可以发现这是一个等差数列求和 <img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-30.png" alt="\frac{(\frac{n}{2}-1)\frac{n}{2}}{2}" width="53" height="29" />。所以现在将答案转化每个右括号左边左括号数量求和。

题目给定了一个条件，给定的字符串中 '?' 必然连续（即只存在一串连续的 '?'），那么先把整个字符串分成以 '?' 串作为分割的三部分，已知所有左括号和右括号的数量，还知道当前字符串内有多少左括号和右括号，那么也能知道这个 '?' 串内有几个左括号和右括号。

左部分和右部分的右括号他左边的左括号的数量都是确定的，中间部分右括号左边也一定有左部分左括号的数量，那么就能求出中间部分右括号对答案的总贡献。

现在核心问题转化为当前有 x 个左括号，y 个右括号，总贡献为 t，当前多出 left 个左括号，你需要构造出这个字符串。因为左括号放右边可能不合法，放左边一定合法，可以优先把左括号全放左边，但是这样会多出一些贡献，再一次看能不能把右括号放回前面。这样就能完成构造了。

核心代码

```cpp
void cal(int x, int y, int t, int left)//x个左括号,y个右括号,要有t个贡献,有left个多余的左括号
{
    t = x * y - t;//左括号全放左边多出t个贡献
    while (x || y)
    {
        if (left == 0 || y == 0)//左边没左括号了，当前只能放左括号
        {
            cout << '(';
            x--;
            left++;
        }
        else if (x == 0)//没左括号了，只能放右括号
        {
            cout << ')';
            y--;
            left--;
        }
        else if (t >= x)//当前可以放右括号
        {
            cout << ')';
            t -= x;
            y--;
            left--;
        }
        else//当前只能放左括号
        {
            cout << '(';
            x--;
            left++;
        }
    }
}
```

[Submit #6126](https://acm.hdu.edu.cn/contest/view-code?cid=1237&rid=6126&from=rank)

## 杭电多校10

### [1003 大户爱的宿舍](https://acm.hdu.edu.cn/contest/problem?cid=1238&pid=1003)

又是网络流，等我学会了再补喵~

咕咕~

### [1004 大户爱的干草堆](https://acm.hdu.edu.cn/contest/problem?cid=1238&pid=1004)

J 函数，~~不过我怎么是第一次听说 Jordan 函数啊？~~

冷知识，<img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-31.png" alt="J_k(n)=n^k\prod_{p|n}(1-\frac{1}{p^k})" width="200" height="26" />，<img class="article-formula" src="/images/posts/2026-multi-school-notes/formula-32.png" alt="gcd(a,k)^2=\sum_{d|gcd(a,k)}J_2(d)" width="237" height="25" />

只要预处理所有因子出现的位置，查询的时候枚举 k 的所有因子，计算每个因子在区间内出现次数，答案累加就完成了。

没学过 J 函数或许也有别的推法吧？

[Submit #8210](https://acm.hdu.edu.cn/contest/view-code?cid=1238&rid=8210)

---

原文作者：不怡大人。本文沿用 [CSDN 原文](https://blog.csdn.net/2503_90763816/article/details/163981922) 标注的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议。
