(function () {
  "use strict";

  const STORAGE_KEY = "deepoj-state-v2";
  const LEGACY_STORAGE_KEY = "deepoj-state-v1";
  const UI_KEY = "deepoj-ui-v2";
  const LEGACY_UI_KEY = "deepoj-ui-v1";
  const DEMO_DATA_VERSION = "2026-09-01-expanded-oj-data";

  const problems = [
    {
      id: "P1001",
      title: "A + B Problem",
      difficulty: "入门",
      tags: ["语法", "输入输出"],
      timeLimit: 1,
      memoryLimit: 128,
      source: "系统入门",
      accepted: 839,
      submitted: 1002,
      description: "给定两个整数 a 和 b，输出它们的和。",
      input: "一行两个整数 a, b。",
      output: "输出一个整数，表示 a + b。",
      constraints: "|a|, |b| <= 10^9",
      samples: [{ input: "1 2", output: "3" }],
      tests: [
        { input: "1 2", output: "3" },
        { input: "-7 19", output: "12" },
        { input: "1000000000 1000000000", output: "2000000000" }
      ]
    },
    {
      id: "P1002",
      title: "最长连续上升子序列",
      difficulty: "普及-",
      tags: ["数组", "动态规划"],
      timeLimit: 1,
      memoryLimit: 128,
      source: "训练计划 A",
      accepted: 423,
      submitted: 681,
      description: "给定长度为 n 的整数序列，求最长连续上升子序列的长度。",
      input: "第一行 n，第二行 n 个整数。",
      output: "输出最长连续上升子序列长度。",
      constraints: "1 <= n <= 100000",
      samples: [{ input: "7\n1 2 2 3 4 1 5", output: "3" }],
      tests: [
        { input: "7\n1 2 2 3 4 1 5", output: "3" },
        { input: "5\n5 4 3 2 1", output: "1" },
        { input: "6\n-1 0 3 8 9 10", output: "6" }
      ]
    },
    {
      id: "P1003",
      title: "最大子段和",
      difficulty: "普及",
      tags: ["动态规划", "经典"],
      timeLimit: 1,
      memoryLimit: 128,
      source: "训练计划 A",
      accepted: 316,
      submitted: 590,
      description: "给定 n 个整数，选择一个非空连续子段，使其元素和最大。",
      input: "第一行 n，第二行 n 个整数。",
      output: "输出最大子段和。",
      constraints: "1 <= n <= 200000，答案在 64 位整数范围内。",
      samples: [{ input: "8\n-2 1 -3 4 -1 2 1 -5", output: "6" }],
      tests: [
        { input: "8\n-2 1 -3 4 -1 2 1 -5", output: "6" },
        { input: "4\n-8 -3 -6 -2", output: "-2" },
        { input: "5\n1 2 3 4 5", output: "15" }
      ]
    },
    {
      id: "P1004",
      title: "括号序列判定",
      difficulty: "普及",
      tags: ["栈", "字符串"],
      timeLimit: 1,
      memoryLimit: 64,
      source: "数据结构",
      accepted: 275,
      submitted: 488,
      description: "判断只包含 ()[]{} 的字符串是否为合法括号序列。",
      input: "一行字符串 s。",
      output: "合法输出 YES，否则输出 NO。",
      constraints: "1 <= |s| <= 200000",
      samples: [{ input: "([]{})", output: "YES" }],
      tests: [
        { input: "([]{})", output: "YES" },
        { input: "([)]", output: "NO" },
        { input: "{{[[(())]]}}", output: "YES" }
      ]
    },
    {
      id: "P1005",
      title: "迷宫最短路",
      difficulty: "提高-",
      tags: ["BFS", "图论"],
      timeLimit: 2,
      memoryLimit: 256,
      source: "搜索专题",
      accepted: 144,
      submitted: 401,
      description: "给定 n*m 的网格，S 表示起点，T 表示终点，# 表示墙，求从 S 到 T 的最短步数。",
      input: "第一行 n m，接下来 n 行为网格。",
      output: "若可达输出最短步数，否则输出 -1。",
      constraints: "1 <= n,m <= 1000",
      samples: [{ input: "3 4\nS..#\n.#..\n...T", output: "5" }],
      tests: [
        { input: "3 4\nS..#\n.#..\n...T", output: "5" },
        { input: "2 2\nS#\n#T", output: "-1" },
        { input: "1 3\nS.T", output: "2" }
      ]
    },
    {
      id: "P1006",
      title: "区间最小值查询",
      difficulty: "提高",
      tags: ["线段树", "RMQ"],
      timeLimit: 2,
      memoryLimit: 256,
      source: "数据结构",
      accepted: 98,
      submitted: 271,
      description: "维护一个数组，支持单点修改和区间最小值查询。",
      input: "第一行 n q，第二行 n 个数；之后 q 行操作：1 x v 表示修改，2 l r 表示查询。",
      output: "对每个查询输出一行答案。",
      constraints: "1 <= n,q <= 200000",
      samples: [{ input: "5 4\n5 4 3 2 1\n2 1 5\n1 3 9\n2 2 4\n2 3 3", output: "1\n2\n9" }],
      tests: [
        { input: "5 4\n5 4 3 2 1\n2 1 5\n1 3 9\n2 2 4\n2 3 3", output: "1\n2\n9" }
      ]
    },
    ...createDemoProblems()
  ];

  function createDemoProblems() {
    return [
      ["P1007", "计数排序入门", "入门", ["排序", "计数"], "L1 算法启航", 612, 748, "给定 n 个 0 到 1000 之间的整数，请按从小到大输出。", "第一行 n，第二行 n 个整数。", "输出排序后的整数序列。", "1 <= n <= 100000", "6\n3 1 2 3 2 1", "1 1 2 2 3 3"],
      ["P1008", "前缀和区间查询", "普及-", ["前缀和", "数组"], "L1 算法启航", 588, 801, "给定数组和若干区间询问，输出每个区间的元素和。", "第一行 n q，第二行 n 个整数，接下来 q 行 l r。", "每个询问输出一行区间和。", "1 <= n,q <= 200000", "5 3\n1 2 3 4 5\n1 3\n2 5\n4 4", "6\n14\n4"],
      ["P1009", "差分数组调度", "普及", ["差分", "数组"], "L2 基础算法", 376, 643, "初始数组全为 0，多次对区间加上一个数，输出最终数组。", "第一行 n m，接下来 m 行 l r x。", "输出 n 个整数表示最终数组。", "1 <= n,m <= 200000", "5 3\n1 3 2\n2 5 1\n4 4 -2", "2 3 3 -1 1"],
      ["P1010", "二分查找位置", "普及-", ["二分", "查找"], "L2 基础算法", 519, 699, "给定有序数组和询问 x，输出第一个大于等于 x 的位置。", "第一行 n q，第二行 n 个非降整数，接下来 q 行询问。", "每个询问输出一个位置，不存在则输出 n+1。", "1 <= n,q <= 200000", "5 3\n1 3 3 7 9\n3\n4\n10", "2\n4\n6"],
      ["P1011", "切木头", "普及", ["答案二分", "贪心"], "L2 基础算法", 302, 558, "给定若干木头长度，切出至少 k 段等长木头，求最大可行长度。", "第一行 n k，第二行 n 个长度。", "输出最大长度。", "1 <= n <= 100000", "3 7\n20 15 10", "5"],
      ["P1012", "最长不重复子段", "普及", ["双指针", "哈希"], "L2 基础算法", 331, 590, "给定整数序列，求不含重复元素的最长连续子段长度。", "第一行 n，第二行 n 个整数。", "输出最长长度。", "1 <= n <= 200000", "8\n1 2 1 3 2 4 5 3", "5"],
      ["P1013", "活动安排", "普及-", ["贪心", "排序"], "L2 基础算法", 427, 602, "给定若干活动的开始和结束时间，选择最多个互不重叠的活动。", "第一行 n，接下来 n 行 s t。", "输出最多活动数。", "1 <= n <= 100000", "5\n1 3\n2 4\n3 5\n6 7\n5 6", "4"],
      ["P1014", "高精度加法", "入门", ["字符串", "高精度"], "L1 算法启航", 551, 681, "给定两个非负大整数，输出它们的和。", "两行，每行一个非负整数。", "输出和。", "整数长度不超过 10000", "123456789123456789\n987654321987654321", "1111111111111111110"],
      ["P1015", "快速幂取模", "普及", ["快速幂", "数论"], "L2 基础算法", 396, 532, "计算 a 的 b 次方对 mod 取模的结果。", "一行三个整数 a b mod。", "输出取模结果。", "0 <= b <= 10^18", "2 10 1000", "24"],
      ["P1016", "最大公约数与最小公倍数", "入门", ["数学", "GCD"], "L1 算法启航", 621, 734, "给定两个正整数，输出它们的 gcd 和 lcm。", "一行两个正整数 a b。", "输出 gcd 和 lcm。", "1 <= a,b <= 10^9", "12 18", "6 36"],
      ["P1017", "埃氏筛法", "普及-", ["筛法", "数论"], "L2 基础算法", 443, 612, "统计 1 到 n 中的质数个数。", "一行一个整数 n。", "输出质数个数。", "1 <= n <= 10000000", "20", "8"],
      ["P1018", "子集和计数", "普及", ["递归", "枚举"], "L2 基础算法", 267, 506, "给定 n 个数，统计有多少个子集的元素和等于 target。", "第一行 n target，第二行 n 个整数。", "输出方案数。", "1 <= n <= 24", "4 5\n1 2 3 4", "2"],
      ["P1019", "全排列数量", "普及-", ["递归", "排列"], "L1 算法启航", 492, 671, "给定 n，输出 1 到 n 的排列数量。", "一行一个整数 n。", "输出 n!。", "1 <= n <= 12", "4", "24"],
      ["P1020", "N 皇后计数", "提高-", ["回溯", "搜索"], "L3 进阶训练", 188, 421, "在 n*n 棋盘上放置 n 个皇后，使它们互不攻击，求方案数。", "一行一个整数 n。", "输出方案数。", "1 <= n <= 13", "4", "2"],
      ["P1021", "岛屿数量", "普及", ["DFS", "BFS", "网格"], "L3 进阶训练", 286, 504, "给定 01 网格，统计由上下左右相邻的 1 构成的岛屿数量。", "第一行 n m，接下来 n 行 01 字符串。", "输出岛屿数量。", "1 <= n,m <= 1000", "3 4\n1100\n0101\n0011", "2"],
      ["P1022", "课程先修顺序", "普及+", ["拓扑排序", "图论"], "L3 进阶训练", 212, 391, "给定课程依赖关系，输出一种合法学习顺序。", "第一行 n m，接下来 m 行 a b 表示 a 先于 b。", "输出任意一种拓扑序。", "1 <= n,m <= 200000", "3 2\n1 2\n2 3", "1 2 3"],
      ["P1023", "单源最短路", "提高-", ["Dijkstra", "图论"], "L3 进阶训练", 176, 382, "给定正权图和起点，求起点到每个点的最短距离。", "第一行 n m s，接下来 m 行 u v w。", "输出 n 个最短距离。", "1 <= n,m <= 200000", "4 4 1\n1 2 2\n1 3 5\n2 3 1\n3 4 3", "0 2 3 6"],
      ["P1024", "并查集连通性", "普及", ["并查集", "数据结构"], "L3 进阶训练", 354, 522, "维护若干集合，支持合并和连通性查询。", "第一行 n q，接下来 q 行 op x y。", "对每个查询输出 YES 或 NO。", "1 <= n,q <= 200000", "5 4\n1 1 2\n1 3 4\n2 1 3\n2 3 4", "NO\nYES"],
      ["P1025", "最小生成树", "提高-", ["Kruskal", "并查集"], "L3 进阶训练", 151, 318, "给定无向带权连通图，求最小生成树权值和。", "第一行 n m，接下来 m 行 u v w。", "输出最小生成树总权值。", "1 <= n,m <= 200000", "4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 10\n2 4 4", "6"],
      ["P1026", "树的直径", "普及+", ["树", "DFS"], "L3 进阶训练", 241, 406, "给定一棵树，求树上任意两点之间的最大边数。", "第一行 n，接下来 n-1 行边。", "输出树的直径。", "1 <= n <= 200000", "5\n1 2\n2 3\n3 4\n2 5", "3"],
      ["P1027", "最近公共祖先", "提高", ["LCA", "树"], "L4 高阶训练", 104, 286, "给定有根树和若干点对查询，求每对点的最近公共祖先。", "第一行 n q，接下来 n-1 行边，再接 q 行查询。", "每个查询输出一行答案。", "1 <= n,q <= 200000", "5 3\n1 2\n1 3\n2 4\n2 5\n4 5\n4 3\n2 3", "2\n1\n1"],
      ["P1028", "0/1 背包", "普及+", ["动态规划", "背包"], "L3 进阶训练", 283, 519, "有 n 件物品和容量为 W 的背包，每件物品最多选择一次，求最大价值。", "第一行 n W，接下来 n 行 w v。", "输出最大价值。", "1 <= n <= 1000", "4 7\n3 4\n4 5\n2 3\n5 7", "9"],
      ["P1029", "数字三角形", "普及", ["动态规划", "路径"], "L2 基础算法", 438, 615, "从数字三角形顶部走到底部，每步只能到下一行相邻位置，求最大路径和。", "第一行 n，接下来 n 行数字。", "输出最大路径和。", "1 <= n <= 1000", "5\n7\n3 8\n8 1 0\n2 7 4 4\n4 5 2 6 5", "30"],
      ["P1030", "石子合并", "提高", ["区间DP", "动态规划"], "L4 高阶训练", 89, 244, "一排石子每次合并相邻两堆，代价为两堆石子总数，求最小总代价。", "第一行 n，第二行 n 堆石子数量。", "输出最小总代价。", "1 <= n <= 500", "4\n4 5 9 4", "43"],
      ["P1031", "旅行计划", "提高", ["状压DP", "图论"], "L4 高阶训练", 73, 216, "给定城市间距离，从 1 号城市出发访问所有城市后回到 1，求最短路程。", "第一行 n，接下来 n 行距离矩阵。", "输出最短路程。", "1 <= n <= 18", "4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0", "80"],
      ["P1032", "逆序对统计", "提高-", ["树状数组", "离散化"], "L4 高阶训练", 165, 334, "统计序列中满足 i<j 且 a[i]>a[j] 的数对数量。", "第一行 n，第二行 n 个整数。", "输出逆序对数量。", "1 <= n <= 200000", "5\n5 4 2 6 3", "6"],
      ["P1033", "区间和维护", "提高", ["线段树", "懒标记"], "L4 高阶训练", 97, 281, "维护数组，支持区间加法和区间和查询。", "第一行 n q，第二行 n 个数，接下来 q 行操作。", "每个查询输出一行答案。", "1 <= n,q <= 200000", "5 3\n1 2 3 4 5\n2 1 5\n1 2 4 3\n2 3 5", "15\n21"],
      ["P1034", "字符串匹配", "普及+", ["KMP", "字符串"], "L4 高阶训练", 211, 407, "给定文本串和模式串，输出模式串第一次出现的位置。", "第一行文本串，第二行模式串。", "若不存在输出 -1，否则输出 1-based 位置。", "字符串长度不超过 1000000", "ababcabcacbab\nabcac", "6"],
      ["P1035", "前缀统计", "普及+", ["Trie", "字符串"], "L4 高阶训练", 184, 356, "给定若干单词，回答每个前缀被多少个单词包含。", "第一行 n q，接下来 n 行单词，再接 q 行前缀。", "每个询问输出一行数量。", "总字符数不超过 1000000", "3 3\napple\napp\napply\nap\napp\nb", "3\n3\n0"],
      ["P1036", "滑动窗口最大值", "提高-", ["单调队列", "队列"], "L3 进阶训练", 236, 441, "给定序列和窗口长度 k，输出每个连续窗口的最大值。", "第一行 n k，第二行 n 个整数。", "输出 n-k+1 个最大值。", "1 <= k <= n <= 200000", "8 3\n1 3 -1 -3 5 3 6 7", "3 3 5 5 6 7"],
      ["P1037", "左侧最近更小值", "普及+", ["单调栈", "栈"], "L3 进阶训练", 247, 428, "对每个位置，求它左侧最近且数值更小的位置编号。", "第一行 n，第二行 n 个整数。", "输出 n 个位置，不存在输出 0。", "1 <= n <= 200000", "5\n2 1 4 3 5", "0 0 2 2 4"],
      ["P1038", "扩展欧几里得", "提高-", ["数论", "扩展欧几里得"], "L4 高阶训练", 126, 301, "给定 a,b，求 gcd(a,b) 以及一组整数 x,y，使 ax+by=gcd(a,b)。", "一行两个整数 a b。", "输出 gcd x y。", "1 <= a,b <= 10^18", "30 18", "6 -1 2"],
      ["P1039", "组合数取模", "提高-", ["组合数学", "数论"], "L4 高阶训练", 149, 318, "计算 C(n,k) 对 mod 取模的结果。", "一行 n k mod。", "输出答案。", "0 <= k <= n <= 1000000", "5 2 1000000007", "10"],
      ["P1040", "牛棚排队", "普及-", ["模拟", "排序"], "USACO Bronze", 335, 512, "给定若干牛的到达时间和处理时间，模拟排队并求最后完成时间。", "第一行 n，接下来 n 行到达时间和处理时间。", "输出最后完成时间。", "1 <= n <= 100000", "3\n1 4\n2 2\n8 1", "9"],
      ["P1041", "牧场最短路径", "提高-", ["最短路", "USACO"], "USACO Silver", 118, 276, "牧场之间由道路连接，求从起点到终点的最短距离。", "第一行 n m s t，接下来 m 行 u v w。", "输出最短距离。", "1 <= n,m <= 200000", "4 4 1 4\n1 2 3\n2 4 4\n1 3 10\n3 4 1", "7"],
      ["P1042", "公交换乘", "普及+", ["模拟", "队列"], "CSP-J 模拟", 207, 389, "给定乘车记录和优惠券有效期，求总花费最少需要支付多少。", "第一行 n，接下来 n 行 price time。", "输出最小支付金额。", "1 <= n <= 100000", "4\n10 1\n8 10\n6 20\n7 60", "18"],
      ["P1043", "二维前缀和", "普及", ["二维前缀和", "矩阵"], "L2 基础算法", 301, 489, "给定矩阵和子矩形询问，输出每个子矩形元素和。", "第一行 n m q，接下来 n 行矩阵，再接 q 行 x1 y1 x2 y2。", "每个询问输出一行答案。", "1 <= n,m <= 1000", "2 3 2\n1 2 3\n4 5 6\n1 1 2 2\n1 2 2 3", "12\n16"],
      ["P1044", "矩阵涂色", "普及+", ["二维差分", "矩阵"], "L3 进阶训练", 174, 339, "初始矩阵全 0，多次对子矩形加值，输出最终矩阵。", "第一行 n m q，接下来 q 行 x1 y1 x2 y2 v。", "输出最终矩阵。", "1 <= n,m <= 1000", "2 3 2\n1 1 2 2 1\n2 2 2 3 2", "1 1 0\n1 3 2"],
      ["P1045", "字符串去重计数", "入门", ["哈希", "字符串"], "L1 算法启航", 508, 650, "给定 n 个字符串，统计不同字符串数量。", "第一行 n，接下来 n 行字符串。", "输出不同字符串数量。", "总字符数不超过 200000", "5\naa\nbb\naa\ncc\nbb", "3"],
      ["P1046", "坐标离散化", "普及", ["离散化", "排序"], "L2 基础算法", 259, 422, "把序列中的数替换为其在所有不同数中的排名。", "第一行 n，第二行 n 个整数。", "输出离散化后的排名。", "1 <= n <= 200000", "5\n100 20 100 5 20", "3 2 3 1 2"],
      ["P1047", "合并果子", "普及+", ["堆", "贪心"], "L3 进阶训练", 293, 468, "每次合并两堆果子，代价为两堆重量之和，求最小总代价。", "第一行 n，第二行 n 个重量。", "输出最小总代价。", "1 <= n <= 200000", "4\n1 2 9 4", "22"],
      ["P1048", "任务依赖最大收益", "提高", ["拓扑DP", "动态规划"], "L4 高阶训练", 82, 205, "给定有向无环图和点权，求一条依赖链上的最大收益。", "第一行 n m，第二行 n 个点权，接下来 m 行 u v。", "输出最大收益。", "1 <= n,m <= 200000", "4 3\n3 2 5 4\n1 2\n1 3\n3 4", "12"]
    ].map(([id, title, difficulty, tags, source, accepted, submitted, description, input, output, constraints, sampleInput, sampleOutput]) => ({
      id,
      title,
      difficulty,
      tags,
      timeLimit: difficulty === "提高" ? 2 : 1,
      memoryLimit: difficulty.includes("提高") ? 256 : 128,
      source,
      accepted,
      submitted,
      description,
      input,
      output,
      constraints,
      samples: [{ input: sampleInput, output: sampleOutput }],
      tests: [{ input: sampleInput, output: sampleOutput }]
    }));
  }

  const contests = [
    {
      id: "C101",
      title: "新生入门训练赛",
      phase: "报名中",
      startsAt: "2026-09-02 19:00",
      duration: "120 分钟",
      problemIds: ["P1001", "P1007", "P1014", "P1016"],
      rule: "OI 赛制，按测试点得分汇总。"
    },
    {
      id: "C102",
      title: "GESP 3-4 级模拟测评",
      phase: "报名中",
      startsAt: "2026-09-03 20:00",
      duration: "90 分钟",
      problemIds: ["P1001", "P1008", "P1010", "P1045"],
      rule: "等级测评风格，重点考察语法、数组、字符串和基础算法。"
    },
    {
      id: "C103",
      title: "L1 阶段结课测评",
      phase: "未开始",
      startsAt: "2026-09-05 14:00",
      duration: "120 分钟",
      problemIds: ["P1001", "P1007", "P1008", "P1013", "P1019"],
      rule: "按题目得分统计，赛后生成入门阶段诊断。"
    },
    {
      id: "C104",
      title: "动态规划周赛",
      phase: "未开始",
      startsAt: "2026-09-06 14:30",
      duration: "180 分钟",
      problemIds: ["P1002", "P1003", "P1028", "P1029", "P1030"],
      rule: "ACM 赛制，按通过题数与罚时排名。"
    },
    {
      id: "C105",
      title: "CSP-J 基础算法周赛",
      phase: "未开始",
      startsAt: "2026-09-09 19:30",
      duration: "150 分钟",
      problemIds: ["P1008", "P1009", "P1011", "P1012", "P1021"],
      rule: "OI 赛制，重点看复杂度选择和边界处理。"
    },
    {
      id: "C106",
      title: "搜索与图论专题赛",
      phase: "未开始",
      startsAt: "2026-09-13 15:00",
      duration: "180 分钟",
      problemIds: ["P1005", "P1020", "P1021", "P1022", "P1023"],
      rule: "专题赛，赛后统一复盘搜索状态设计和图遍历。"
    },
    {
      id: "C107",
      title: "数据结构提高赛",
      phase: "未开始",
      startsAt: "2026-09-16 19:30",
      duration: "180 分钟",
      problemIds: ["P1004", "P1006", "P1032", "P1033", "P1036", "P1037"],
      rule: "覆盖栈、队列、树状数组、线段树和单调结构。"
    },
    {
      id: "C108",
      title: "USACO Bronze 英文题面训练",
      phase: "未开始",
      startsAt: "2026-09-20 09:30",
      duration: "150 分钟",
      problemIds: ["P1010", "P1013", "P1040", "P1042", "P1045"],
      rule: "英文题面训练，重视读题建模和模拟实现。"
    },
    {
      id: "C109",
      title: "USACO Silver 挑战赛",
      phase: "未开始",
      startsAt: "2026-09-27 09:30",
      duration: "240 分钟",
      problemIds: ["P1023", "P1024", "P1028", "P1032", "P1036", "P1041"],
      rule: "Silver 风格，按通过题数、罚时和最后提交时间排名。"
    },
    {
      id: "C110",
      title: "CSP-J 复赛全真模拟 1",
      phase: "未开始",
      startsAt: "2026-10-01 14:00",
      duration: "240 分钟",
      problemIds: ["P1011", "P1021", "P1028", "P1036"],
      rule: "四题全真模拟，含赛后题解课和个人错题表。"
    },
    {
      id: "C111",
      title: "CSP-S 基础综合赛",
      phase: "未开始",
      startsAt: "2026-10-04 14:00",
      duration: "240 分钟",
      problemIds: ["P1023", "P1027", "P1030", "P1031", "P1033"],
      rule: "面向 CSP-S 入门，强调综合题拆解和复杂度优化。"
    },
    {
      id: "C112",
      title: "L4 高阶算法月赛",
      phase: "未开始",
      startsAt: "2026-10-11 14:00",
      duration: "300 分钟",
      problemIds: ["P1027", "P1030", "P1031", "P1033", "P1038", "P1048"],
      rule: "高阶班月度检验，题目覆盖树、DP、数论和综合设计。"
    },
    {
      id: "C098",
      title: "八月零基础阶段测评",
      phase: "已结束",
      startsAt: "2026-08-10 19:00",
      duration: "100 分钟",
      problemIds: ["P1001", "P1007", "P1014", "P1016"],
      rule: "入门阶段测评，赛后分层进入 L1/L2。"
    },
    {
      id: "C099",
      title: "暑期集训模拟赛 3",
      phase: "已结束",
      startsAt: "2026-08-18 19:00",
      duration: "150 分钟",
      problemIds: ["P1001", "P1003", "P1005", "P1006", "P1024"],
      rule: "封榜后公布最终排名。"
    },
    {
      id: "C100",
      title: "CSP-J 暑期综合诊断",
      phase: "已结束",
      startsAt: "2026-08-25 14:00",
      duration: "240 分钟",
      problemIds: ["P1008", "P1011", "P1021", "P1028", "P1043"],
      rule: "用于暑期结课诊断，生成下一阶段训练建议。"
    },
    {
      id: "C102B",
      title: "动态规划周赛",
      phase: "已结束",
      startsAt: "2026-08-30 14:30",
      duration: "180 分钟",
      problemIds: ["P1002", "P1003", "P1028", "P1029"],
      rule: "ACM 赛制，按通过题数与罚时排名。"
    }
  ];

  const trainingSets = [
    {
      id: "T01",
      title: "L1 语法与输入输出",
      summary: "适合刚开始使用 OJ 的同学，重点练习输入解析、输出格式、简单数学和字符串处理。",
      level: "入门",
      estimated: "1-2 天",
      problemIds: ["P1001", "P1014", "P1016", "P1045"]
    },
    {
      id: "T02",
      title: "数组、排序与基础模拟",
      summary: "覆盖数组存储、计数排序、基础排序、排队模拟和输出格式。",
      level: "入门/普及-",
      estimated: "2 天",
      problemIds: ["P1007", "P1013", "P1040", "P1046"]
    },
    {
      id: "T03",
      title: "前缀和与差分入门",
      summary: "从一维前缀和过渡到差分数组，建立区间问题的预处理意识。",
      level: "普及",
      estimated: "2-3 天",
      problemIds: ["P1008", "P1009", "P1043", "P1044"]
    },
    {
      id: "T04",
      title: "二分与双指针",
      summary: "训练通过数据范围判断是否需要二分、答案二分或双指针优化。",
      level: "普及",
      estimated: "3 天",
      problemIds: ["P1010", "P1011", "P1012"]
    },
    {
      id: "T05",
      title: "STL、栈和队列",
      summary: "用括号匹配、单调栈、单调队列和滑动窗口强化数据结构使用。",
      level: "普及+",
      estimated: "3 天",
      problemIds: ["P1004", "P1036", "P1037"]
    },
    {
      id: "T06",
      title: "递归、枚举与回溯",
      summary: "从子集、排列到 N 皇后，训练搜索状态、回溯和剪枝意识。",
      level: "普及/提高-",
      estimated: "4 天",
      problemIds: ["P1018", "P1019", "P1020"]
    },
    {
      id: "T07",
      title: "搜索与网格图",
      summary: "通过迷宫和岛屿问题理解 DFS/BFS、访问标记和最短路层次扩展。",
      level: "普及/提高-",
      estimated: "3 天",
      problemIds: ["P1005", "P1021"]
    },
    {
      id: "T08",
      title: "线性 DP 与经典 DP",
      summary: "从连续状态开始建立动态规划直觉，覆盖最大子段和、数字三角形和背包。",
      level: "普及+",
      estimated: "4 天",
      problemIds: ["P1002", "P1003", "P1028", "P1029"]
    },
    {
      id: "T09",
      title: "图论基础专题",
      summary: "覆盖拓扑排序、最短路、并查集和最小生成树，适合 CSP-J 复赛提升。",
      level: "提高-",
      estimated: "5 天",
      problemIds: ["P1022", "P1023", "P1024", "P1025"]
    },
    {
      id: "T10",
      title: "树与树上问题",
      summary: "从树的遍历、直径到最近公共祖先，为高阶图论和树形 DP 做准备。",
      level: "提高",
      estimated: "5 天",
      problemIds: ["P1026", "P1027", "P1048"]
    },
    {
      id: "T11",
      title: "数据结构核心练习",
      summary: "围绕区间查询、线段树、树状数组和单调结构做集中训练。",
      level: "提高",
      estimated: "5 天",
      problemIds: ["P1006", "P1032", "P1033", "P1036", "P1037"]
    },
    {
      id: "T12",
      title: "字符串算法专题",
      summary: "从字符串统计、括号匹配到 KMP 和 Trie，建立字符串题常用工具箱。",
      level: "普及+",
      estimated: "4 天",
      problemIds: ["P1004", "P1034", "P1035", "P1045"]
    },
    {
      id: "T13",
      title: "数论与组合数学",
      summary: "覆盖 gcd、筛法、快速幂、扩展欧几里得和组合数取模。",
      level: "提高-",
      estimated: "4 天",
      problemIds: ["P1015", "P1016", "P1017", "P1038", "P1039"]
    },
    {
      id: "T14",
      title: "CSP-J 复赛模拟题单",
      summary: "按 CSP-J 复赛结构安排四题训练：模拟、搜索、DP、数据结构。",
      level: "CSP-J",
      estimated: "1 周",
      problemIds: ["P1011", "P1021", "P1028", "P1036"]
    },
    {
      id: "T15",
      title: "GESP 3-4 级冲刺",
      summary: "围绕语法、数组、字符串、排序和基础数学做等级测评冲刺。",
      level: "GESP",
      estimated: "3 天",
      problemIds: ["P1001", "P1007", "P1008", "P1010", "P1014", "P1016"]
    },
    {
      id: "T16",
      title: "GESP 5-6 级冲刺",
      summary: "加入二分、前缀和、差分、搜索、DP 和基础数据结构。",
      level: "GESP",
      estimated: "1 周",
      problemIds: ["P1002", "P1003", "P1004", "P1009", "P1012", "P1021", "P1028"]
    },
    {
      id: "T17",
      title: "USACO Bronze 训练",
      summary: "训练英文题面下的模拟、排序、贪心和基础数据处理。",
      level: "USACO Bronze",
      estimated: "1 周",
      problemIds: ["P1010", "P1013", "P1040", "P1042", "P1045", "P1046"]
    },
    {
      id: "T18",
      title: "USACO Silver 训练",
      summary: "强化图论、并查集、背包、树状数组、单调队列和最短路。",
      level: "USACO Silver",
      estimated: "2 周",
      problemIds: ["P1023", "P1024", "P1028", "P1032", "P1036", "P1041"]
    },
    {
      id: "T19",
      title: "CSP-S / Gold 高阶综合",
      summary: "面向高阶班，覆盖区间 DP、状压 DP、线段树、LCA、数论和拓扑 DP。",
      level: "提高",
      estimated: "2-3 周",
      problemIds: ["P1027", "P1030", "P1031", "P1033", "P1038", "P1039", "P1048"]
    },
    {
      id: "T20",
      title: "赛前错题回炉题单",
      summary: "把学生常见 WA/TLE/边界错误集中起来，适合赛前一周做查漏补缺。",
      level: "复盘",
      estimated: "3-5 天",
      problemIds: ["P1008", "P1011", "P1021", "P1028", "P1032", "P1036", "P1043"]
    }
  ];

  const problemInsights = {
    P1001: {
      hints: ["按空白符切分输入即可，不需要关心换行位置。", "注意整数范围相加后仍要用可以表示 2e9 的类型。"],
      solution: "读入两个数后直接输出和。JavaScript 使用 Number 足够覆盖本题范围。"
    },
    P1002: {
      hints: ["只要求连续子序列，不需要枚举所有子序列。", "维护当前连续上升段长度，遇到不递增就重置为 1。"],
      solution: "从左到右扫描数组，若 a[i] > a[i-1] 则当前长度加一，否则重置，过程中维护最大值。"
    },
    P1003: {
      hints: ["设 cur 表示以当前位置结尾的最大子段和。", "如果前面的和已经是负贡献，就从当前元素重新开始。"],
      solution: "Kadane 算法：cur = max(a[i], cur + a[i])，答案为所有 cur 的最大值。"
    },
    P1004: {
      hints: ["左括号入栈，右括号检查栈顶。", "最后栈必须为空。"],
      solution: "用栈保存尚未匹配的左括号，扫描到右括号时检查类型是否匹配。"
    },
    P1005: {
      hints: ["网格边权相同，最短步数用 BFS。", "入队时就标记距离，避免重复入队。"],
      solution: "从 S 开始 BFS，四方向扩展非墙且未访问的格子，到达 T 时距离就是最短路。"
    },
    P1006: {
      hints: ["朴素查询会在大数据下超时。", "线段树每个节点维护区间最小值，单点修改后回溯更新。"],
      solution: "建立线段树支持 point update 和 range query，每次操作复杂度 O(log n)。"
    }
  };

  let coachProfile = {
    name: "邹佳乐",
    brand: "邹佳乐信息学竞赛训练营",
    title: "信息学奥赛 / CSP-J/S / GESP / USACO 教练",
    photo: "assets/coach-photo.jpeg",
    phone: "15707386646",
    location: "线上授课 / 成都线下",
    education: "电子科技大学研究生",
    headline: "从算法思维、代码实现到赛前实战的系统训练",
    summary: "NOIP 2019 提高组全国一等奖，电子科技大学计算机方向研究生，长期从事信息学竞赛、算法与编程教学，熟悉 C++、CSP-J/S、GESP、USACO 等竞赛体系。",
    intro: "我的课程强调结构化解题、渐进式优化和高质量代码实现。训练不是简单刷题，而是围绕读题建模、基础方案、复杂度分析、调试复盘和赛前模拟建立可迁移的竞赛能力。",
    contactNote: "适合小学高年级、初中、高中学生，支持零基础启蒙、CSP-J/S 提升、GESP 等级考试和 USACO 分层训练。"
  };

  let coachMetrics = [
    { value: "NOIP", label: "提高组全国一等奖", tone: "problem" },
    { value: "7 项", label: "国家级学科竞赛奖项", tone: "contest" },
    { value: "数百名", label: "GESP 等级测试通过", tone: "accept" },
    { value: "几十项", label: "CSP-J/S 学员奖项", tone: "status" }
  ];

  let coachHighlights = [
    {
      title: "竞赛实战经历",
      meta: "NOIP 2019 提高组全国一等奖",
      body: "亲历信息学竞赛从基础学习、专题训练到正式比赛的完整过程，理解学生在不同阶段会遇到的真实困难。"
    },
    {
      title: "一线教学经验",
      meta: "CSP-J/S · GESP · USACO",
      body: "长期从事信息学竞赛和算法教学，能够根据年龄、基础和目标拆分个性化训练路线。"
    },
    {
      title: "算法与科研背景",
      meta: "电子科技大学研究生",
      body: "本科综合排名前 5%，有 ACM Multimedia、ICASSP、IEEE SPL、ICLR 等科研经历，重视数学建模和复杂问题分析。"
    }
  ];

  let competitionAwards = [
    "NOIP 2019 提高组全国一等奖",
    "蓝桥杯 C/C++ 程序设计全国二等奖",
    "中国大学生计算机设计大赛全国二等奖",
    "全国大学生算法设计与编程挑战赛全国三等奖",
    "中国高校计算机大赛微信小程序应用开发赛全国三等奖",
    "蓝桥杯 Python 程序设计全国三等奖"
  ];

  let studentStages = [
    {
      phase: "01",
      title: "零基础启蒙",
      duration: "8-12 周",
      target: "建立 C++ 基础语法、输入输出、分支循环、数组、字符串和函数能力。",
      topics: ["C++ 语法", "循环数组", "函数递归", "STL 入门"],
      gate: "能独立完成 40-60 道入门题，代码格式稳定，能解释自己的思路。"
    },
    {
      phase: "02",
      title: "算法入门",
      duration: "10-16 周",
      target: "从语法使用过渡到算法思维，掌握枚举、模拟、排序、二分、前缀和、贪心。",
      topics: ["枚举模拟", "排序二分", "前缀和", "贪心"],
      gate: "能在限时环境完成 CSP-J 前两题，并形成错题复盘习惯。"
    },
    {
      phase: "03",
      title: "CSP-J 提升",
      duration: "12-20 周",
      target: "系统训练搜索、基础动态规划、基础图论和综合题读题建模。",
      topics: ["搜索", "基础 DP", "图论入门", "真题训练"],
      gate: "能稳定处理 CSP-J 常见综合题，完成阶段模拟赛和专题复盘。"
    },
    {
      phase: "04",
      title: "CSP-S / USACO",
      duration: "长期训练",
      target: "进入进阶 DP、图论、数据结构、数学算法、字符串和综合题训练。",
      topics: ["线段树", "最短路", "进阶 DP", "USACO Silver/Gold"],
      gate: "能围绕数据范围设计复杂度，形成从可行解到优化解的完整推导。"
    }
  ];

  let teachingStats = [
    { label: "本期在读学员", value: "42", note: "零基础 12 · CSP-J 18 · CSP-S 9 · USACO 3" },
    { label: "本周作业提交", value: "386", note: "计划完成率 82%，重点跟进 7 人" },
    { label: "本周 AC 题数", value: "214", note: "语法、搜索、DP 三类题增长明显" },
    { label: "待讲评错题", value: "28", note: "集中在边界处理、递归搜索和状态转移" }
  ];

  let studentSegments = [
    { label: "零基础", count: 12, percent: 29 },
    { label: "CSP-J", count: 18, percent: 43 },
    { label: "CSP-S", count: 9, percent: 21 },
    { label: "USACO", count: 3, percent: 7 }
  ];

  let weeklySchedule = [
    { day: "周二", time: "19:30-21:00", group: "CSP-J 基础班", task: "枚举与模拟专题讲评，布置 6 题训练" },
    { day: "周三", time: "20:00-21:30", group: "零基础启蒙班", task: "循环、数组和调试训练，完成课堂自测" },
    { day: "周五", time: "19:30-21:30", group: "CSP-S 提高班", task: "动态规划状态设计，限时训练 3 题" },
    { day: "周日", time: "14:00-17:00", group: "综合模拟", task: "CSP-J/S 分层模拟赛，赛后生成错题任务" }
  ];

  let coursePrograms = [
    {
      title: "L1 算法启航班",
      fit: "数学基础较好，编程零基础或少量基础",
      goal: "掌握 C++ 基础，能独立完成基础算法题。",
      service: "16次 × 120分钟 · GESP 3-4级 / USACO Bronze入门"
    },
    {
      title: "L2 算法竞赛基础班",
      fit: "已掌握 C++ 基础语法",
      goal: "掌握竞赛常用基础算法，建立完整解题思路。",
      service: "16次 × 120分钟 · GESP 5-6级 / CSP-J / USACO Bronze"
    },
    {
      title: "L3 CSP-J / USACO Silver 进阶班",
      fit: "已具备基础算法能力，有一定刷题量",
      goal: "能独立解决中等算法题，掌握搜索、DP、图论等。",
      service: "20次 × 120分钟 · CSP-J复赛 / USACO Silver"
    },
    {
      title: "L4 CSP-S / USACO Gold 高阶班",
      fit: "CSP-J 较强 / USACO Silver 水平",
      goal: "建立高阶算法体系和综合题能力。",
      service: "24次 × 120分钟 · CSP-S / USACO Gold / NOIP方向"
    }
  ];

  let courseLadder = {
    tagline: "什么基础的学生 → 上多少课 → 核心学什么 → 学完达到什么能力 → 对应什么竞赛/目标层级。",
    principle: "不要求一步想到正解：先建立可行解，再分析复杂度、寻找瓶颈、逐步优化。",
    transfer: "发挥数学优势，完成“数学思维 → 程序表达 → 算法建模 → 竞赛解题”的能力迁移。",
    pathway: [
      "AMC / 数学优势生",
      "L1 编程与算法启航",
      "L2 算法竞赛基础",
      "L3 CSP-J / USACO Silver",
      "L4 CSP-S / USACO Gold",
      "NOIP / 高阶竞赛"
    ],
    packages: [
      {
        level: "L1",
        name: "算法启航班",
        title: "L1 算法启航班",
        fit: "数学基础较好；编程零基础或仅有 Scratch/Python 基础",
        lessons: "16次 × 120分钟",
        position: "数学优势 → 转化为算法竞赛能力",
        core: "C++基础、条件循环、数组字符串、函数、STL、枚举、模拟、排序、前缀和、二分、递归与搜索初步",
        ability: "能独立阅读基础算法题、完成基础建模并使用 C++ 编写完整程序；建立基本复杂度意识。",
        goal: "GESP 3-4级 / USACO Bronze入门；具备进入 CSP-J 系统训练的基础。",
        topics: [
          "C++程序结构与输入输出",
          "变量、运算与数学表达式",
          "条件判断与分类讨论",
          "循环与枚举思想",
          "数组与信息存储",
          "字符串基础",
          "函数与模块化思维",
          "STL基础应用",
          "排序与比较思想",
          "模拟算法",
          "枚举与优化",
          "前缀和思想",
          "二分思想",
          "递归与搜索初步",
          "综合算法训练",
          "模拟测试 + 能力评估"
        ]
      },
      {
        level: "L2",
        name: "算法竞赛基础班",
        title: "L2 算法竞赛基础班",
        fit: "已掌握 C++ 基础语法，能够独立完成简单程序",
        lessons: "16次 × 120分钟",
        position: "从“会写程序”升级到“会做算法题”",
        core: "复杂度、枚举优化、排序、前缀和与差分、二分、双指针、贪心、DFS/BFS、基础DP、基础图论",
        ability: "能根据数据范围选择基础算法，独立完成基础至中等题目。",
        goal: "GESP 5-6级 / CSP-J / USACO Bronze；优秀学生衔接 USACO Silver / CSP-J 高分方向。",
        topics: [
          "时间复杂度与数据范围",
          "枚举与剪枝",
          "模拟与综合实现",
          "排序与自定义排序",
          "前缀和与差分",
          "二分查找与答案二分",
          "双指针思想",
          "贪心基础",
          "递归与回溯",
          "DFS 深度优先搜索",
          "BFS 广度优先搜索",
          "栈、队列与 STL",
          "动态规划入门",
          "图论基础",
          "CSP / USACO 真题训练",
          "模拟赛 + 个性化诊断"
        ]
      },
      {
        level: "L3",
        name: "CSP-J / USACO Silver 进阶班",
        title: "L3 CSP-J / USACO Silver 进阶班",
        fit: "已具备基础算法能力；有 CSP-J / GESP 高等级或同等基础",
        lessons: "20次 × 120分钟",
        position: "核心竞赛产品，正式冲击竞赛成绩",
        core: "搜索与剪枝、贪心、二分答案、动态规划、背包、图论、最短路、并查集、树、基础数据结构、真题综合训练",
        ability: "形成读题、拆解、朴素解、复杂度分析、找瓶颈、优化算法的完整流程。",
        goal: "CSP-J 复赛及高分方向 / USACO Silver；为 CSP-S 做准备。",
        topics: [
          "复杂度分析与算法选择",
          "高阶模拟与枚举优化",
          "前缀和 / 差分综合",
          "二分答案",
          "贪心算法",
          "DFS 综合",
          "BFS 综合",
          "搜索剪枝",
          "动态规划思想",
          "线性 DP",
          "背包 DP",
          "区间与状态 DP 初步",
          "图的存储与遍历",
          "最短路",
          "并查集",
          "树基础",
          "基础数据结构",
          "综合算法题",
          "历年真题训练",
          "全真模拟 + 复盘"
        ]
      },
      {
        level: "L4",
        name: "CSP-S / USACO Gold 高阶班",
        title: "L4 CSP-S / USACO Gold 高阶班",
        fit: "CSP-J 较强、USACO Silver 或同等算法基础",
        lessons: "24次 × 120分钟",
        position: "高阶竞赛班，体现综合算法培养能力",
        core: "高阶DP、树形DP、状压DP、图论进阶、树与树上问题、树状数组、线段树、字符串、数论、组合数学、综合算法与真题",
        ability: "能够处理多知识点结合的综合算法题；面对陌生问题能够自主建模、分析瓶颈并逐步优化。",
        goal: "CSP-S / USACO Gold；进一步衔接 NOIP 及更高阶信息学竞赛。",
        topics: [
          "高阶复杂度分析",
          "搜索与高级剪枝",
          "贪心综合",
          "动态规划方法论",
          "背包 DP 进阶",
          "区间 DP",
          "树形 DP",
          "状态压缩 DP",
          "DP 优化思想",
          "图论体系",
          "最短路进阶",
          "最小生成树",
          "拓扑排序",
          "并查集进阶",
          "树与树上问题",
          "树状数组",
          "线段树",
          "字符串算法",
          "数论基础",
          "组合数学",
          "综合算法设计",
          "USACO / CSP 高阶真题",
          "限时模拟赛",
          "竞赛复盘与个性化提升"
        ]
      }
    ]
  };

  let parentFaq = [
    {
      question: "孩子零基础可以开始吗？",
      answer: "可以。零基础阶段会从 C++ 语法、输入输出和简单逻辑开始，先保证孩子能写出稳定代码，再进入算法专题。"
    },
    {
      question: "如何判断适合 CSP-J 还是 CSP-S？",
      answer: "主要看语法熟练度、基础算法覆盖、限时读题能力和代码调试能力。站内会通过题单、提交记录和阶段测评给出判断。"
    },
    {
      question: "平时如何跟踪学习效果？",
      answer: "通过 OJ 提交、AC 率、错题标签、作业完成度和阶段模拟成绩跟踪，每周安排需要讲评和补弱的题目。"
    }
  ];

  let studentTrackers = [
    { name: "L 同学", grade: "初二", stage: "CSP-J 提升", progress: 78, focus: "搜索剪枝、边界处理", next: "完成搜索专题 T04，周日模拟复盘" },
    { name: "W 同学", grade: "五年级", stage: "零基础启蒙", progress: 46, focus: "循环、数组、调试习惯", next: "补齐数组基础题 8 道，课堂检查代码格式" },
    { name: "Z 同学", grade: "高一", stage: "CSP-S / USACO", progress: 64, focus: "动态规划状态设计", next: "完成区间 DP 题单，准备限时讲评" },
    { name: "H 同学", grade: "初一", stage: "算法入门", progress: 59, focus: "二分、前缀和、复杂度意识", next: "安排 90 分钟阶段测评" }
  ];

  let successStories = [
    {
      student: "初二 L 同学",
      start: "入班前只会基础语法",
      result: "三个月完成 120+ 道训练题，CSP-J 模拟赛稳定进入冲奖区间",
      method: "语法补齐 + 枚举模拟专题 + 每周错题复盘"
    },
    {
      student: "小学 W 同学",
      start: "零基础开始学习 C++",
      result: "完成 GESP 阶段训练，能够独立写出数组、字符串和简单递归程序",
      method: "小步练习 + 课堂即时反馈 + 家长周报"
    },
    {
      student: "高一 Z 同学",
      start: "已有 CSP-J 基础，综合题不稳定",
      result: "完成图论和 DP 专题训练，逐步过渡到 CSP-S 和 USACO Silver 题型",
      method: "专题题单 + 限时模拟 + 代码复盘"
    }
  ];

  let consultationGoals = ["零基础启蒙", "GESP 等级考试", "CSP-J", "CSP-S", "USACO", "一对一规划"];

  let teachingWorkflow = [
    { step: "01", title: "入班测评", body: "先看语法基础、读题能力、代码习惯和限时表现，避免直接套班。", output: "测评结论" },
    { step: "02", title: "路线制定", body: "按目标拆分阶段题单、每周课时、作业量和阶段验收标准。", output: "个人计划" },
    { step: "03", title: "专题训练", body: "课堂讲方法，课后用 OJ 题单训练，提交记录持续沉淀。", output: "训练数据" },
    { step: "04", title: "代码复盘", body: "重点看边界、复杂度、实现稳定性和错题原因，而不是只看答案。", output: "错题清单" },
    { step: "05", title: "模拟冲刺", body: "赛前用限时模拟和真题复盘，把知识点转化成临场得分能力。", output: "阶段报告" }
  ];

  let diagnosticDimensions = [
    { label: "语法熟练度", score: 86, note: "输入输出、数组、字符串、函数、STL 使用稳定度" },
    { label: "算法覆盖", score: 72, note: "枚举、贪心、搜索、DP、图论等专题掌握情况" },
    { label: "代码实现", score: 78, note: "能否把思路写成可通过边界数据的程序" },
    { label: "调试能力", score: 64, note: "定位 WA / RE / TLE 的效率和复盘习惯" },
    { label: "限时表现", score: 69, note: "模拟赛中读题、取舍和时间分配能力" }
  ];

  let weeklyReport = [
    { label: "本周训练", value: "18 / 22 题", note: "语法题完成稳定，搜索题仍需补剪枝意识" },
    { label: "主要进步", value: "AC 率 +12%", note: "样例自测和边界数据检查习惯明显改善" },
    { label: "待解决", value: "5 道错题", note: "集中在递归出口、数组下标和状态转移初始化" },
    { label: "下周安排", value: "搜索专题", note: "课堂讲 DFS/BFS，课后完成 T04 题单和一次限时训练" }
  ];

  const users = [
    { name: "chen", solved: 183, rating: 1986 },
    { name: "luna", solved: 171, rating: 1914 },
    { name: "sean", solved: 158, rating: 1850 },
    { name: "matrix", solved: 147, rating: 1762 },
    { name: "akari", solved: 121, rating: 1644 },
    { name: "root", solved: 96, rating: 1520 },
    { name: "alice", solved: 91, rating: 1496 },
    { name: "bob", solved: 88, rating: 1478 },
    { name: "david", solved: 84, rating: 1456 },
    { name: "eva", solved: 79, rating: 1424 },
    { name: "frank", solved: 75, rating: 1398 },
    { name: "grace", solved: 72, rating: 1372 },
    { name: "helen", solved: 68, rating: 1340 },
    { name: "iris", solved: 64, rating: 1318 },
    { name: "jack", solved: 59, rating: 1286 },
    { name: "kevin", solved: 55, rating: 1260 },
    { name: "leo", solved: 52, rating: 1238 },
    { name: "mike", solved: 48, rating: 1206 },
    { name: "nina", solved: 45, rating: 1184 },
    { name: "owen", solved: 42, rating: 1162 },
    { name: "peter", solved: 39, rating: 1130 },
    { name: "queen", solved: 36, rating: 1108 },
    { name: "ray", solved: 32, rating: 1084 },
    { name: "sophia", solved: 29, rating: 1056 },
    { name: "tom", solved: 26, rating: 1032 },
    { name: "uma", solved: 23, rating: 1008 },
    { name: "victor", solved: 20, rating: 982 },
    { name: "wendy", solved: 17, rating: 956 },
    { name: "xavier", solved: 14, rating: 932 },
    { name: "yuki", solved: 11, rating: 904 },
    { name: "zack", solved: 8, rating: 876 },
    { name: "guest", solved: 4, rating: 820 }
  ];

  const defaultDiscussions = [
    { id: "D1", title: "P1005 第三个点为什么会 WA？", node: "题解讨论", author: "luna", replies: 8, createdAt: Date.now() - 3600 * 1000 * 5 },
    { id: "D2", title: "本周训练计划：搜索与图论", node: "训练公告", author: "admin", replies: 4, createdAt: Date.now() - 3600 * 1000 * 18 },
    { id: "D3", title: "建议增加 Python 题解模板", node: "站务", author: "matrix", replies: 2, createdAt: Date.now() - 3600 * 1000 * 30 }
  ];

  const languages = ["JavaScript", "C++17", "Python3"];
  const jsTemplates = {
    P1001: `function solve(input) {
  const [a, b] = input.trim().split(/\\s+/).map(Number);
  return String(a + b);
}`,
    P1002: `function solve(input) {
  const nums = input.trim().split(/\\s+/).map(Number);
  const n = nums[0];
  let best = 1;
  let cur = 1;
  for (let i = 2; i <= n; i++) {
    if (nums[i] > nums[i - 1]) cur++;
    else cur = 1;
    if (cur > best) best = cur;
  }
  return String(best);
}`,
    P1003: `function solve(input) {
  const nums = input.trim().split(/\\s+/).map(Number);
  const n = nums[0];
  let best = nums[1];
  let cur = nums[1];
  for (let i = 2; i <= n; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return String(best);
}`,
    P1004: `function solve(input) {
  const s = input.trim();
  const stack = [];
  const pair = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (stack.pop() !== pair[ch]) return "NO";
  }
  return stack.length === 0 ? "YES" : "NO";
}`,
    P1005: `function solve(input) {
  const lines = input.trim().split(/\\n/);
  const [n, m] = lines[0].trim().split(/\\s+/).map(Number);
  const grid = lines.slice(1).map((line) => line.trim().split(""));
  const queue = [];
  const dist = Array.from({ length: n }, () => Array(m).fill(-1));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (grid[i][j] === "S") {
        queue.push([i, j]);
        dist[i][j] = 0;
      }
    }
  }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let head = 0; head < queue.length; head++) {
    const [x, y] = queue[head];
    if (grid[x][y] === "T") return String(dist[x][y]);
    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || nx >= n || ny < 0 || ny >= m) continue;
      if (grid[nx][ny] === "#" || dist[nx][ny] !== -1) continue;
      dist[nx][ny] = dist[x][y] + 1;
      queue.push([nx, ny]);
    }
  }
  return "-1";
}`,
    P1006: `function solve(input) {
  const data = input.trim().split(/\\s+/).map(Number);
  let p = 0;
  const n = data[p++];
  const q = data[p++];
  const arr = [0];
  for (let i = 0; i < n; i++) arr.push(data[p++]);
  const out = [];
  for (let i = 0; i < q; i++) {
    const op = data[p++];
    const a = data[p++];
    const b = data[p++];
    if (op === 1) arr[a] = b;
    else {
      let ans = Infinity;
      for (let j = a; j <= b; j++) ans = Math.min(ans, arr[j]);
      out.push(String(ans));
    }
  }
  return out.join("\\n");
}`
  };

  const app = document.getElementById("app");
  let ui = loadUi();
  let store = loadStore();

  startApp();

  async function startApp() {
    await loadSiteContent();
    applyTheme();
    window.addEventListener("hashchange", render);
    render();
  }

  async function loadSiteContent() {
    try {
      const response = await fetch("./content.json", { cache: "no-store" });
      if (!response.ok) return;
      const content = await response.json();
      applySiteContent(content);
    } catch (error) {
      // Local file previews may block fetch; built-in defaults keep the site usable.
    }
  }

  function applySiteContent(content) {
    if (!content || typeof content !== "object") return;
    if (isPlainObject(content.coachProfile)) coachProfile = { ...coachProfile, ...content.coachProfile };
    if (Array.isArray(content.coachMetrics)) coachMetrics = content.coachMetrics;
    if (Array.isArray(content.coachHighlights)) coachHighlights = content.coachHighlights;
    if (Array.isArray(content.competitionAwards)) competitionAwards = content.competitionAwards;
    if (Array.isArray(content.studentStages)) studentStages = content.studentStages;
    if (Array.isArray(content.teachingStats)) teachingStats = content.teachingStats;
    if (Array.isArray(content.studentSegments)) studentSegments = content.studentSegments;
    if (Array.isArray(content.weeklySchedule)) weeklySchedule = content.weeklySchedule;
    if (Array.isArray(content.coursePrograms)) coursePrograms = content.coursePrograms;
    if (isPlainObject(content.courseLadder)) courseLadder = { ...courseLadder, ...content.courseLadder };
    if (Array.isArray(content.parentFaq)) parentFaq = content.parentFaq;
    if (Array.isArray(content.studentTrackers)) studentTrackers = content.studentTrackers;
    if (Array.isArray(content.successStories)) successStories = content.successStories;
    if (Array.isArray(content.consultationGoals)) consultationGoals = content.consultationGoals;
    if (Array.isArray(content.teachingWorkflow)) teachingWorkflow = content.teachingWorkflow;
    if (Array.isArray(content.diagnosticDimensions)) diagnosticDimensions = content.diagnosticDimensions;
    if (Array.isArray(content.weeklyReport)) weeklyReport = content.weeklyReport;
  }

  function isPlainObject(value) {
    return value && typeof value === "object" && !Array.isArray(value);
  }

  function createSeedSubmissions() {
    const problemIds = problems.map((problem) => problem.id);
    const statusPattern = [
      "Accepted",
      "Accepted",
      "Wrong Answer",
      "Accepted",
      "Time Limit Exceeded",
      "Accepted",
      "Compile Error",
      "Accepted",
      "Runtime Error",
      "Accepted",
      "Wrong Answer",
      "Judging",
      "Accepted",
      "Waiting"
    ];
    const seeded = [];
    for (let index = 0; index < 156; index++) {
      const status = statusPattern[index % statusPattern.length];
      const problemId = problemIds[(index * 7 + 4) % problemIds.length];
      const user = users[(index * 5 + 1) % users.length].name;
      const language = languages[(index * 2 + 1) % languages.length];
      const score = scoreForStatus(status, index);
      const time = status === "Time Limit Exceeded" ? 1000 + (index % 6) * 173 : 12 + (index * 19) % 260;
      const memory = 32 + (index * 11) % 224;
      const minutesAgo = 4 + index * 11 + (index % 9) * 3;
      seeded.push(makeSubmission(problemId, user, language, status, score, time, memory, minutesAgo, `D${String(index + 1).padStart(4, "0")}`));
    }
    return seeded.sort((a, b) => b.createdAt - a.createdAt);
  }

  function scoreForStatus(status, index) {
    if (status === "Accepted") return 100;
    if (status === "Wrong Answer") return 20 + (index % 7) * 10;
    if (status === "Time Limit Exceeded") return 45 + (index % 4) * 10;
    return 0;
  }

  function makeSubmission(problemId, user, language, status, score, time, memory, minutesAgo, stableId) {
    const problem = problems.find((item) => item.id === problemId);
    const tests = problem ? (problem.tests || problem.samples || []) : [];
    const firstCase = tests[0] || { input: "", output: "" };
    const secondCase = tests[1] || firstCase;
    const submission = {
      id: stableId || `S${Date.now() - minutesAgo * 60000}-${problemId}`,
      problemId,
      problemTitle: problem ? problem.title : "自定义题目",
      user,
      language,
      status,
      score,
      time,
      memory,
      code: language === "JavaScript" && problem ? templateFor(problem, language) : "",
      createdAt: Date.now() - minutesAgo * 60000,
      detail: status === "Accepted" ? "通过全部测试点" : "最近一次训练提交"
    };
    if (status === "Accepted") {
      submission.cases = tests.map((test, index) => ({
        index: index + 1,
        status: "Accepted",
        time: Math.max(1, time + index * 2),
        input: test.input,
        expected: test.output,
        actual: test.output
      }));
    } else if (status === "Wrong Answer") {
      submission.detail = "部分测试点输出不一致，建议检查边界和状态转移。";
      submission.cases = [
        { index: 1, status: "Accepted", time: Math.max(1, Math.floor(time * 0.6)), input: firstCase.input, expected: firstCase.output, actual: firstCase.output },
        { index: 2, status, time, input: secondCase.input, expected: secondCase.output, actual: "输出不一致" }
      ];
    } else if (status === "Time Limit Exceeded") {
      submission.detail = "大数据点超时，建议重新分析复杂度或使用更优数据结构。";
      submission.cases = [
        { index: 1, status: "Accepted", time: 41, input: firstCase.input, expected: firstCase.output, actual: firstCase.output },
        { index: 2, status, time, input: secondCase.input, expected: secondCase.output, actual: "运行超时" }
      ];
    } else if (status === "Runtime Error") {
      submission.detail = "运行时错误，常见原因包括数组越界、空栈访问或递归过深。";
      submission.cases = [
        { index: 1, status, time, input: firstCase.input, expected: firstCase.output, actual: "Runtime Error" }
      ];
    } else if (status === "Compile Error") {
      submission.detail = "编译错误，建议检查头文件、函数名、分号和变量作用域。";
    } else if (status === "Waiting") {
      submission.detail = "等待进入评测队列";
    } else if (status === "Judging") {
      submission.detail = "正在运行测试点";
    }
    return submission;
  }

  function loadStore() {
    const fallback = {
      demoDataVersion: DEMO_DATA_VERSION,
      user: null,
      submissions: createSeedSubmissions(),
      discussions: defaultDiscussions,
      customProblems: [],
      leads: [],
      favorites: [],
      notes: {}
    };
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return fallback;
    try {
      return normalizeStore(JSON.parse(raw));
    } catch (error) {
      return fallback;
    }
  }

  function normalizeStore(value) {
    const normalized = {
      demoDataVersion: value.demoDataVersion || "",
      user: value.user || null,
      submissions: Array.isArray(value.submissions) ? value.submissions : createSeedSubmissions(),
      discussions: Array.isArray(value.discussions) ? value.discussions : defaultDiscussions,
      customProblems: Array.isArray(value.customProblems) ? value.customProblems : [],
      leads: Array.isArray(value.leads) ? value.leads : [],
      favorites: Array.isArray(value.favorites) ? value.favorites : [],
      notes: value.notes && typeof value.notes === "object" ? value.notes : {}
    };
    if (normalized.demoDataVersion !== DEMO_DATA_VERSION) {
      normalized.submissions = mergeDemoSubmissions(normalized.submissions, createSeedSubmissions());
      normalized.demoDataVersion = DEMO_DATA_VERSION;
    }
    return normalized;
  }

  function mergeDemoSubmissions(existing, seeded) {
    const seen = new Set(existing.map((item) => item.id));
    return [
      ...seeded.filter((item) => !seen.has(item.id)),
      ...existing
    ].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  function loadUi() {
    const fallback = {
      theme: "light",
      problemQuery: "",
      difficulty: "全部",
      tag: "全部",
      problemState: "全部",
      problemSort: "题号升序",
      status: "全部",
      statusQuery: "",
      loginOpen: false
    };
    const raw = localStorage.getItem(UI_KEY) || localStorage.getItem(LEGACY_UI_KEY);
    if (!raw) return fallback;
    try {
      return { ...fallback, ...JSON.parse(raw) };
    } catch (error) {
      return fallback;
    }
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  function saveUi() {
    localStorage.setItem(UI_KEY, JSON.stringify(ui));
  }

  function applyTheme() {
    document.documentElement.classList.toggle("theme-dark", ui.theme === "dark");
  }

  function allProblems() {
    return [...problems, ...(store.customProblems || [])];
  }

  function getProblem(id) {
    return allProblems().find((problem) => problem.id === id);
  }

  function getContest(id) {
    return contests.find((contest) => contest.id === id);
  }

  function getSubmission(id) {
    return store.submissions.find((submission) => submission.id === id);
  }

  function currentUserName() {
    return store.user ? store.user.name : "guest";
  }

  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const parts = hash ? hash.split("/") : ["home"];
    return { name: parts[0] || "home", id: decodeURIComponent(parts[1] || "") };
  }

  function render() {
    const current = route();
    app.innerHTML = renderShell(current, renderPage(current));
    bindCommon();
    bindPage(current);
  }

  function renderShell(current, pageHtml) {
    const userText = store.user ? store.user.name : "登录";
    const roleText = store.user ? (store.user.role === "admin" ? "管理员" : "队员") : "";
    return `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="#/home" aria-label="邹佳乐信息学竞赛训练营首页">
            <span class="brand-mark">OJ</span>
            <span>
              <strong>邹佳乐 OJ</strong>
              <small>CSP / GESP / USACO</small>
            </span>
          </a>
          <button class="icon-button nav-toggle" id="navToggle" type="button" title="导航">☰</button>
          <nav class="main-nav" id="mainNav">
            ${navLink("home", "首页", current.name)}
            ${navLink("teaching", "教学规划", current.name)}
            ${navLink("problems", "题库", current.name)}
            ${navLink("sets", "题单", current.name)}
            ${navLink("contests", "比赛", current.name)}
            ${navLink("status", "状态", current.name)}
            ${navLink("rank", "排名", current.name)}
            ${navLink("me", "我的", current.name)}
            ${navLink("discuss", "讨论", current.name)}
            ${navLink("admin", "管理", current.name)}
          </nav>
          <div class="header-actions">
            <label class="search-box">
              <span>⌕</span>
              <input id="globalSearch" value="${escapeHtml(ui.problemQuery)}" placeholder="搜索题号、标题、标签">
            </label>
            <button class="icon-button" id="themeToggle" type="button" title="切换主题">${ui.theme === "dark" ? "日" : "夜"}</button>
            <button class="user-chip" id="loginButton" type="button">
              <span>${escapeHtml(userText)}</span>
              ${roleText ? `<small>${escapeHtml(roleText)}</small>` : ""}
            </button>
          </div>
        </div>
      </header>
      <main class="page-shell">${pageHtml}</main>
      <footer class="site-footer">
        <span>邹佳乐信息学竞赛训练营 · OJ 静态演示版</span>
        <span>宣传展示、教学规划、题单训练和本地评测合并在同一套前端中</span>
      </footer>
      ${renderLoginModal()}
    `;
  }

  function navLink(name, label, current) {
    return `<a class="${current === name ? "active" : ""}" href="#/${name}">${label}</a>`;
  }

  function renderPage(current) {
    if (current.name === "home") return renderCoachHomePage();
    if (current.name === "teaching") return renderTeachingPage();
    if (current.name === "problems") return renderProblemsPage();
    if (current.name === "problem") return renderProblemPage(current.id);
    if (current.name === "sets") return renderTrainingSetsPage();
    if (current.name === "submission") return renderSubmissionPage(current.id);
    if (current.name === "status") return renderStatusPage();
    if (current.name === "contests") return renderContestsPage();
    if (current.name === "contest") return renderContestPage(current.id);
    if (current.name === "rank") return renderRankPage();
    if (current.name === "me") return renderProfilePage();
    if (current.name === "discuss") return renderDiscussPage();
    if (current.name === "admin") return renderAdminPage();
    return renderCoachHomePage();
  }

  function renderCoachHomePage() {
    const solved = solvedProblemIds(currentUserName()).size;
    const nextProblem = pickNextProblem();
    const completion = Math.round((solved / Math.max(allProblems().length, 1)) * 100);
    const quickLinks = [
      { title: "进入题库", body: "按难度、标签和完成状态筛选训练题。", href: "#/problems" },
      { title: "查看题单", body: "跟随阶段路线完成专题训练。", href: "#/sets" },
      { title: "提交状态", body: "复盘每次评测结果和测试点。", href: "#/status" },
      { title: "学员排名", body: "查看 AC、Rating 和训练活跃度。", href: "#/rank" }
    ];

    return `
      <section class="coach-landing">
        <section class="coach-hero">
          <div class="coach-copy">
            <p class="eyebrow">${escapeHtml(coachProfile.title)}</p>
            <h1>${escapeHtml(coachProfile.brand)}</h1>
            <p class="coach-lede">${escapeHtml(coachProfile.headline)}</p>
            <p class="muted">${escapeHtml(coachProfile.summary)}</p>
            <div class="hero-badges">
              <span>NOIP 全国一等奖</span>
              <span>CSP-J/S 分层培养</span>
              <span>GESP 等级备考</span>
              <span>USACO Silver / Gold</span>
            </div>
            <div class="action-row">
              <a class="primary-button" href="#/teaching">查看教学规划</a>
              <a class="secondary-button" href="#/problems">进入 OJ 训练</a>
            </div>
            <div class="hero-contact-strip">
              <span>电话：${escapeHtml(coachProfile.phone)}</span>
              <span>${escapeHtml(coachProfile.location)}</span>
            </div>
          </div>
          <div class="coach-photo-wrap">
            <img class="coach-photo" src="${escapeHtml(coachProfile.photo)}" alt="${escapeHtml(coachProfile.name)} 信息学竞赛教练">
            <div class="coach-proof">
              <strong>${escapeHtml(coachProfile.education)}</strong>
              <span>结构化解题 · 代码复盘 · 赛前模拟</span>
            </div>
          </div>
        </section>

        <section class="coach-metrics">
          ${coachMetrics.map((item) => statBox(item.value, item.label, item.tone)).join("")}
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Teaching Method</p>
              <h2>教学训练闭环</h2>
            </div>
            <span class="muted">从测评到复盘，形成可持续跟踪的训练系统</span>
          </div>
          <div class="workflow-grid">
            ${teachingWorkflow.map(renderWorkflowStep).join("")}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Coach Profile</p>
              <h2>个人介绍</h2>
            </div>
            <a href="#/teaching">完整教学体系</a>
          </div>
          <div class="profile-split">
            <article class="coach-card coach-intro">
              <h3>${escapeHtml(coachProfile.name)}</h3>
              <p>${escapeHtml(coachProfile.intro)}</p>
              <p>${escapeHtml(coachProfile.contactNote)}</p>
              <div class="award-list">
                ${competitionAwards.slice(0, 4).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
              </div>
            </article>
            <div class="highlight-stack">
              ${coachHighlights.map(renderHighlightCard).join("")}
            </div>
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Student Roadmap</p>
              <h2>学员规划路线</h2>
            </div>
            <span class="muted">从零基础到 CSP-S / USACO 分层推进</span>
          </div>
          <div class="stage-grid">
            ${studentStages.map(renderStageCard).join("")}
          </div>
        </section>

        <section class="coach-section course-ladder-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Course Ladder</p>
              <h2>信息学竞赛课程体系</h2>
            </div>
            <span class="muted">4 级课程阶梯，按基础和目标分层</span>
          </div>
          ${renderCourseLadder()}
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Student Results</p>
              <h2>成长案例</h2>
            </div>
            <span class="muted">匿名展示，适合公开宣传</span>
          </div>
          <div class="story-grid">
            ${successStories.map(renderSuccessStory).join("")}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Assessment</p>
              <h2>入班诊断与家长反馈</h2>
            </div>
            <span class="muted">把学习状态拆成可观察的数据</span>
          </div>
          <div class="assessment-grid">
            ${renderDiagnosticPanel()}
            ${renderWeeklyReport()}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Teaching Dashboard</p>
              <h2>学员统计与本周安排</h2>
            </div>
            <span class="muted">静态演示数据，可后续接入真实后台</span>
          </div>
          <div class="planning-overview">
            <div class="stats-board">
              ${teachingStats.map(renderTeachingStat).join("")}
              ${renderStudentSegments()}
            </div>
            <article class="coach-card">
              <div class="panel-title"><h3>本周教学安排</h3><a href="#/teaching">查看全部</a></div>
              ${renderScheduleList()}
            </article>
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Programs</p>
              <h2>课程与班型</h2>
            </div>
            <span class="muted">按目标和基础选择训练方案</span>
          </div>
          <div class="course-grid">
            ${coursePrograms.map(renderCourseCard).join("")}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">OJ Training</p>
              <h2>评测训练入口</h2>
            </div>
            <span class="muted">当前用户完成度 ${completion}%</span>
          </div>
          <div class="gateway-grid">
            <article class="coach-card training-today">
              <span class="state-dot ${nextProblem.state}">${stateLabel(nextProblem.state)}</span>
              <h3>今日推荐：${escapeHtml(nextProblem.problem.title)}</h3>
              <p class="muted">${escapeHtml(nextProblem.problem.id)} · ${escapeHtml(nextProblem.problem.tags.join(" / "))}</p>
              <div class="progress-row">
                <span>个人题库完成度</span>
                <strong>${completion}%</strong>
                <div class="progress-bar"><span style="width:${completion}%"></span></div>
              </div>
              <a class="primary-button" href="#/problem/${nextProblem.problem.id}">开始训练</a>
            </article>
            <div class="quick-link-grid">
              ${quickLinks.map((item) => `
                <a class="quick-link-card" href="${item.href}">
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${escapeHtml(item.body)}</span>
                </a>
              `).join("")}
            </div>
          </div>
          <div class="set-list compact">
            ${trainingSets.slice(0, 3).map(renderTrainingSetCard).join("")}
          </div>
        </section>

        <section class="coach-section contact-section">
          <article class="coach-card contact-card">
            <div>
              <p class="eyebrow">Contact</p>
              <h2>预约测评与课程咨询</h2>
              <p>${escapeHtml(coachProfile.contactNote)}</p>
            </div>
            <div class="contact-actions">
              <a class="primary-button" href="tel:${escapeHtml(coachProfile.phone)}">电话咨询</a>
              <a class="secondary-button" href="#/teaching">查看学习路线</a>
            </div>
          </article>
          ${renderLeadForm()}
        </section>
      </section>
    `;
  }

  function renderTeachingPage() {
    return `
      <section class="teaching-page">
        <section class="page-heading">
          <div>
            <p class="eyebrow">Teaching Plan</p>
            <h1>教学规划与学员管理</h1>
          </div>
          <a class="primary-button" href="#/sets">进入训练题单</a>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Roadmap</p>
              <h2>阶段培养路线</h2>
            </div>
            <span class="muted">每个阶段都有目标、题单和晋级标准</span>
          </div>
          <div class="stage-grid detailed">
            ${studentStages.map(renderStageCard).join("")}
          </div>
        </section>

        <section class="coach-section course-ladder-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Course Ladder</p>
              <h2>信息学竞赛课程体系</h2>
            </div>
            <span class="muted">从数学优势到高阶竞赛的完整产品线</span>
          </div>
          ${renderCourseLadder()}
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Method</p>
              <h2>训练闭环与诊断维度</h2>
            </div>
            <span class="muted">适合给家长解释教学交付方式</span>
          </div>
          <div class="workflow-grid">
            ${teachingWorkflow.map(renderWorkflowStep).join("")}
          </div>
          <div class="assessment-grid">
            ${renderDiagnosticPanel()}
            ${renderWeeklyReport()}
          </div>
        </section>

        <section class="coach-section">
          <div class="planning-overview">
            <div class="stats-board">
              ${teachingStats.map(renderTeachingStat).join("")}
              ${renderStudentSegments()}
            </div>
            <article class="coach-card">
              <div class="panel-title"><h3>周训练安排</h3><span class="muted">课程 + 作业 + 模拟</span></div>
              ${renderScheduleList()}
            </article>
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Student Tracking</p>
              <h2>学员跟踪表</h2>
            </div>
            <span class="muted">展示每名学生当前阶段、弱项和下一步任务</span>
          </div>
          ${renderStudentTrackerTable()}
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Results</p>
              <h2>成长案例</h2>
            </div>
          </div>
          <div class="story-grid">
            ${successStories.map(renderSuccessStory).join("")}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Course Programs</p>
              <h2>课程班型设计</h2>
            </div>
            <span class="muted">可用于公开招生，也可作为内部排课模板</span>
          </div>
          <div class="course-grid">
            ${coursePrograms.map(renderCourseCard).join("")}
          </div>
        </section>

        <section class="coach-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Parent FAQ</p>
              <h2>家长常见问题</h2>
            </div>
          </div>
          <div class="faq-grid">
            ${parentFaq.map(renderFaqCard).join("")}
          </div>
        </section>

        <section class="coach-section">
          ${renderLeadForm()}
        </section>
      </section>
    `;
  }

  function renderHighlightCard(item) {
    return `
      <article class="highlight-card">
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(item.meta)}</span>
        <p>${escapeHtml(item.body)}</p>
      </article>
    `;
  }

  function renderStageCard(stage) {
    return `
      <article class="stage-card">
        <div class="stage-top">
          <span>${escapeHtml(stage.phase)}</span>
          <small>${escapeHtml(stage.duration)}</small>
        </div>
        <h3>${escapeHtml(stage.title)}</h3>
        <p>${escapeHtml(stage.target)}</p>
        <div class="tag-row">${stage.topics.map(tag).join("")}</div>
        <div class="stage-gate">
          <strong>晋级标准</strong>
          <span>${escapeHtml(stage.gate)}</span>
        </div>
      </article>
    `;
  }

  function renderTeachingStat(item) {
    return `
      <article class="teaching-stat">
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item.value)}</strong>
        <p>${escapeHtml(item.note)}</p>
      </article>
    `;
  }

  function renderWorkflowStep(item) {
    return `
      <article class="workflow-step">
        <div>
          <span>${escapeHtml(item.step)}</span>
          <strong>${escapeHtml(item.output)}</strong>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </article>
    `;
  }

  function renderDiagnosticPanel() {
    return `
      <article class="coach-card diagnostic-panel">
        <div class="panel-title">
          <h3>入班诊断维度</h3>
          <span class="muted">样例报告</span>
        </div>
        <div class="diagnostic-list">
          ${diagnosticDimensions.map((item) => `
            <div class="diagnostic-row">
              <div>
                <strong>${escapeHtml(item.label)}</strong>
                <span>${escapeHtml(item.note)}</span>
              </div>
              <b>${item.score}</b>
              <div class="progress-bar"><span style="width:${item.score}%"></span></div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderWeeklyReport() {
    return `
      <article class="coach-card report-card">
        <div class="panel-title">
          <h3>家长周报样例</h3>
          <span class="muted">训练反馈</span>
        </div>
        <div class="report-list">
          ${weeklyReport.map((item) => `
            <div class="report-row">
              <span>${escapeHtml(item.label)}</span>
              <strong>${escapeHtml(item.value)}</strong>
              <p>${escapeHtml(item.note)}</p>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderStudentTrackerTable() {
    return `
      <div class="coach-card table-wrap student-tracker">
        <table>
          <thead>
            <tr><th>学员</th><th>年级</th><th>阶段</th><th>完成度</th><th>当前弱项</th><th>下一步安排</th></tr>
          </thead>
          <tbody>
            ${studentTrackers.map((item) => `
              <tr>
                <td><strong>${escapeHtml(item.name)}</strong></td>
                <td>${escapeHtml(item.grade)}</td>
                <td>${escapeHtml(item.stage)}</td>
                <td>
                  <div class="tracker-progress">
                    <strong>${item.progress}%</strong>
                    <div class="progress-bar"><span style="width:${item.progress}%"></span></div>
                  </div>
                </td>
                <td>${escapeHtml(item.focus)}</td>
                <td>${escapeHtml(item.next)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSuccessStory(item) {
    return `
      <article class="story-card">
        <h3>${escapeHtml(item.student)}</h3>
        <dl>
          <div><dt>起点</dt><dd>${escapeHtml(item.start)}</dd></div>
          <div><dt>结果</dt><dd>${escapeHtml(item.result)}</dd></div>
          <div><dt>方法</dt><dd>${escapeHtml(item.method)}</dd></div>
        </dl>
      </article>
    `;
  }

  function renderStudentSegments() {
    return `
      <article class="coach-card segment-card">
        <div class="panel-title"><h3>阶段分布</h3><span class="muted">演示</span></div>
        <div class="segment-list">
          ${studentSegments.map((item) => `
            <div class="segment-row">
              <span>${escapeHtml(item.label)}</span>
              <strong>${item.count} 人</strong>
              <div class="segment-track"><i style="width:${item.percent}%"></i></div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderScheduleList() {
    return `
      <div class="schedule-list">
        ${weeklySchedule.map((item) => `
          <div class="schedule-item">
            <span>${escapeHtml(item.day)}</span>
            <strong>${escapeHtml(item.time)}</strong>
            <div>
              <b>${escapeHtml(item.group)}</b>
              <p>${escapeHtml(item.task)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderCourseLadder() {
    const packages = Array.isArray(courseLadder.packages) ? courseLadder.packages : [];
    return `
      <div class="course-ladder">
        <article class="coach-card ladder-principle">
          <div>
            <span>核心主线</span>
            <p>${escapeHtml(courseLadder.tagline)}</p>
          </div>
          <strong>${escapeHtml(courseLadder.principle)}</strong>
        </article>
        ${renderCoursePathway()}
        ${renderCourseLadderTable(packages)}
        <div class="course-package-grid">
          ${packages.map(renderCoursePackageCard).join("")}
        </div>
      </div>
    `;
  }

  function renderCoursePathway() {
    const steps = Array.isArray(courseLadder.pathway) ? courseLadder.pathway : [];
    return `
      <div class="course-pathway" aria-label="竞赛学习路径">
        ${steps.map((step, index) => `
          <div class="path-node">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(step)}</strong>
          </div>
        `).join("")}
      </div>
      <p class="course-transfer">${escapeHtml(courseLadder.transfer)}</p>
    `;
  }

  function renderCourseLadderTable(packages) {
    return `
      <div class="course-table-wrap" aria-label="课程体系对比表">
        <table class="course-ladder-table">
          <thead>
            <tr>
              <th>课程包</th>
              <th>适合基础</th>
              <th>建议课时</th>
              <th>核心内容</th>
              <th>结课能力</th>
              <th>竞赛目标</th>
            </tr>
          </thead>
          <tbody>
            ${packages.map((item) => `
              <tr>
                <td>
                  <strong>${escapeHtml(item.level)} ${escapeHtml(item.name)}</strong>
                  <span>${escapeHtml(item.position)}</span>
                </td>
                <td>${escapeHtml(item.fit)}</td>
                <td><b>${escapeHtml(item.lessons)}</b></td>
                <td>${escapeHtml(item.core)}</td>
                <td>${escapeHtml(item.ability)}</td>
                <td>${escapeHtml(item.goal)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCoursePackageCard(item) {
    const topics = Array.isArray(item.topics) ? item.topics : [];
    const levelClass = String(item.level || "course").toLowerCase().replace(/[^a-z0-9-]/g, "");
    return `
      <article class="course-package-card ${escapeHtml(levelClass)}">
        <div class="course-package-head">
          <span>${escapeHtml(item.level)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.position)}</p>
          </div>
        </div>
        <div class="course-meta-grid">
          <div><span>适合基础</span><strong>${escapeHtml(item.fit)}</strong></div>
          <div><span>建议课时</span><strong>${escapeHtml(item.lessons)}</strong></div>
        </div>
        <ol class="topic-list">
          ${topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("")}
        </ol>
        <div class="course-result-grid">
          <div>
            <span>结课能力</span>
            <p>${escapeHtml(item.ability)}</p>
          </div>
          <div>
            <span>竞赛目标</span>
            <p>${escapeHtml(item.goal)}</p>
          </div>
        </div>
      </article>
    `;
  }

  function renderCourseCard(program) {
    return `
      <article class="course-card">
        <h3>${escapeHtml(program.title)}</h3>
        <p class="muted">${escapeHtml(program.fit)}</p>
        <p>${escapeHtml(program.goal)}</p>
        <span>${escapeHtml(program.service)}</span>
      </article>
    `;
  }

  function renderFaqCard(item) {
    return `
      <article class="faq-card">
        <h3>${escapeHtml(item.question)}</h3>
        <p>${escapeHtml(item.answer)}</p>
      </article>
    `;
  }

  function renderLeadForm() {
    return `
      <article class="coach-card lead-card">
        <div class="panel-title">
          <h2>预约一次学习测评</h2>
          <span class="muted">本地演示表单</span>
        </div>
        <form id="leadForm" class="lead-form">
          <label>学生姓名或称呼<input name="studentName" required placeholder="例如：张同学"></label>
          <label>年级<input name="grade" required placeholder="例如：初一 / 五年级"></label>
          <label>当前基础
            <select name="base">
              <option>零基础</option>
              <option>学过基础语法</option>
              <option>正在备考 CSP-J</option>
              <option>正在备考 CSP-S</option>
              <option>USACO 训练中</option>
            </select>
          </label>
          <label>目标方向
            <select name="goal">
              ${consultationGoals.map((item) => `<option>${escapeHtml(item)}</option>`).join("")}
            </select>
          </label>
          <label>联系方式<input name="contact" required placeholder="微信或手机号"></label>
          <label>可沟通时间<input name="preferredTime" placeholder="例如：周末下午 / 工作日晚上"></label>
          <label>补充说明<textarea name="note" placeholder="孩子基础、目标比赛、可上课时间等"></textarea></label>
          <button class="primary-button" type="submit">提交测评信息</button>
          <p id="leadResult" class="form-result" role="status"></p>
        </form>
      </article>
    `;
  }

  function renderHomePage() {
    const recentProblems = allProblems().slice(-5).reverse();
    const recentSubmissions = store.submissions.slice(0, 6);
    const solved = solvedProblemIds(currentUserName()).size;
    const nextProblem = pickNextProblem();
    return `
      <section class="home-grid">
        <div class="hero-panel">
          <div class="hero-copy">
            <p class="eyebrow">在线评测系统</p>
            <h1>题库、比赛、评测状态和训练排名都在一个工作台里。</h1>
            <p class="muted">今日评测队列稳定运行，训练计划按专题推进，提交记录实时归档。</p>
            <div class="action-row">
              <a class="primary-button" href="#/problems">进入题库</a>
              <a class="secondary-button" href="#/sets">查看题单</a>
            </div>
          </div>
          <div class="judge-visual" aria-hidden="true">
            <div class="terminal-line ok">Accepted · P1001 · 9ms</div>
            <div class="terminal-line pending">Judging · P1005 · queue #2</div>
            <div class="terminal-line warn">Wrong Answer · P1004 · case 2</div>
            <div class="bar-set">
              <span style="height: 36%"></span><span style="height: 62%"></span><span style="height: 48%"></span>
              <span style="height: 82%"></span><span style="height: 55%"></span><span style="height: 71%"></span>
            </div>
          </div>
        </div>

        <div class="stat-strip">
          ${statBox(allProblems().length, "公开题目", "problem")}
          ${statBox(store.submissions.length, "提交记录", "status")}
          ${statBox(store.favorites.length, "收藏题目", "contest")}
          ${statBox(solved, "我的 AC", "accept")}
        </div>

        <section class="panel wide">
          <div class="panel-title">
            <h2>最新题目</h2>
            <a href="#/problems">全部题目</a>
          </div>
          ${renderProblemTable(recentProblems, true)}
        </section>

        <aside class="panel">
          <div class="panel-title"><h2>今日训练</h2></div>
          <div class="training-card">
            <span class="state-dot ${nextProblem.state}">${stateLabel(nextProblem.state)}</span>
            <h3>${escapeHtml(nextProblem.problem.title)}</h3>
            <p class="muted">${escapeHtml(nextProblem.problem.id)} · ${escapeHtml(nextProblem.problem.tags.join(" / "))}</p>
            <a class="primary-button" href="#/problem/${nextProblem.problem.id}">开始练习</a>
          </div>
          <div class="progress-row">
            <span>个人完成度</span>
            <strong>${Math.round((solved / Math.max(allProblems().length, 1)) * 100)}%</strong>
            <div class="progress-bar"><span style="width:${Math.round((solved / Math.max(allProblems().length, 1)) * 100)}%"></span></div>
          </div>
        </aside>

        <section class="panel wide">
          <div class="panel-title">
            <h2>推荐题单</h2>
            <a href="#/sets">全部题单</a>
          </div>
          <div class="set-list compact">
            ${trainingSets.slice(0, 3).map(renderTrainingSetCard).join("")}
          </div>
        </section>

        <section class="panel wide">
          <div class="panel-title">
            <h2>最近评测</h2>
            <a href="#/status">状态页</a>
          </div>
          ${renderSubmissionTable(recentSubmissions)}
        </section>

        <aside class="panel">
          <div class="panel-title">
            <h2>排名</h2>
            <a href="#/rank">完整榜单</a>
          </div>
          <ol class="rank-list">
            ${users.slice(0, 5).map((user, index) => `
              <li>
                <span class="rank-index">${index + 1}</span>
                <strong>${escapeHtml(user.name)}</strong>
                <small>${user.solved} 题 · ${user.rating}</small>
              </li>
            `).join("")}
          </ol>
        </aside>

        <section class="panel wide">
          <div class="panel-title">
            <h2>讨论节点</h2>
            <a href="#/discuss">进入讨论</a>
          </div>
          <div class="thread-list compact">
            ${store.discussions.slice(0, 4).map(renderThread).join("")}
          </div>
        </section>
      </section>
    `;
  }

  function statBox(value, label, tone) {
    return `<div class="stat-box ${tone}"><strong>${value}</strong><span>${label}</span></div>`;
  }

  function renderProblemsPage() {
    const tags = ["全部", ...new Set(allProblems().flatMap((problem) => problem.tags))];
    const filtered = allProblems().filter((problem) => {
      const text = `${problem.id} ${problem.title} ${problem.tags.join(" ")}`.toLowerCase();
      const matchQuery = !ui.problemQuery || text.includes(ui.problemQuery.toLowerCase());
      const matchDifficulty = ui.difficulty === "全部" || problem.difficulty === ui.difficulty;
      const matchTag = ui.tag === "全部" || problem.tags.includes(ui.tag);
      const matchState = ui.problemState === "全部" || stateLabel(problemState(problem.id)) === ui.problemState;
      return matchQuery && matchDifficulty && matchTag && matchState;
    }).sort(problemSorter(ui.problemSort));

    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Problem Set</p>
          <h1>题库</h1>
        </div>
        <a class="primary-button" href="#/problem/P1001">快速开始</a>
      </section>
      <section class="toolbar problem-toolbar panel">
        <label>关键词<input id="problemQuery" value="${escapeHtml(ui.problemQuery)}" placeholder="题号、标题、标签"></label>
        <label>难度
          <select id="difficultyFilter">
            ${["全部", "入门", "普及-", "普及", "普及+", "提高-", "提高"].map((item) => option(item, ui.difficulty)).join("")}
          </select>
        </label>
        <label>标签
          <select id="tagFilter">${tags.map((item) => option(item, ui.tag)).join("")}</select>
        </label>
        <label>状态
          <select id="problemStateFilter">${["全部", "未做", "尝试", "收藏", "AC"].map((item) => option(item, ui.problemState)).join("")}</select>
        </label>
        <label>排序
          <select id="problemSort">
            ${["题号升序", "题号降序", "通过率高", "通过率低", "提交最多"].map((item) => option(item, ui.problemSort)).join("")}
          </select>
        </label>
        <button class="secondary-button" id="resetFilters" type="button">重置</button>
      </section>
      <section class="panel">
        <div class="panel-title">
          <h2>${filtered.length} 道题目</h2>
          <span class="muted">状态按当前登录用户统计</span>
        </div>
        ${renderProblemTable(filtered, false)}
      </section>
    `;
  }

  function renderProblemTable(list, compact) {
    if (!list.length) return `<div class="empty">没有匹配的题目</div>`;
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>状态</th>
              <th>题号</th>
              <th>标题</th>
              <th>难度</th>
              ${compact ? "" : "<th>标签</th>"}
              <th>通过率</th>
              <th>来源</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((problem) => {
              const stats = problemStats(problem);
              const state = problemState(problem.id);
              return `
                <tr>
                  <td><span class="state-dot ${state}">${stateLabel(state)}</span></td>
                  <td><a class="mono-link" href="#/problem/${problem.id}">${escapeHtml(problem.id)}</a></td>
                  <td><a href="#/problem/${problem.id}">${escapeHtml(problem.title)}</a></td>
                  <td>${difficultyBadge(problem.difficulty)}</td>
                  ${compact ? "" : `<td>${problem.tags.map(tag).join("")}</td>`}
                  <td><div class="rate"><span style="width:${stats.rate}%"></span></div><small>${stats.rate}%</small></td>
                  <td>${escapeHtml(problem.source)}</td>
                  <td>${favoriteButton(problem.id)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderTrainingSetsPage() {
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Training Sets</p>
          <h1>题单训练</h1>
        </div>
        <a class="primary-button" href="#/me">我的训练</a>
      </section>
      <section class="set-list">
        ${trainingSets.map(renderTrainingSetCard).join("")}
      </section>
    `;
  }

  function renderTrainingSetCard(set) {
    const setProblems = set.problemIds.map(getProblem).filter(Boolean);
    const solved = setProblems.filter((problem) => problemState(problem.id) === "solved").length;
    const percent = Math.round((solved / Math.max(setProblems.length, 1)) * 100);
    return `
      <article class="panel set-card">
        <div class="contest-top">
          <span class="phase">${escapeHtml(set.level)}</span>
          <strong>${escapeHtml(set.id)}</strong>
        </div>
        <h2>${escapeHtml(set.title)}</h2>
        <p class="muted">${escapeHtml(set.summary)}</p>
        <div class="progress-row">
          <span>${solved}/${setProblems.length} 已完成 · ${escapeHtml(set.estimated)}</span>
          <strong>${percent}%</strong>
          <div class="progress-bar"><span style="width:${percent}%"></span></div>
        </div>
        <div class="set-problems">
          ${setProblems.map((problem) => `
            <a href="#/problem/${problem.id}">
              <span class="state-dot ${problemState(problem.id)}">${stateLabel(problemState(problem.id))}</span>
              <strong>${escapeHtml(problem.id)}</strong>
              <span>${escapeHtml(problem.title)}</span>
            </a>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderProblemPage(id) {
    const problem = getProblem(id) || allProblems()[0];
    const userSubmissions = store.submissions.filter((item) => item.problemId === problem.id && item.user === currentUserName());
    const language = localStorage.getItem(`language-${problem.id}`) || "JavaScript";
    const codeKey = draftKey(problem.id, language);
    const draft = localStorage.getItem(codeKey) || templateFor(problem, language);
    const note = store.notes[problem.id] || "";
    const stats = problemStats(problem);
    const insight = problemInsights[problem.id] || {
      hints: ["先用样例确认输入输出格式，再考虑边界数据。"],
      solution: "自定义题目暂无官方题解。"
    };
    return `
      <section class="problem-layout">
        <article class="panel statement">
          <div class="problem-head">
            <div>
              <p class="eyebrow">${escapeHtml(problem.id)}</p>
              <h1>${escapeHtml(problem.title)}</h1>
            </div>
            <div class="problem-meta">
              ${difficultyBadge(problem.difficulty)}
              <span>${problem.timeLimit}s</span>
              <span>${problem.memoryLimit}MB</span>
              ${favoriteButton(problem.id)}
            </div>
          </div>
          <div class="tag-row">${problem.tags.map(tag).join("")}</div>
          <div class="statement-stats">
            <span>${stats.submitted} 次提交</span>
            <span>${stats.accepted} 次通过</span>
            <span>${stats.rate}% 通过率</span>
          </div>
          ${statementBlock("题目描述", problem.description)}
          ${statementBlock("输入格式", problem.input)}
          ${statementBlock("输出格式", problem.output)}
          ${statementBlock("数据范围", problem.constraints)}
          <h2>提示</h2>
          <ul class="hint-list">
            ${insight.hints.map((hint) => `<li>${escapeHtml(hint)}</li>`).join("")}
          </ul>
          <details class="solution-box">
            <summary>题解思路</summary>
            <p>${escapeHtml(insight.solution)}</p>
          </details>
          <h2>样例</h2>
          ${problem.samples.map((sample, index) => `
            <div class="sample-grid">
              <div><h3>输入 #${index + 1}</h3><pre>${escapeHtml(sample.input)}</pre></div>
              <div><h3>输出 #${index + 1}</h3><pre>${escapeHtml(sample.output)}</pre></div>
            </div>
          `).join("")}
        </article>

        <aside class="submit-panel panel">
          <div class="panel-title">
            <h2>提交</h2>
            <span class="muted">本地队列</span>
          </div>
          <form id="submitForm">
            <input type="hidden" name="problemId" value="${escapeHtml(problem.id)}">
            <label>语言
              <select name="language" id="languageSelect">
                ${languages.map((item) => option(item, language)).join("")}
              </select>
            </label>
            <label>代码
              <textarea name="code" id="codeEditor" spellcheck="false" wrap="off">${escapeHtml(draft)}</textarea>
            </label>
            <div class="submit-actions">
              <button class="secondary-button" id="loadTemplate" type="button">载入模板</button>
              <button class="secondary-button" id="runSamples" type="button">运行样例</button>
              <button class="primary-button" type="submit">提交评测</button>
            </div>
          </form>
          <div id="sampleResult" class="sample-result empty">暂无样例结果</div>
          <div class="custom-runner">
            <label>自测输入
              <textarea id="customInput" placeholder="粘贴一组输入数据">${escapeHtml(problem.samples[0] ? problem.samples[0].input : "")}</textarea>
            </label>
            <label>期望输出
              <textarea id="expectedOutput" placeholder="可选；填写后会自动对比">${escapeHtml(problem.samples[0] ? problem.samples[0].output : "")}</textarea>
            </label>
            <button class="secondary-button" id="runCustom" type="button">运行自测</button>
            <div id="customResult" class="sample-result empty">暂无自测输出</div>
          </div>
          <label class="note-box">题目笔记
            <textarea id="problemNote" placeholder="记录解法思路、边界条件或易错点">${escapeHtml(note)}</textarea>
          </label>
          <div class="panel-title inner-title">
            <h2>本题记录</h2>
            <a href="#/status">全部</a>
          </div>
          ${renderSubmissionTable(userSubmissions.slice(0, 5))}
        </aside>
      </section>
    `;
  }

  function statementBlock(title, content) {
    return `<h2>${title}</h2><p>${escapeHtml(content)}</p>`;
  }

  function renderStatusPage() {
    const keyword = ui.statusQuery.trim().toLowerCase();
    const filtered = store.submissions.filter((item) => {
      const matchStatus = ui.status === "全部" || item.status === ui.status;
      const haystack = `${item.problemId} ${item.problemTitle} ${item.user} ${item.language} ${item.status}`.toLowerCase();
      return matchStatus && (!keyword || haystack.includes(keyword));
    });
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Judging Status</p>
          <h1>评测状态</h1>
        </div>
      </section>
      <section class="toolbar status-toolbar panel">
        <label>状态
          <select id="statusFilter">
            ${["全部", "Waiting", "Judging", "Accepted", "Wrong Answer", "Runtime Error", "Time Limit Exceeded", "Compile Error"].map((item) => option(item, ui.status)).join("")}
          </select>
        </label>
        <label>关键字
          <input id="statusQuery" value="${escapeHtml(ui.statusQuery)}" placeholder="题号、用户、语言">
        </label>
        <button class="secondary-button" id="resetStatusFilters" type="button">重置</button>
      </section>
      <section class="panel">
        <div class="panel-title">
          <h2>${filtered.length} 条提交</h2>
          <span class="muted">按最新提交排序</span>
        </div>
        ${renderSubmissionTable(filtered)}
      </section>
    `;
  }

  function renderSubmissionTable(list) {
    if (!list.length) return `<div class="empty">暂无提交记录</div>`;
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>状态</th>
              <th>题目</th>
              <th>用户</th>
              <th>语言</th>
              <th>得分</th>
              <th>资源</th>
              <th>提交时间</th>
              <th>详情</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((item) => `
              <tr title="${escapeHtml(item.detail || "")}">
                <td>${statusBadge(item.status)}</td>
                <td><a class="mono-link" href="#/problem/${item.problemId}">${escapeHtml(item.problemId)}</a> ${escapeHtml(item.problemTitle)}</td>
                <td>${escapeHtml(item.user)}</td>
                <td>${escapeHtml(item.language)}</td>
                <td>${item.score}</td>
                <td>${item.time}ms / ${item.memory}MB</td>
                <td>${timeAgo(item.createdAt)}</td>
                <td><a class="mono-link" href="#/submission/${encodeURIComponent(item.id)}">查看</a></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSubmissionPage(id) {
    const submission = getSubmission(id);
    if (!submission) {
      return `
        <section class="page-heading">
          <div><p class="eyebrow">Submission</p><h1>提交不存在</h1></div>
          <a class="secondary-button" href="#/status">返回状态页</a>
        </section>
      `;
    }
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Submission ${escapeHtml(submission.id)}</p>
          <h1>${statusBadge(submission.status)} ${escapeHtml(submission.problemTitle)}</h1>
        </div>
        <a class="secondary-button" href="#/problem/${submission.problemId}">返回题目</a>
      </section>
      <section class="submission-detail">
        <div class="panel">
          <div class="detail-grid">
            ${detailItem("题目", `<a class="mono-link" href="#/problem/${submission.problemId}">${escapeHtml(submission.problemId)}</a>`)}
            ${detailItem("用户", escapeHtml(submission.user))}
            ${detailItem("语言", escapeHtml(submission.language))}
            ${detailItem("得分", String(submission.score))}
            ${detailItem("资源", `${submission.time}ms / ${submission.memory}MB`)}
            ${detailItem("时间", timeAgo(submission.createdAt))}
          </div>
          <h2>评测信息</h2>
          <p class="judge-message">${escapeHtml(submission.detail || "无详细信息")}</p>
          ${renderCaseDetails(submission.cases)}
        </div>
        <div class="panel">
          <div class="panel-title">
            <h2>提交代码</h2>
            ${submission.code ? `<button class="secondary-button" id="copyToDraft" data-problem="${escapeHtml(submission.problemId)}" data-language="${escapeHtml(submission.language)}" type="button">复制到草稿</button>` : ""}
          </div>
          <pre class="code-block">${escapeHtml(submission.code || "该历史提交没有保存代码。")}</pre>
        </div>
      </section>
    `;
  }

  function detailItem(label, value) {
    return `<div><span>${label}</span><strong>${value}</strong></div>`;
  }

  function renderCaseDetails(cases) {
    if (!Array.isArray(cases) || !cases.length) return "";
    return `
      <div class="case-list">
        <h2>测试点</h2>
        ${cases.map((item) => `
          <details class="case-item" ${item.status !== "Accepted" ? "open" : ""}>
            <summary>
              <span>${statusBadge(item.status)}</span>
              <strong>#${item.index}</strong>
              <small>${item.time || 0}ms</small>
            </summary>
            <div class="case-grid">
              <div><h3>输入</h3><pre>${escapeHtml(shortText(item.input || ""))}</pre></div>
              <div><h3>期望输出</h3><pre>${escapeHtml(shortText(item.expected || ""))}</pre></div>
              <div><h3>实际输出</h3><pre>${escapeHtml(shortText(item.actual || ""))}</pre></div>
            </div>
          </details>
        `).join("")}
      </div>
    `;
  }

  function renderContestsPage() {
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Contest</p>
          <h1>比赛与训练</h1>
        </div>
      </section>
      <section class="contest-grid">
        ${contests.map((contest) => `
          <article class="panel contest-card">
            <div class="contest-top">
              <span class="phase">${escapeHtml(contest.phase)}</span>
              <strong>${escapeHtml(contest.id)}</strong>
            </div>
            <h2>${escapeHtml(contest.title)}</h2>
            <dl>
              <div><dt>开始</dt><dd>${escapeHtml(contest.startsAt)}</dd></div>
              <div><dt>时长</dt><dd>${escapeHtml(contest.duration)}</dd></div>
              <div><dt>题数</dt><dd>${contest.problemIds.length}</dd></div>
            </dl>
            <a class="secondary-button" href="#/contest/${contest.id}">进入比赛</a>
          </article>
        `).join("")}
      </section>
    `;
  }

  function renderContestPage(id) {
    const contest = getContest(id) || contests[0];
    const contestProblems = contest.problemIds.map(getProblem).filter(Boolean);
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">${escapeHtml(contest.id)} · ${escapeHtml(contest.phase)}</p>
          <h1>${escapeHtml(contest.title)}</h1>
        </div>
        <a class="secondary-button" href="#/contests">全部比赛</a>
      </section>
      <section class="contest-detail-layout">
        <div class="panel">
          <div class="panel-title"><h2>题目列表</h2><span class="muted">${escapeHtml(contest.rule)}</span></div>
          <div class="contest-problem-list">
            ${contestProblems.map((problem, index) => `
              <a href="#/problem/${problem.id}">
                <span class="rank-index">${String.fromCharCode(65 + index)}</span>
                <strong>${escapeHtml(problem.title)}</strong>
                ${difficultyBadge(problem.difficulty)}
                <small>${escapeHtml(problem.id)}</small>
              </a>
            `).join("")}
          </div>
        </div>
        <aside class="panel">
          <div class="panel-title"><h2>比赛信息</h2></div>
          <dl>
            <div><dt>开始</dt><dd>${escapeHtml(contest.startsAt)}</dd></div>
            <div><dt>时长</dt><dd>${escapeHtml(contest.duration)}</dd></div>
            <div><dt>题数</dt><dd>${contestProblems.length}</dd></div>
            <div><dt>参与</dt><dd>${users.length + 12}</dd></div>
          </dl>
        </aside>
        <div class="panel wide">
          <div class="panel-title"><h2>实时榜单</h2><span class="muted">演示数据</span></div>
          ${renderContestScoreboard(contest)}
        </div>
      </section>
    `;
  }

  function renderContestScoreboard(contest) {
    const rows = users.map((user, userIndex) => {
      const problemResults = contest.problemIds.map((problemId, problemIndex) => ((userIndex + 2) * (problemIndex + 3)) % 4 === 0);
      const solved = problemResults.filter(Boolean).length;
      const penalty = 55 + userIndex * 23 + solved * 17;
      return { ...user, solved, penalty, problemResults };
    }).sort((a, b) => b.solved - a.solved || a.penalty - b.penalty);
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>用户</th><th>通过</th><th>罚时</th>${contest.problemIds.map((_, index) => `<th>${String.fromCharCode(65 + index)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${rows.map((user, index) => `
              <tr>
                <td><span class="rank-index">${index + 1}</span></td>
                <td><strong>${escapeHtml(user.name)}</strong></td>
                <td>${user.solved}</td>
                <td>${user.penalty}</td>
                ${contest.problemIds.map((_, problemIndex) => `<td>${user.problemResults[problemIndex] ? `<span class="status-pill accepted">AC</span>` : `<span class="status-pill waiting">--</span>`}</td>`).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderRankPage() {
    const ranking = users.map((user) => {
      const accepted = store.submissions.filter((item) => item.user === user.name && item.status === "Accepted").length;
      return { ...user, solved: user.solved + accepted };
    }).sort((a, b) => b.solved - a.solved || b.rating - a.rating);
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Ranking</p>
          <h1>排名</h1>
        </div>
      </section>
      <section class="panel">
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>用户</th><th>已通过</th><th>Rating</th><th>最近表现</th></tr></thead>
            <tbody>
              ${ranking.map((user, index) => `
                <tr>
                  <td><span class="rank-index">${index + 1}</span></td>
                  <td><strong>${escapeHtml(user.name)}</strong></td>
                  <td>${user.solved}</td>
                  <td>${user.rating}</td>
                  <td><div class="spark">${spark(index)}</div></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderProfilePage() {
    const user = currentUserName();
    const userSubmissions = store.submissions.filter((item) => item.user === user);
    const solved = solvedProblemIds(user);
    const tried = new Set(userSubmissions.map((item) => item.problemId));
    const favoriteProblems = store.favorites.map(getProblem).filter(Boolean);
    const noteProblems = Object.keys(store.notes).map(getProblem).filter(Boolean);
    const next = pickNextProblem();
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">My Training</p>
          <h1>${escapeHtml(user)} 的训练</h1>
        </div>
        <a class="primary-button" href="#/problem/${next.problem.id}">继续训练</a>
      </section>
      <section class="profile-grid">
        <div class="stat-strip profile-strip">
          ${statBox(solved.size, "已通过", "accept")}
          ${statBox(tried.size, "已尝试", "status")}
          ${statBox(store.favorites.length, "收藏题目", "contest")}
          ${statBox(userSubmissions.length, "我的提交", "problem")}
        </div>
        <section class="panel">
          <div class="panel-title"><h2>训练进度</h2><span class="muted">${solved.size}/${allProblems().length}</span></div>
          <div class="problem-progress-list">
            ${allProblems().map((problem) => {
              const state = problemState(problem.id);
              return `
                <a href="#/problem/${problem.id}">
                  <span class="state-dot ${state}">${stateLabel(state)}</span>
                  <strong>${escapeHtml(problem.id)}</strong>
                  <span>${escapeHtml(problem.title)}</span>
                  ${difficultyBadge(problem.difficulty)}
                </a>
              `;
            }).join("")}
          </div>
        </section>
        <aside class="panel">
          <div class="panel-title"><h2>收藏题目</h2><a href="#/problems">题库</a></div>
          ${favoriteProblems.length ? `
            <div class="mini-list">
              ${favoriteProblems.map((problem) => `<a href="#/problem/${problem.id}"><strong>${escapeHtml(problem.id)}</strong><span>${escapeHtml(problem.title)}</span></a>`).join("")}
            </div>
          ` : `<div class="empty">暂无收藏题目</div>`}
        </aside>
        <section class="panel">
          <div class="panel-title"><h2>最近提交</h2><a href="#/status">状态页</a></div>
          ${renderSubmissionTable(userSubmissions.slice(0, 6))}
        </section>
        <aside class="panel">
          <div class="panel-title"><h2>学习笔记</h2></div>
          ${noteProblems.length ? `
            <div class="mini-list note-list">
              ${noteProblems.map((problem) => `<a href="#/problem/${problem.id}"><strong>${escapeHtml(problem.id)}</strong><span>${escapeHtml((store.notes[problem.id] || "").slice(0, 42))}</span></a>`).join("")}
            </div>
          ` : `<div class="empty">还没有题目笔记</div>`}
        </aside>
      </section>
    `;
  }

  function renderDiscussPage() {
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Discussion</p>
          <h1>讨论</h1>
        </div>
      </section>
      <section class="discuss-layout">
        <div class="panel">
          <div class="thread-list">
            ${store.discussions.map(renderThread).join("")}
          </div>
        </div>
        <aside class="panel">
          <div class="panel-title"><h2>发布主题</h2></div>
          <form id="threadForm">
            <label>节点
              <select name="node">
                <option>题解讨论</option>
                <option>训练公告</option>
                <option>站务</option>
              </select>
            </label>
            <label>标题<input name="title" required placeholder="输入主题标题"></label>
            <button class="primary-button" type="submit">发布</button>
          </form>
        </aside>
      </section>
    `;
  }

  function renderThread(thread) {
    return `
      <article class="thread">
        <span class="node">${escapeHtml(thread.node)}</span>
        <div>
          <h3>${escapeHtml(thread.title)}</h3>
          <p>${escapeHtml(thread.author)} · ${timeAgo(thread.createdAt)} · ${thread.replies} 回复</p>
        </div>
      </article>
    `;
  }

  function renderAdminPage() {
    const isAdmin = store.user && store.user.role === "admin";
    return `
      <section class="page-heading">
        <div>
          <p class="eyebrow">Admin</p>
          <h1>管理台</h1>
        </div>
        ${isAdmin ? `<span class="status-pill accepted">已授权</span>` : `<button class="primary-button" id="adminLogin" type="button">管理员登录</button>`}
      </section>
      <section class="admin-grid">
        <div class="panel">
          <div class="panel-title"><h2>站点概览</h2></div>
          <div class="metric-grid">
            ${statBox(allProblems().length, "题目", "problem")}
            ${statBox(store.submissions.length, "提交", "status")}
            ${statBox(store.leads.length, "咨询", "contest")}
            ${statBox(queueCount(), "队列", "accept")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-title"><h2>新增题目</h2></div>
          ${isAdmin ? renderProblemForm() : `<div class="empty">请使用 admin 或任意包含 admin 的用户名登录。</div>`}
        </div>
        <div class="panel wide">
          <div class="panel-title"><h2>咨询线索</h2><span class="muted">预约测评表单</span></div>
          ${isAdmin ? renderLeadList() : `<div class="empty">登录管理员后可以查看家长提交的测评信息。</div>`}
        </div>
        <div class="panel wide">
          <div class="panel-title"><h2>数据维护</h2><span class="muted">本地 localStorage</span></div>
          ${isAdmin ? renderDataTools() : `<div class="empty">登录管理员后可以导出或导入演示数据。</div>`}
        </div>
      </section>
    `;
  }

  function renderProblemForm() {
    return `
      <form id="adminProblemForm" class="admin-form">
        <label>标题<input name="title" required placeholder="例如：字符串压缩"></label>
        <label>难度
          <select name="difficulty">
            <option>入门</option><option>普及-</option><option>普及</option><option>普及+</option><option>提高-</option><option>提高</option>
          </select>
        </label>
        <label>标签<input name="tags" placeholder="字符串,模拟"></label>
        <label>题目描述<textarea name="description" required placeholder="描述题目背景和要求"></textarea></label>
        <label>样例输入<textarea name="sampleInput" required></textarea></label>
        <label>样例输出<textarea name="sampleOutput" required></textarea></label>
        <label>测试点 JSON<textarea name="testsJson" placeholder='[{"input":"1 2","output":"3"}]'></textarea></label>
        <button class="primary-button" type="submit">保存题目</button>
      </form>
    `;
  }

  function renderDataTools() {
    return `
      <div class="data-tools">
        <textarea id="adminDataBox" class="data-box" spellcheck="false" placeholder="localStorage JSON"></textarea>
        <div class="admin-actions">
          <button class="secondary-button" id="exportData" type="button">导出数据</button>
          <button class="secondary-button" id="importData" type="button">导入数据</button>
          <button class="secondary-button danger-button" id="resetData" type="button">重置演示数据</button>
        </div>
      </div>
    `;
  }

  function renderLeadList() {
    if (!store.leads.length) return `<div class="empty">暂无咨询线索。前台提交预约测评后会显示在这里。</div>`;
    return `
      <div class="lead-list">
        ${store.leads.map((lead) => `
          <article class="lead-item">
            <div>
              <strong>${escapeHtml(lead.studentName)}</strong>
              <span>${escapeHtml(lead.grade)} · ${escapeHtml(lead.base)} · ${escapeHtml(lead.goal)}</span>
            </div>
            <p>${escapeHtml(lead.note || "未填写补充说明")}</p>
            <small>${escapeHtml(lead.contact)}${lead.preferredTime ? ` · ${escapeHtml(lead.preferredTime)}` : ""} · ${timeAgo(lead.createdAt)}</small>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderLoginModal() {
    if (!ui.loginOpen) return "";
    return `
      <div class="modal-backdrop" role="presentation">
        <form class="modal" id="loginForm">
          <button class="icon-button close-button" id="closeLogin" type="button" title="关闭">×</button>
          <h2>${store.user ? "账户" : "登录"}</h2>
          ${store.user ? `
            <p class="muted">当前用户：${escapeHtml(store.user.name)} · ${store.user.role === "admin" ? "管理员" : "队员"}</p>
            <button class="secondary-button" id="logoutButton" type="button">退出登录</button>
          ` : `
            <label>用户名<input name="username" required placeholder="admin 可进入管理台"></label>
            <button class="primary-button" type="submit">进入系统</button>
          `}
        </form>
      </div>
    `;
  }

  function bindCommon() {
    on("#themeToggle", "click", () => {
      ui.theme = ui.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveUi();
      render();
    });
    on("#navToggle", "click", () => {
      document.body.classList.toggle("nav-open");
    });
    on("#loginButton", "click", () => {
      ui.loginOpen = true;
      saveUi();
      render();
    });
    on("#closeLogin", "click", () => {
      ui.loginOpen = false;
      saveUi();
      render();
    });
    on("#logoutButton", "click", () => {
      store.user = null;
      ui.loginOpen = false;
      saveStore();
      saveUi();
      render();
    });
    on("#loginForm", "submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const name = String(data.get("username") || "").trim();
      if (!name) return;
      store.user = { name, role: name.toLowerCase().includes("admin") ? "admin" : "member" };
      ui.loginOpen = false;
      saveStore();
      saveUi();
      render();
    });
    on("#globalSearch", "keydown", (event) => {
      if (event.key !== "Enter") return;
      ui.problemQuery = event.currentTarget.value.trim();
      saveUi();
      location.hash = "#/problems";
    });
    bindFavorites();
  }

  function bindLeadForm() {
    on("#leadForm", "submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const lead = {
        id: `L${Date.now()}`,
        studentName: String(data.get("studentName") || "").trim(),
        grade: String(data.get("grade") || "").trim(),
        base: String(data.get("base") || "").trim(),
        goal: String(data.get("goal") || "").trim(),
        contact: String(data.get("contact") || "").trim(),
        preferredTime: String(data.get("preferredTime") || "").trim(),
        note: String(data.get("note") || "").trim(),
        createdAt: Date.now()
      };
      if (!lead.studentName || !lead.grade || !lead.contact) return;
      store.leads.unshift(lead);
      saveStore();
      form.reset();
      const result = document.getElementById("leadResult");
      if (result) result.textContent = "已保存测评信息，管理台可查看。";
    });
  }

  function bindPage(current) {
    if (current.name === "home" || current.name === "teaching") bindLeadForm();
    if (current.name === "problems") bindProblemFilters();
    if (current.name === "problem") bindProblemWorkspace(current.id);
    if (current.name === "submission") bindSubmissionDetail(current.id);
    if (current.name === "status") bindStatusFilters();
    if (current.name === "discuss") bindThreadForm();
    if (current.name === "admin") bindAdmin();
  }

  function bindFavorites() {
    document.querySelectorAll("[data-favorite]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.favorite;
        const set = new Set(store.favorites);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        store.favorites = Array.from(set);
        saveStore();
        render();
      });
    });
  }

  function bindProblemFilters() {
    on("#problemQuery", "input", (event) => {
      ui.problemQuery = event.currentTarget.value.trim();
      saveUi();
      render();
    });
    on("#difficultyFilter", "change", (event) => {
      ui.difficulty = event.currentTarget.value;
      saveUi();
      render();
    });
    on("#tagFilter", "change", (event) => {
      ui.tag = event.currentTarget.value;
      saveUi();
      render();
    });
    on("#problemStateFilter", "change", (event) => {
      ui.problemState = event.currentTarget.value;
      saveUi();
      render();
    });
    on("#problemSort", "change", (event) => {
      ui.problemSort = event.currentTarget.value;
      saveUi();
      render();
    });
    on("#resetFilters", "click", () => {
      ui.problemQuery = "";
      ui.difficulty = "全部";
      ui.tag = "全部";
      ui.problemState = "全部";
      ui.problemSort = "题号升序";
      saveUi();
      render();
    });
  }

  function bindStatusFilters() {
    on("#statusFilter", "change", (event) => {
      ui.status = event.currentTarget.value;
      saveUi();
      render();
    });
    on("#statusQuery", "input", (event) => {
      ui.statusQuery = event.currentTarget.value.trim();
      saveUi();
      render();
    });
    on("#resetStatusFilters", "click", () => {
      ui.status = "全部";
      ui.statusQuery = "";
      saveUi();
      render();
    });
  }

  function bindProblemWorkspace(problemId) {
    const problem = getProblem(problemId);
    const editor = document.getElementById("codeEditor");
    const languageSelect = document.getElementById("languageSelect");
    if (!problem || !editor || !languageSelect) return;

    editor.addEventListener("input", () => {
      localStorage.setItem(draftKey(problemId, languageSelect.value), editor.value);
    });
    languageSelect.addEventListener("change", () => {
      localStorage.setItem(`language-${problemId}`, languageSelect.value);
      editor.value = localStorage.getItem(draftKey(problemId, languageSelect.value)) || templateFor(problem, languageSelect.value);
      localStorage.setItem(draftKey(problemId, languageSelect.value), editor.value);
    });
    on("#loadTemplate", "click", () => {
      editor.value = templateFor(problem, languageSelect.value);
      localStorage.setItem(draftKey(problemId, languageSelect.value), editor.value);
    });
    on("#runSamples", "click", async () => {
      const resultBox = document.getElementById("sampleResult");
      resultBox.className = "sample-result";
      resultBox.textContent = "正在运行样例...";
      const result = await judge(problem, editor.value, languageSelect.value, problem.samples);
      resultBox.className = `sample-result ${result.status === "Accepted" ? "accepted" : "failed"}`;
      resultBox.innerHTML = `<strong>${escapeHtml(result.status)}</strong><p>${escapeHtml(result.detail)}</p>`;
    });
    on("#runCustom", "click", async () => {
      const resultBox = document.getElementById("customResult");
      const input = document.getElementById("customInput").value;
      const expected = document.getElementById("expectedOutput").value;
      resultBox.className = "sample-result";
      resultBox.textContent = "正在运行自测...";
      const result = await runCustomCase(problem, editor.value, languageSelect.value, input);
      const hasExpected = expected.trim().length > 0 && result.output != null;
      const matched = hasExpected ? normalizeOutput(result.output) === normalizeOutput(expected) : result.status === "Finished";
      resultBox.className = `sample-result ${matched ? "accepted" : "failed"}`;
      resultBox.innerHTML = `
        <strong>${escapeHtml(hasExpected ? (matched ? "Match" : "Output Mismatch") : result.status)}</strong>
        <p>${escapeHtml(hasExpected ? `${result.detail}；已和期望输出对比` : result.detail)}</p>
        ${result.output != null ? `<pre>${escapeHtml(result.output)}</pre>` : ""}
      `;
    });
    on("#problemNote", "input", (event) => {
      store.notes[problemId] = event.currentTarget.value;
      saveStore();
    });
    on("#submitForm", "submit", async (event) => {
      event.preventDefault();
      const language = languageSelect.value;
      const code = editor.value;
      const submission = {
        id: `S${Date.now()}`,
        problemId,
        problemTitle: problem.title,
        user: currentUserName(),
        language,
        status: "Waiting",
        score: 0,
        time: 0,
        memory: 0,
        code,
        createdAt: Date.now(),
        detail: "等待进入评测队列"
      };
      store.submissions.unshift(submission);
      saveStore();
      render();
      await delay(350);
      updateSubmission(submission.id, { status: "Judging", detail: "正在运行测试点" });
      render();
      const result = await judge(problem, code, language, problem.tests);
      updateSubmission(submission.id, result);
      render();
      location.hash = `#/submission/${encodeURIComponent(submission.id)}`;
    });
  }

  function bindSubmissionDetail(id) {
    on("#copyToDraft", "click", (event) => {
      const submission = getSubmission(id);
      if (!submission) return;
      const problemId = event.currentTarget.dataset.problem;
      const language = event.currentTarget.dataset.language;
      localStorage.setItem(`language-${problemId}`, language);
      localStorage.setItem(draftKey(problemId, language), submission.code || "");
      location.hash = `#/problem/${problemId}`;
    });
  }

  function bindThreadForm() {
    on("#threadForm", "submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const title = String(data.get("title") || "").trim();
      if (!title) return;
      store.discussions.unshift({
        id: `D${Date.now()}`,
        title,
        node: String(data.get("node") || "题解讨论"),
        author: currentUserName(),
        replies: 0,
        createdAt: Date.now()
      });
      saveStore();
      render();
    });
  }

  function bindAdmin() {
    on("#adminLogin", "click", () => {
      ui.loginOpen = true;
      saveUi();
      render();
    });
    on("#adminProblemForm", "submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const id = nextProblemId();
      const sampleInput = String(data.get("sampleInput") || "");
      const sampleOutput = String(data.get("sampleOutput") || "");
      const tests = parseTestsJson(String(data.get("testsJson") || ""), sampleInput, sampleOutput);
      store.customProblems.push({
        id,
        title: String(data.get("title") || "未命名题目").trim(),
        difficulty: String(data.get("difficulty") || "入门"),
        tags: String(data.get("tags") || "自定义").split(",").map((item) => item.trim()).filter(Boolean),
        timeLimit: 1,
        memoryLimit: 128,
        source: "本地管理台",
        accepted: 0,
        submitted: 0,
        description: String(data.get("description") || ""),
        input: "见题目描述。",
        output: "见题目描述。",
        constraints: "自定义题目。",
        samples: [{ input: sampleInput, output: sampleOutput }],
        tests
      });
      saveStore();
      location.hash = `#/problem/${id}`;
    });
    on("#exportData", "click", () => {
      const box = document.getElementById("adminDataBox");
      box.value = JSON.stringify(store, null, 2);
      box.focus();
    });
    on("#importData", "click", () => {
      const box = document.getElementById("adminDataBox");
      try {
        store = normalizeStore(JSON.parse(box.value));
        saveStore();
        render();
      } catch (error) {
        box.value = `导入失败：${error.message}`;
      }
    });
    on("#resetData", "click", () => {
      if (!confirm("确定重置本地演示数据？")) return;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      localStorage.removeItem(UI_KEY);
      localStorage.removeItem(LEGACY_UI_KEY);
      store = loadStore();
      ui = loadUi();
      applyTheme();
      render();
    });
  }

  function updateSubmission(id, patch) {
    store.submissions = store.submissions.map((item) => item.id === id ? { ...item, ...patch } : item);
    saveStore();
  }

  async function judge(problem, code, language, tests) {
    if (!code.trim()) {
      return { status: "Compile Error", score: 0, time: 0, memory: 0, detail: "代码为空" };
    }
    if (language === "JavaScript") return runJavaScriptJudge(problem, code, tests || problem.tests);
    await delay(500);
    if (code.length < 30 || /todo|pass/i.test(code)) {
      return { status: "Compile Error", score: 0, time: 0, memory: 0, detail: "静态版无法编译该语言，当前代码也不像完整题解" };
    }
    return {
      status: "Accepted",
      score: 100,
      time: 12 + Math.floor(Math.random() * 120),
      memory: 32 + Math.floor(Math.random() * 96),
      detail: "非 JavaScript 语言在静态版中按演示队列生成结果",
      cases: (tests || problem.tests || []).map((test, index) => ({
        index: index + 1,
        status: "Accepted",
        time: 12 + index * 3,
        input: test.input,
        expected: test.output,
        actual: test.output
      }))
    };
  }

  async function runCustomCase(problem, code, language, input) {
    if (!code.trim()) {
      return { status: "Compile Error", output: "", time: 0, memory: 0, detail: "代码为空" };
    }
    if (language !== "JavaScript") {
      await delay(300);
      return { status: "Unsupported", output: "", time: 0, memory: 0, detail: "静态版只支持 JavaScript 自测运行" };
    }
    return runJavaScriptOnce(problem, code, input);
  }

  function runJavaScriptOnce(problem, code, input) {
    return new Promise((resolve) => {
      const workerCode = `
        self.onmessage = async function (event) {
          const payload = event.data;
          try {
            const factory = new Function('"use strict";\\n' + payload.code + '\\n; return typeof solve === "function" ? solve : null;');
            const solve = factory();
            if (typeof solve !== "function") throw new Error("请提供 solve(input) 函数");
            const started = performance.now();
            const output = await Promise.resolve(solve(payload.input));
            const used = Math.max(1, Math.ceil(performance.now() - started));
            self.postMessage({
              status: "Finished",
              output: String(output == null ? "" : output),
              time: used,
              memory: Math.max(16, Math.ceil(payload.code.length / 1024) + 24),
              detail: "运行完成，用时 " + used + "ms"
            });
          } catch (error) {
            self.postMessage({
              status: "Runtime Error",
              output: "",
              time: 0,
              memory: 0,
              detail: error && error.message ? error.message : "运行时错误"
            });
          }
        };
      `;
      const blob = new Blob([workerCode], { type: "application/javascript" });
      const workerUrl = URL.createObjectURL(blob);
      const worker = new Worker(workerUrl);
      const timeout = setTimeout(() => {
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve({ status: "Time Limit Exceeded", output: "", time: problem.timeLimit * 1000, memory: 0, detail: "超过本题时间限制" });
      }, Math.max(1000, problem.timeLimit * 1000));
      worker.onmessage = (event) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve(event.data);
      };
      worker.onerror = (event) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve({ status: "Runtime Error", output: "", time: 0, memory: 0, detail: event.message || "运行时错误" });
      };
      worker.postMessage({ code, input });
    });
  }

  function runJavaScriptJudge(problem, code, tests) {
    return new Promise((resolve) => {
      const workerCode = `
        self.onmessage = async function (event) {
          const payload = event.data;
          const normalize = function (value) {
            return String(value == null ? "" : value)
              .replace(/\\r\\n/g, "\\n")
              .trim()
              .split("\\n")
              .map(function (line) { return line.trimEnd(); })
              .join("\\n");
          };
          try {
            const factory = new Function('"use strict";\\n' + payload.code + '\\n; return typeof solve === "function" ? solve : null;');
            const solve = factory();
            if (typeof solve !== "function") throw new Error("请提供 solve(input) 函数");
            let maxTime = 0;
            const cases = [];
            for (let i = 0; i < payload.tests.length; i++) {
              const started = performance.now();
              const actual = await Promise.resolve(solve(payload.tests[i].input));
              const used = performance.now() - started;
              maxTime = Math.max(maxTime, used);
              if (normalize(actual) !== normalize(payload.tests[i].output)) {
                cases.push({
                  index: i + 1,
                  status: "Wrong Answer",
                  time: Math.ceil(used),
                  input: payload.tests[i].input,
                  expected: payload.tests[i].output,
                  actual: String(actual == null ? "" : actual)
                });
                self.postMessage({
                  status: "Wrong Answer",
                  score: Math.floor((i / payload.tests.length) * 100),
                  time: Math.ceil(maxTime),
                  memory: Math.max(16, Math.ceil(payload.code.length / 1024) + 24),
                  detail: "第 " + (i + 1) + " 个测试点答案错误",
                  cases: cases
                });
                return;
              }
              cases.push({
                index: i + 1,
                status: "Accepted",
                time: Math.ceil(used),
                input: payload.tests[i].input,
                expected: payload.tests[i].output,
                actual: String(actual == null ? "" : actual)
              });
            }
            self.postMessage({
              status: "Accepted",
              score: 100,
              time: Math.max(1, Math.ceil(maxTime)),
              memory: Math.max(16, Math.ceil(payload.code.length / 1024) + 24),
              detail: "通过 " + payload.tests.length + " 个测试点",
              cases: cases
            });
          } catch (error) {
            self.postMessage({
              status: "Runtime Error",
              score: 0,
              time: 0,
              memory: 0,
              detail: error && error.message ? error.message : "运行时错误"
            });
          }
        };
      `;
      const blob = new Blob([workerCode], { type: "application/javascript" });
      const workerUrl = URL.createObjectURL(blob);
      const worker = new Worker(workerUrl);
      const timeout = setTimeout(() => {
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve({ status: "Time Limit Exceeded", score: 0, time: problem.timeLimit * 1000, memory: 0, detail: "超过本题时间限制" });
      }, Math.max(1000, problem.timeLimit * 1000));
      worker.onmessage = (event) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve(event.data);
      };
      worker.onerror = (event) => {
        clearTimeout(timeout);
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
        resolve({ status: "Runtime Error", score: 0, time: 0, memory: 0, detail: event.message || "运行时错误" });
      };
      worker.postMessage({ code, tests: tests || [] });
    });
  }

  function templateFor(problem, language) {
    if (language === "JavaScript") return jsTemplates[problem.id] || `function solve(input) {
  return ${JSON.stringify(problem.samples && problem.samples[0] ? problem.samples[0].output : "")};
}`;
    if (language === "C++17") return `#include <bits/stdc++.h>
using namespace std;

int main() {
  ios::sync_with_stdio(false);
  cin.tie(nullptr);

  // TODO: solve ${problem.id}
  return 0;
}`;
    return `import sys

def solve(data: str) -> str:
    # TODO: solve ${problem.id}
    return ""

if __name__ == "__main__":
    print(solve(sys.stdin.read()))`;
  }

  function draftKey(problemId, language) {
    return `draft-${problemId}-${language}`;
  }

  function problemStats(problem) {
    const local = store.submissions.filter((item) => item.problemId === problem.id);
    const accepted = problem.accepted + local.filter((item) => item.status === "Accepted").length;
    const submitted = problem.submitted + local.length;
    return { accepted, submitted, rate: Math.round((accepted / Math.max(submitted, 1)) * 100) };
  }

  function problemSorter(sortName) {
    return (a, b) => {
      const statsA = problemStats(a);
      const statsB = problemStats(b);
      if (sortName === "题号降序") return b.id.localeCompare(a.id, "zh-CN", { numeric: true });
      if (sortName === "通过率高") return statsB.rate - statsA.rate || a.id.localeCompare(b.id, "zh-CN", { numeric: true });
      if (sortName === "通过率低") return statsA.rate - statsB.rate || a.id.localeCompare(b.id, "zh-CN", { numeric: true });
      if (sortName === "提交最多") return statsB.submitted - statsA.submitted || a.id.localeCompare(b.id, "zh-CN", { numeric: true });
      return a.id.localeCompare(b.id, "zh-CN", { numeric: true });
    };
  }

  function problemState(problemId) {
    const list = store.submissions.filter((item) => item.problemId === problemId && item.user === currentUserName());
    if (list.some((item) => item.status === "Accepted")) return "solved";
    if (list.length) return "tried";
    return store.favorites.includes(problemId) ? "favorite" : "todo";
  }

  function solvedProblemIds(userName) {
    return new Set(store.submissions.filter((item) => item.user === userName && item.status === "Accepted").map((item) => item.problemId));
  }

  function pickNextProblem() {
    const list = allProblems();
    const next = list.find((problem) => problemState(problem.id) !== "solved") || list[0];
    return { problem: next, state: problemState(next.id) };
  }

  function favoriteButton(problemId) {
    const active = store.favorites.includes(problemId);
    return `<button class="fav-button ${active ? "active" : ""}" data-favorite="${escapeHtml(problemId)}" type="button" title="${active ? "取消收藏" : "收藏题目"}">${active ? "已收藏" : "收藏"}</button>`;
  }

  function stateLabel(state) {
    return { solved: "AC", tried: "尝试", favorite: "收藏", todo: "未做" }[state] || "未做";
  }

  function nextProblemId() {
    const max = allProblems().reduce((value, problem) => {
      const match = /^P(\d+)$/.exec(problem.id);
      return match ? Math.max(value, Number(match[1])) : value;
    }, 1000);
    return `P${max + 1}`;
  }

  function parseTestsJson(value, sampleInput, sampleOutput) {
    if (!value.trim()) return [{ input: sampleInput, output: sampleOutput }];
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) throw new Error("测试点必须是数组");
      const tests = parsed.map((item) => ({
        input: String(item.input == null ? "" : item.input),
        output: String(item.output == null ? "" : item.output)
      })).filter((item) => item.input || item.output);
      return tests.length ? tests : [{ input: sampleInput, output: sampleOutput }];
    } catch (error) {
      alert(`测试点 JSON 无效：${error.message}`);
      return [{ input: sampleInput, output: sampleOutput }];
    }
  }

  function normalizeOutput(value) {
    return String(value == null ? "" : value)
      .replace(/\r\n/g, "\n")
      .trim()
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n");
  }

  function shortText(value) {
    const text = String(value == null ? "" : value);
    return text.length > 420 ? `${text.slice(0, 420)}\n...` : text;
  }

  function option(value, selected) {
    return `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(value)}</option>`;
  }

  function difficultyBadge(value) {
    const key = value.replace("+", "plus").replace("-", "minus");
    return `<span class="difficulty ${key}">${escapeHtml(value)}</span>`;
  }

  function statusBadge(value) {
    const key = value.toLowerCase().replaceAll(" ", "-");
    return `<span class="status-pill ${key}">${escapeHtml(value)}</span>`;
  }

  function tag(value) {
    return `<span class="tag">${escapeHtml(value)}</span>`;
  }

  function queueCount() {
    return store.submissions.filter((item) => item.status === "Waiting" || item.status === "Judging").length;
  }

  function spark(seed) {
    return Array.from({ length: 9 }, (_, index) => {
      const value = 20 + ((seed * 17 + index * 13) % 65);
      return `<span style="height:${value}%"></span>`;
    }).join("");
  }

  function timeAgo(time) {
    const seconds = Math.max(1, Math.floor((Date.now() - time) / 1000));
    if (seconds < 60) return `${seconds} 秒前`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} 分钟前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} 小时前`;
    const days = Math.floor(hours / 24);
    return `${days} 天前`;
  }

  function on(selector, eventName, handler) {
    const element = document.querySelector(selector);
    if (element) element.addEventListener(eventName, handler);
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
