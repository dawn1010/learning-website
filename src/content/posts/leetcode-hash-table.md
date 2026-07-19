---
title: "LeetCode 哈希表"
date: 2026-07-19
tags: ["LeetCode"]
summary: "哈希表是根据关键码的值而直接进行访问的数据结构。 一般哈希表都是用来快速判断一个元素是否出现集合里。 映射到哈希表涉及到了hash function ，也就是哈希函数。 /images/feishu/IVHybqbZBoEwPVxI2XVc"
draft: false
---

# 理论基础

哈希表是根据关键码的值而直接进行访问的数据结构。

一般哈希表都是用来快速判断一个元素是否出现集合里。

映射到哈希表涉及到了hash function ，也就是哈希函数。



![](/images/feishu/IVHybqbZBoEwPVxI2XVcATLc.png)

## 哈希碰撞：

拉链法和线性探测法。

### 拉链法

![](/images/feishu/SLvRbpLTromMVAxhkSKcriAP.png)

数据规模是dataSize， 哈希表的大小为tableSize）

其实拉链法就是要选择适当的哈希表的大小，这样既不会因为数组空值而浪费大量内存，也不会因为链表太长而在查找上浪费太多时间。

### 线性探测法

一定要保证tableSize大于dataSize。 我们需要依靠哈希表中的空位来解决碰撞问题。

例如冲突的位置，放了小李，那么就向下找一个空位放置小王的信息。

![](/images/feishu/MiHSboSRVo4uYyxWfdpcrbrN.png)

## 常见的三种哈希结构

当我们想使用哈希法来解决问题的时候，我们一般会选择如下三种数据结构。

- 数组
- set （集合）
- map(映射)
## 总结

总结一下，当我们遇到了要快速判断一个元素是否出现集合里的时候，就要考虑哈希法。

但是哈希法也是牺牲了空间换取了时间，因为我们要使用额外的数组，set或者是map来存放数据，才能实现快速的查找。

如果在做面试题目的时候遇到需要判断一个元素是否出现过的场景也应该第一时间想到哈希法！

# [242. 有效的字母异位词](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fvalid-anagram%2F)

一个数组的事

```yaml
class Solution {
    public boolean isAnagram(String s, String t) {
        int[] cnt = new int[26];
        for(char c : s.toCharArray()){
            cnt[c - 97]++;
        }
        for(char d : t.toCharArray()){
            cnt[d - 97]--;
        }
        for(int i = 0; i < 26; i++){
            if(cnt[i] != 0){
                return false;
            }
        }
        return true;
        
    }
}
```

# [49. 字母异位词分组](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fgroup-anagrams%2F)

##  computeIfAbsent方法

`m.computeIfAbsent(key, function)`

- 如果key不存在：执行function创建新值，放入map
- 如果key存在：直接返回对应的value
- `_ -> new ArrayList<>()` 是一个Lambda表达式，创建新的ArrayList
`_`：表示"我不关心key参数是什么"

## Lambda表达式基础

Lambda表达式是简洁的匿名函数（没有名称的函数）

语法格式：

`(参数) -> { 表达式/代码块 }`

```pascal
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> m = new HashMap<>();
        for (String s : strs) {
            // 把 s 排序，作为哈希表的 key
            char[] sortedS = s.toCharArray();
            Arrays.sort(sortedS);
            // 排序后相同的字符串分到同一组
            // computeIfAbsent：如果 key 不在哈希表中，则插入一个新的 ArrayList
            m.computeIfAbsent(new String(sortedS), _ -> new ArrayList<>()).add(s);
        }
        // 哈希表的 value 保存分组后的结果
        return new ArrayList<>(m.values()); 
    }
}
```

# [438. 找到字符串中所有字母异位词](https%3A%2F%2Fleetcode.cn%2Fproblems%2Ffind-all-anagrams-in-a-string%2F)

滑动窗口

```vim
class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        // 统计 p 的每种字母的出现次数
        int[] cntP = new int[26];
        for (char c : p.toCharArray()) {
            cntP[c - 'a']++; // 统计 p 的字母
        }

        List<Integer> ans = new ArrayList<>();
        int[] cntS = new int[26]; // 统计 s 的长为 p.length() 的子串 t 的每种字母的出现次数
        for (int right = 0; right < s.length(); right++) {
            cntS[s.charAt(right) - 'a']++; // 右端点字母进入窗口
            int left = right - p.length() + 1;
            if (left < 0) { // 窗口长度不足 p.length()
                continue;
            }
            if (Arrays.equals(cntS, cntP)) { // t 和 p 的每种字母的出现次数都相同
                ans.add(left); // t 左端点下标加入答案
            }
            cntS[s.charAt(left) - 'a']--; // 左端点字母离开窗口
        }
        return ans;
    }
}
```

# [350. 两个数组的交集 II](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fintersection-of-two-arrays-ii%2F)

最快最底层的复制数组0-k到新数组方法：

```yaml
System.arraycopy(ans, 0, newans, 0, k);
```

set：

```yaml
 //时间复杂度O(n+m+k) 空间复杂度O(n+k)
 // 其中n是数组nums1的长度，m是数组nums2的长度，k是交集元素的个数
 import java.util.HashSet;
 import java.util.Set;
 class Solution {
 public int[] intersection(int[] nums1, int[] nums2) {
 if (nums1 == null || nums1.length == 0 || nums2 == null || nums2.length == 0) {
 return new int[0];
 }
 Set<Integer> set1 = new HashSet<>();
 Set<Integer> resSet = new HashSet<>();
 //遍历数组1
 for (int i : nums1) {
            set1.add(i);
            }//遍历数组2的过程中判断哈希表中是否存在该元素
            for (int i : nums2) {
            if (set1.contains(i)) {
                resSet.add(i);
                }
                }//方法1：将结果集合转为数组
return res.stream().mapToInt(Integer::intValue).toArray();
/**
         * 将 Set<Integer> 转换为 int[] 数组：
         * 1. stream() : Collection 接口的方法，将集合转换为 Stream<Integer>
         * 2. mapToInt(Integer::intValue) : 
         *    - 中间操作，将 Stream<Integer> 转换为 IntStream
         *    - 使用方法引用 Integer::intValue，将 Integer 对象拆箱为 int 基本类型
         * 3. toArray() : 终端操作，将 IntStream 转换为 int[] 数组。
         *///方法2：另外申请一个数组存放setRes中的元素,最后返回数组
         int[] arr = new int[resSet.size()];
         int j = 0;
         for(int i : resSet){
            arr[j++] = i;
            }
            return arr;
            }
            }
```



# [202. 快乐数](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fhappy-number%2F)

题目中说了会 无限循环，那么也就是说求和的过程中，sum会重复出现，这对解题很重要！

注意取各个位数的处理

```yaml
class Solution {
    public boolean isHappy(int n) {
        Set<Integer> record = new HashSet<>();
        while(n != 1 && !record.contains(n)){
            record.add(n);
            n = getnext(n);
        }
        return n == 1;
    }
    int getnext(int n){
        int temp;
        int sum = 0;
        while(n>0){
            temp = n % 10;
            n = n / 10;
            sum += temp *temp;
        }
        return sum;
    }
}
```

# [1. 两数之和](https%3A%2F%2Fleetcode.cn%2Fproblems%2Ftwo-sum%2F)

因为本题，我们不仅要知道元素有没有遍历过，还要知道这个元素对应的下标，需要使用 key value结构来存放，key来存元素，value来存下标，那么使用map正合适。

```yaml

//使用哈希表方法2
public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> indexMap = new HashMap<>();
    
    for(int i = 0; i < nums.length; i++){
        int balance = target - nums[i];  // 记录当前的目标值的余数
        if(indexMap.containsKey(balance)){  // 查找当前的map中是否有满足要求的值
            return new int []{i, indexMap.get(balance)}; //  如果有，返回目标值
        } else{
            indexMap.put(nums[i], i); //  如果没有，把访问过的元素和下标加入map中
        }
    }
    return null;
}
```

# [454. 四数相加 II](https%3A%2F%2Fleetcode.cn%2Fproblems%2F4sum-ii%2F)

本题解题步骤：

1. 首先定义 一个unordered_map，key放a和b两数之和，value 放a和b两数之和出现的次数。
1. 遍历大A和大B数组，统计两个数组元素之和，和出现的次数，放到map中。
1. 定义int变量count，用来统计 a+b+c+d = 0 出现的次数。
1. 再遍历大C和大D数组，找到如果 0-(c+d) 在map中出现过的话，就用count把map中key对应的value也就是出现次数统计出来。
1. 最后返回统计值 count 就可以了


## `getOrDefault` 是 Map 的安全获取方法

直译：获取或默认值

作用：获取 key 对应的 value，如果 key 不存在就返回你指定的默认值

```yaml
class Solution {
    public int fourSumCount(int[] nums1, int[] nums2, int[] nums3, int[] nums4) {
        int res = 0;
        Map<Integer, Integer> map = new HashMap<Integer, Integer>();
        //统计两个数组中的元素之和，同时统计出现的次数，放入map
        for (int i : nums1) {
            for (int j : nums2) {
                int sum = i + j;
                map.put(sum, map.getOrDefault(sum, 0) + 1);
            }
        }
        //统计剩余的两个元素的和，在map中找是否存在相加为0的情况，同时记录次数
        for (int i : nums3) {
            for (int j : nums4) {
                res += map.getOrDefault(0 - i - j, 0);
            }
        }
        return res;
    }
}
```

# [15. 三数之和](https%3A%2F%2Fleetcode.cn%2Fproblems%2F3sum%2F)

其实这道题目使用哈希法并不十分合适，因为在去重的操作中有很多细节需要注意，在面试中很难直接写出没有bug的代码。

而且使用哈希法 在使用两层for循环的时候，能做的剪枝操作很有限，虽然时间复杂度是O(n^2)，也是可以在leetcode上通过，但是程序的执行时间依然比较长 。

接下来我来介绍另一个解法：双指针法，这道题目使用双指针法 要比哈希法高效一些，那么来讲解一下具体实现的思路。

### 去重逻辑的思考

#### [#](https%3A%2F%2Fwww.programmercarl.com%2F0015.%25E4%25B8%2589%25E6%2595%25B0%25E4%25B9%258B%25E5%2592%258C.html%23a%25E7%259A%2584%25E5%258E%25BB%25E9%2587%258D)a的去重

说到去重，其实主要考虑三个数的去重。 a, b ,c, 对应的就是 nums[i]，nums[left]，nums[right]

a 如果重复了怎么办，a是nums里遍历的元素，那么应该直接跳过去。

但这里有一个问题，是判断 nums[i] 与 nums[i + 1]是否相同，还是判断 nums[i] 与 nums[i-1] 是否相同。

有同学可能想，这不都一样吗。

其实不一样！

都是和 nums[i]进行比较，是比较它的前一个，还是比较它的后一个。

如果我们的写法是 这样：

```java
if (nums[i] == nums[i + 1]) { // 去重操作
    continue;
}
```

那我们就把 三元组中出现重复元素的情况直接pass掉了。 例如{-1, -1 ,2} 这组数据，当遍历到第一个-1 的时候，判断 下一个也是-1，那这组数据就pass了。

我们要做的是 不能有重复的三元组，但三元组内的元素是可以重复的！

所以这里是有两个重复的维度。

那么应该这么写：

```java
if (i > 0 && nums[i] == nums[i - 1]) {
    continue;
}
```

这么写就是当前使用 nums[i]，我们判断前一位是不是一样的元素，在看 {-1, -1 ,2} 这组数据，当遍历到 第一个 -1 的时候，只要前一位没有-1，那么 {-1, -1 ,2} 这组数据一样可以收录到 结果集里。

这是一个非常细节的思考过程。

#### [#](https%3A%2F%2Fwww.programmercarl.com%2F0015.%25E4%25B8%2589%25E6%2595%25B0%25E4%25B9%258B%25E5%2592%258C.html%23b%25E4%25B8%258Ec%25E7%259A%2584%25E5%258E%25BB%25E9%2587%258D)b与c的去重

很多同学写本题的时候，去重的逻辑多加了 对right 和left 的去重：（代码中注释部分）

```yaml
while (right > left) {
    if (nums[i] + nums[left] + nums[right] > 0) {
        right--;
        // 去重 right
        while (left < right && nums[right] == nums[right + 1]) right--;
    } else if (nums[i] + nums[left] + nums[right] < 0) {
        left++;
        // 去重 left
        while (left < right && nums[left] == nums[left - 1]) left++;
    } else {
    }
```

但细想一下，这种去重其实对提升程序运行效率是没有帮助的。

拿right去重为例，即使不加这个去重逻辑，依然根据 while (right > left) 和 if (nums[i] + nums[left] + nums[right] > 0) 去完成right-- 的操作。

多加了 while (left < right && nums[right] == nums[right + 1]) right--; 这一行代码，其实就是把 需要执行的逻辑提前执行了，但并没有减少 判断的逻辑。

最直白的思考过程，就是right还是一个数一个数的减下去的，所以在哪里减的都是一样的。

所以这种去重 是可以不加的。 仅仅是 把去重的逻辑提前了而已

### 答案

```yaml
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        Arrays.sort(nums);
    // 找出a + b + c = 0
        // a = nums[i], b = nums[left], c = nums[right]
        for (int i = 0; i < nums.length; i++) {
        // 排序之后如果第一个元素已经大于零，那么无论如何组合都不可能凑成三元组，直接返回结果就可以了
            if (nums[i] > 0) { 
                return result;
            }

            if (i > 0 && nums[i] == nums[i - 1]) {  // 去重a
                continue;
            }

            int left = i + 1;
            int right = nums.length - 1;
            while (right > left) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum > 0) {
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    result.add(Arrays.asList(nums[i], nums[left], nums[right]));
            // 去重逻辑应该放在找到一个三元组之后，对b 和 c去重
                    while (right > left && nums[right] == nums[right - 1]) right--;
                    while (right > left && nums[left] == nums[left + 1]) left++;
                    
                    right--; 
                    left++;
                }
            }
        }
        return result;
    }
}
```

# [18. 四数之和](https%3A%2F%2Fleetcode.cn%2Fproblems%2F4sum%2F)

剪枝处理

## 思路

[15.三数之和 (opens new window)](https%3A%2F%2Fprogrammercarl.com%2F0015.%25E4%25B8%2589%25E6%2595%25B0%25E4%25B9%258B%25E5%2592%258C.html)的双指针解法是一层for循环num[i]为确定值，然后循环内有left和right下标作为双指针，找到nums[i] + nums[left] + nums[right] == 0。

四数之和的双指针解法是两层for循环nums[k] + nums[i]为确定值，依然是循环内有left和right下标作为双指针，找出nums[k] + nums[i] + nums[left] + nums[right] == target的情况，三数之和的时间复杂度是O(n^2)，四数之和的时间复杂度是O(n^3) 。

那么一样的道理，五数之和、六数之和等等都采用这种解法。

二级剪枝的部分可以优化为：

```java
if (nums[k] + nums[i] > target && nums[i] >= 0) {
    break;
}
```

因为只要 nums[k] + nums[i] > target，那么 nums[i] 后面的数都是正数的话，就一定 不符合条件了。

## 答案

```vim

public class Solution {
    public List<List<Integer>> fourSum(int[] nums, int target) {
        Arrays.sort(nums);  // 排序数组
        List<List<Integer>> result = new ArrayList<>();  // 结果集
        for (int k = 0; k < nums.length; k++) {
            // 剪枝处理
            if (nums[k] > target && nums[k] >= 0) {
                break;  // 此处的break可以等价于return result;
            }
            // 对nums[k]去重
            if (k > 0 && nums[k] == nums[k - 1]) {
                continue;
            }
            for (int i = k + 1; i < nums.length; i++) {
                // 第二级剪枝
                if (nums[k] + nums[i] > target && nums[k] + nums[i] >= 0) {
                    break;  // 注意是break到上一级for循环，如果直接return result;会有遗漏
                }
                // 对nums[i]去重
                if (i > k + 1 && nums[i] == nums[i - 1]) {
                    continue;
                }
                int left = i + 1;
                int right = nums.length - 1;
                while (right > left) {
                    long sum = (long) nums[k] + nums[i] + nums[left] + nums[right];
                    if (sum > target) {
                        right--;
                    } else if (sum < target) {
                        left++;
                    } else {
                        result.add(Arrays.asList(nums[k], nums[i], nums[left], nums[right]));
                        // 对nums[left]和nums[right]去重
                        while (right > left && nums[right] == nums[right - 1]) right--;
                        while (right > left && nums[left] == nums[left + 1]) left++;
                        right--;
                        left++;
                    }
                }
            }
        }
        return result;
    }
}
```

