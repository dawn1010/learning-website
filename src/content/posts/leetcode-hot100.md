---
title: "LeetCode HOT 100 精选"
date: 2026-07-19
tags: ["LeetCode"]
summary: "给定一个仅包含 0 和 1 、大小为 rows x cols 的二维二进制矩阵，找出只包含 1 的最大矩形，并返回其面积。 /images/feishu/D6N3bSStRojmUjxUeprcJmF0.png 速度最快的单调栈 核心思想 "
draft: false
---

# [85. 最大矩形](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fmaximal-rectangle%2F)

给定一个仅包含 `0` 和 `1` 、大小为 `rows x cols` 的二维二进制矩阵，找出只包含 `1` 的最大矩形，并返回其面积。



![](/images/feishu/D6N3bSStRojmUjxUeprcJmF0.png)

**速度最快的****单调栈**



**核心思想**

对于每个柱子，我们要找到以这个柱子高度为矩形高度时，能向左和向右延伸的最大宽度。

以第一行为底的柱子高度为 [1,0,1,0,0]，最大矩形面积为 1。

a

以第三行为底的柱子高度为 [3,1,3,2,2]，最大矩形面积为 6。

以第四行为底的柱子高度为 [4,0,0,3,0]，最大矩形面积为 4。

答案为 max(1,3,6,4)=6。



- 时间复杂度：O(n)，每个元素最多入栈一次、出栈一次
- 空间复杂度：O(n)，栈的大小
- 巧妙之处：能在一次遍历中同时找到每个柱子的左右边界
这就是单调栈的精髓：维护一个递增序列，当遇到破坏递增性的元素时，就能确定之前柱子的右边界。

```yaml
class Solution {
    int maximalRectangle(char[][] matrix) {
        int n = matrix[0].length;
        int[] heights = new int[n + 1]; // 末尾多一个 0，理由见我 84 题题解
        int ans = 0;
        for (char[] row : matrix) {
            // 计算底边为 row 的柱子高度
            for (int j = 0; j < n; j++) {
                if (row[j] == '0') {
                    heights[j] = 0; // 柱子高度为 0
                } else {
                    heights[j]++; // 柱子高度加一
                }
            }
            ans = Math.max(ans, largestRectangleArea(heights)); // 调用 84 题代码
        }
        return ans;
    }

    // 84. 柱状图中最大的矩形
    private int largestRectangleArea(int[] heights) {
        int n = heights.length;
        int[] st = new int[n]; // 用数组模拟栈
        int top = -1; // 栈顶下标
        st[++top] = -1; // 在栈中只有一个数的时候，栈顶的「下面那个数」是 -1，对应 left[i] = -1 的情况
        int ans = 0;
        for (int right = 0; right < n; right++) {
            int h = heights[right];
            while (top > 0 && heights[st[top]] >= h) {
                int i = st[top--]; // 矩形的高（的下标）
                int left = st[top]; // 栈顶下面那个数就是 left
                ans = Math.max(ans, heights[i] * (right - left - 1));
            }
            st[++top] = right;
        }
        return ans;
    }
}
```

作者：灵茶山艾府

链接：https://leetcode.cn/problems/maximal-rectangle/solutions/3704011/zhi-jie-diao-yong-84-ti-dai-ma-jie-jue-p-49at/



