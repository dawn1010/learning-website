---
title: "LeetCode 数组"
date: 2026-07-19
tags: ["LeetCode"]
summary: "注意对循环是否结束的判断要放到修改left与right之前。 处理复杂问题注意数组越界 时间复杂度：Ologn 双指针法（快慢指针法）：通过一个快指针和慢指针在一个for循环下完成两个for循环的工作。 在数组和链表的操作中是非常常见的，很"
draft: false
---

# 二分查找

注意对循环是否结束的判断要放到修改left与right之前。

处理复杂问题注意数组越界

时间复杂度：O(logn)

# 双指针法（快慢指针法）

双指针法（快慢指针法）：通过一个快指针和慢指针在一个for循环下完成两个for循环的工作。

在数组和链表的操作中是非常常见的，很多考察数组、链表、字符串等操作的面试题，都使用双指针法。

# 滑动窗口

滑动窗口的精妙之处在于根据当前子序列和大小的情况，不断调节子序列的起始位置。从而将O(n^2)的暴力解法降为O(n)。

## [209. 长度最小的子数组](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fminimum-size-subarray-sum%2F)

给定一个含有 `n`** **个正整数的数组和一个正整数 `target`** 。**

找出该数组中满足其总和大于等于** **`target`** **的长度最小的 子数组 `[nums(l), nums(l+1), ..., nums(r-1), nums(r)]` ，并返回其长度**。**如果不存在符合条件的子数组，返回 `0` 。

**示例 1：**

**输入：**target = 7, nums = [2,3,1,2,4,3]
**输出：**2
**解释：**子数组 [4,3] 是该条件下的长度最小的子数组。

**示例 2：**

**输入：**target = 4, nums = [1,4,4]
**输出：**1

**示例 3：**

**输入：**target = 11, nums = [1,1,1,1,1,1,1,1]
**输出：**0

解：

```mermaid
class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int i = 0;
        int sum = 0;
        int length = 0;
        int results = nums.length + 1;
        
        for (int j = 0; j < nums.length; j++) {
                sum += nums[j];
                 while (sum >= target) {
                    length = j - i + 1;
                    results = results < length ? results : length;
                    sum -= nums[i++];
                }
        }
         return results == nums.length + 1 ? 0 : results;
    }
}
```

## 



代码

测试用例

测试结果

测试结果

## [904. 水果成篮](https%3A%2F%2Fleetcode.cn%2Fproblems%2Ffruit-into-baskets%2F)

你正在探访一家农场，农场从左到右种植了一排果树。这些树用一个整数数组 `fruits` 表示，其中 `fruits[i]` 是第 `i` 棵树上的水果 **种类** 。

你想要尽可能多地收集水果。然而，农场的主人设定了一些严格的规矩，你必须按照要求采摘水果：

- 你只有 **两个** 篮子，并且每个篮子只能装 **单一类型** 的水果。每个篮子能够装的水果总量没有限制。
- 你可以选择任意一棵树开始采摘，你必须从 **每棵** 树（包括开始采摘的树）上 **恰好摘一个水果** 。采摘的水果应当符合篮子中的水果类型。每采摘一次，你将会向右移动到下一棵树，并继续采摘。
- 一旦你走到某棵树前，但水果不符合篮子的水果类型，那么就必须停止采摘。
给你一个整数数组 `fruits` ，返回你可以收集的水果的 **最大** 数目。

**示例 1：**

**输入：**fruits = [***1,2,1***]
**输出：**3
**解释：**可以采摘全部 3 棵树。

**示例 2：**

**输入：**fruits = [0,***1,2,2***]
**输出：**3
**解释：**可以采摘 [1,2,2] 这三棵树。
如果从第一棵树开始采摘，则只能采摘 [0,1] 这两棵树。

**示例 3：**

**输入：**fruits = [1,***2,3,2,2***]
**输出：**4
**解释：**可以采摘 [2,3,2,2] 这四棵树。
如果从第一棵树开始采摘，则只能采摘 [1,2] 这两棵树。

**示例 4：**

**输入：**fruits = [3,3,3,***1,2,1,1,2***,3,3,4]
**输出：**5
**解释：**可以采摘 [1,2,1,1,2] 这五棵树。

解：注意last的应用

```vim
class Solution {
    public int totalFruit(int[] fruits) {
        int A=fruits[0],B= -1;
        int left = 0,last = 0;
        int length = 1;
        for(int right = 1;right < fruits.length ; right ++){
            if(fruits[right] != A && fruits[right] != B){
                left = last;
                A = fruits[left];
                B = fruits[right];
            }
            if(fruits[right] != fruits [right - 1]){
                last = right;//水果类型变换的节点
            }
            length = length >= (right - left + 1) ? length : (right - left + 1);
        }
        return length;
    }
}
```

## [76. 最小覆盖子串](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fminimum-window-substring%2F)

提示

给定两个字符串 `s` 和 `t`，长度分别是 `m` 和 `n`，返回 s 中的 **最短窗口 **子串，使得该子串包含 `t` 中的每一个字符（**包括重复字符**）。如果没有这样的子串，返回空字符串* *`""`。

测试用例保证答案唯一。

 

**示例 1：**

**输入：**s = "ADOBECODEBANC", t = "ABC"
**输出：**"BANC"
**解释：**最小覆盖子串 "BANC" 包含来自字符串 t 的 'A'、'B' 和 'C'。

**示例 2：**

**输入：**s = "a", t = "a"
**输出：**"a"
**解释：**整个字符串 s 是最小覆盖子串。

**示例 3:**

**输入:** s = "a", t = "aa"
**输出:** ""
**解释:** t 中两个字符 'a' 均应包含在 s 的子串中，
因此没有符合条件的子字符串，返回空字符串。

 

**提示：**

- `m == s.length`
- `n == t.length`
- `1 <= m, n <= 10(5)`
- `s` 和 `t` 由英文字母组成
 

**进阶：**你能设计一个在 `O(m + n)` 时间内解决此问题的算法吗？

解：

这思路好牛逼。注意对right进入窗口时，cnt[x]--的理解，使得非子串字符对应-1.

```yaml
class Solution {
    public String minWindow(String S, String t) {
        int[] cnt = new int[128];  // ASCII码表范围
        int less = 0;
        for (char c : t.toCharArray()) {
            if (cnt[c] == 0) {
                less++; // 有 less 种字母
            }
            cnt[c]++;//记录t中该字符的数量
        }

        char[] s = S.toCharArray();
        int m = s.length;
        int ansLeft = -1;
        int ansRight = m;

        int left = 0;
        for (int right = 0; right < m; right++) { // 移动子串右端点
            char c = s[right]; // 右端点字母
            cnt[c]--; // 右端点字母移入子串
            if (cnt[c] == 0) { 
                // 原来窗口内 c 的出现次数比 t 的少，现在一样多
                less--;
            }
            while (less == 0) { // 涵盖：所有字母的出现次数都是 >=
                if (right - left < ansRight - ansLeft) { // 找到更短的子串
                    ansLeft = left; // 记录此时的左右端点
                    ansRight = right;
                }
                char x = s[left]; // 左端点字母
                if (cnt[x] == 0) {
                    // x 移出窗口之前，检查出现次数，
                    // 如果窗口内 x 的出现次数和 t 一样，
                    // 那么 x 移出窗口后，窗口内 x 的出现次数比 t 的少
                    less++;
                }
                cnt[x]++; // 左端点字母移出子串
                left++;
            }
        }

        return ansLeft < 0 ? "" : S.substring(ansLeft, ansRight + 1);
    }
}
作者：灵茶山艾府
链接：https://leetcode.cn/problems/minimum-window-substring/solutions/2713911/liang-chong-fang-fa-cong-o52mn-dao-omnfu-3ezz/
来源：力扣（LeetCode）
著作权归作者所有。商业转载请联系作者获得授权，非商业转载请注明出处。讲解
```



# 模拟行为

循环不变量原则  

指在循环开始前及每次迭代后始终为真的条件属性。

该概念通过初始化（循环前成立）、保持（每次迭代后仍成立）、终止（循环结束后导出正确性）三个条件证明算法正确性，与数学归纳法原理相似

循环不变量定义:

在循环执行过程中，在每一次迭代（通常在循环体开始或结束处）所满足的某个条件称为循环不变量。

--真正解决题目的代码都是简洁的，或者有原则性的。

# 前缀和

先统计好，前n行的和 q[n]，如果要求矩阵 a行 到 b行 之间的总和，那么就 q[b] - q[a - 1]就好。

# 要多熟悉acm模式准备面试



