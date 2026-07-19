---
title: "LeetCode 字符串"
date: 2026-07-19
tags: ["LeetCode"]
summary: "https://leetcode.cn/problems/reversestringii/ 给定一个字符串 s，它包含小写字母和数字字符，请编写一个函数，将字符串中的字母字符保持不变，而将每个数字字符替换为number。 例如，对于输入字符"
draft: false
---

# 541. 反转字符串II

https://leetcode.cn/problems/reverse-string-ii/

## 位运算异或运算进行交换

给定一个字符串 s，它包含小写字母和数字字符，请编写一个函数，将字符串中的字母字符保持不变，而将每个数字字符替换为number。 例如，对于输入字符串 "a1b2c3"，函数应该将其转换为 "anumberbnumbercnumber"。



异或运算（^）有三个重要性质：

1. a ^ a = 0（任何数与自己异或等于0）
1. a ^ 0 = a（任何数与0异或等于本身）
1. 交换律和结合律：a ^ b ^ c = a ^ (b ^ c)


三步交换原理



假设 a = ch[start]，b = ch[end]：



第一步：ch[start] ^= ch[end]



```java
ch[start] = a ^ b
ch[end] = b
```



第二步：ch[end] ^= ch[start]



```java
ch[end] = b ^ (a ^ b) = b ^ a ^ b = a ^ (b ^ b) = a ^ 0 = a
ch[start] = a ^ b
```



第三步：ch[start] ^= ch[end]



```java
ch[start] = (a ^ b) ^ a = b ^ (a ^ a) = b ^ 0 = b
ch[end] = a
```



最终结果：ch[start] = b，ch[end] = a，成功交换！



完整代码示例



```yaml
class Solution {
    public void reverseString(char[] s) {
        int start = 0;
        int end = s.length - 1;
        
        while(start < end){
            // 使用异或运算交换字符
            s[start] ^= s[end];
            s[end] ^= s[start];
            s[start] ^= s[end];
            
            start++;
            end--;
        }
    }
}
```



优点和注意事项

优点：



· 不需要额外的临时变量

· 节省内存空间



注意事项：



· 只适用于整数类型（char 本质上是整数）

· 如果 start 和 end 指向同一个位置，会变成0（不过这种情况在 while 条件中已经排除了）

· 代码可读性比使用临时变量稍差



这个技巧在面试中偶尔会被问到，展示了你对位运算的理解。但在实际开发中，使用临时变量的方式更清晰易懂。

## 答案

```vim
class Solution {
    public String reverseStr(String s, int k) {
        char[] sc = s.toCharArray();

        for(int i = 0; i<sc.length;i += 2 * k){
            int start = i;
            int end = Math.min(i + k - 1,sc.length - 1);
        
        while(start < end){
            sc[start] ^= sc[end];
            sc[end] ^= sc[start];
            sc[start] ^= sc[end];
            
            start++;
            end--;
        }
        }
        return new String(sc);
    }
}
```

# 替换数字（第八期模拟笔试）

可以用双指针做，但是因为Java不能修改string，所以还是需要辅助空间，与传统方法没实质区别。

## 双指针从后向前填充：

```yaml
import java.util.Scanner;

public class Main{
    public static String solution(String s){
        int oldSize = s.length();
        int cnt = 0;
        for(int i = 0;i< oldSize;i ++){
            if(Character.isDigit(s.charAt(i))){
                cnt ++;
            }
        } 

        int newSize = oldSize + cnt * 5;
        char[] newS = new char[newSize];
        System.arraycopy(s.toCharArray(),0,newS,0,oldSize);
        for(int i = oldSize - 1 , j = newSize - 1; i < j; i --,j--){
            if(!(Character.isDigit(newS[i]))){
                newS[j] = newS[i];
            }else{
                newS[j] = 'r';
                newS[j - 1] = 'e';
                newS[j - 2] = 'b';
                newS[j - 3] = 'm';
                newS[j - 4] = 'u';
                newS[j - 5] = 'n';
                j -= 5;
            }
        }
        return new String(newS);
    }

    public static void main(String[] args){
        Scanner scr = new Scanner(System.in);
        String s = scr.next();
        System.out.print(solution(s));
        scr.close();
    }
}
```

## 传统方法

```yaml
import java.util.Scanner;

public class Main{
    public static String solution(String s){
        int oldSize = s.length();
        int cnt = 0;
        for(int i = 0;i< oldSize;i ++){
            if(Character.isDigit(s.charAt(i))){
                cnt ++;
            }
        } 
//或者这里不计算cnt  使用StringBuilder的自动扩容
//StringBuilder sb = **new** StringBuilder();
        StringBuilder sb = new StringBuilder(cnt);
        for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) {
                sb.append("number");
            } else {
                sb.append(c);
            }
        }
        return sb.toString();
    }

    public static void main(String[] args){
        Scanner scr = new Scanner(System.in);
        String s = scr.next();
        System.out.print(solution(s));
        scr.close();
    }
}
```

## 正则表达式真是太好用了！！

```yaml
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(sc.next().replaceAll("\\d", "number"));
    }
}
```

### 转义字符

在Java字符串中，反斜杠需要写两个： 正则中是 \d，Java中要写成 "\\d"

### 一、字符匹配

### 二、数量限定

### 三、位置匹配

### 四、字符类

### 五、常用组合

```yaml
// 电话号码
String phone = "1[3-9]\\d{9}";           // 手机号：1开头，第二位3-9，后面9位数字

// 邮箱
String email = "\\w+@\\w+\\.\\w+";       // 简单邮箱：xxx@xxx.xxx

// 身份证
String idCard = "\\d{17}[0-9X]";          // 18位身份证，最后一位可能是数字或X

// 中文
String chinese = "[\\u4e00-\\u9fa5]";     // 匹配单个中文字符

// IP地址
String ip = "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}";

// 网址 https? - 匹配 http 或 https（s? 表示s可有可无）
String url = "https?://[\\w\\-]+(\\.[\\w\\-]+)+[/#?]?.*$";
```

# [151. 反转字符串中的单词](https%3A%2F%2Fleetcode.cn%2Fproblems%2Freverse-words-in-a-string%2F)

### char数组三步操作 

避免了使用StringBuilder

优点：

- ✅ 三步法 + 原地操作：结合了方法一和三的优点
- ✅ 空间效率好：只在必要时创建新数组
- ✅ 代码规范：每个步骤职责明确
缺点：

- ❌ `removeExtraSpaces` 需要返回新数组
- ❌ 比方法一稍复杂
时间复杂度：O(n)

空间复杂度：O(n)

```vim
class Solution {
    public String reverseWords(String s) {
        char[] sc = reverseExtraSpaces(s);
        reverse(sc,0,sc.length - 1);
        reverseEachWords(sc);
        return new String(sc);
    }

    public char[] reverseExtraSpaces(String s){
        char[] sc = s.toCharArray();
        int slow = 0;
        for(int fast = 0; fast < s.length();fast++){
            if(sc[fast] != ' ' ){
                if(slow != 0 ){
                    sc[slow++] = ' ';
                }
                while(fast < s.length() && sc[fast] != ' ' ){
                    sc[slow++] = sc[fast++];
                }
            }
        }
        char[] newChars = new char[slow];
        System.arraycopy(sc, 0, newChars, 0, slow); 
        return newChars;
    }

    public void reverse(char[] sc ,int left,int right){
        while(left < right){
            sc[left] ^= sc[right];
            sc[right] ^=sc[left]; 
            sc[left] ^= sc[right];
            left++;
            right --;
        }
    }

    public void reverseEachWords(char[] sc){
        int start = 0;
        for(int end = 0; end <= sc.length ;end++){
            if(end == sc.length || sc[end] == ' '){
                reverse(sc, start, end - 1);
                start = end + 1;
            }
        }
    }
} 
```

# 右旋字符串（第八期模拟笔试）

字符串的右旋转操作是把字符串尾部的若干个字符转移到字符串的前面。给定一个字符串 s 和一个正整数 k，请编写一个函数，将字符串中的后面 k 个字符移到字符串的前面，实现字符串的右旋转操作。 

例如，对于输入字符串 "abcdefg" 和整数 2，函数应该将其转换为 "fgabcde"。



- 善于整体与局部的反转
```vim
import java.util.Scanner;

public class Main{
    public static void main(String[] args){
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        char[] sc = scanner.next().toCharArray();
        reverse(sc, 0 ,sc.length - 1);
        reverse(sc,0,n - 1);
        reverse(sc,n,sc.length - 1);
        System.out.println(sc);
    }

    public static void reverse(char[] sc ,int start,int end){
        int left = start,right = end;
        while(left < right){
            sc[left] ^= sc[right];
            sc[right] ^= sc[left];
            sc[left] ^= sc[right];
            right--;
            left++;
        }
    }
}
```

# [28. 找出字符串中第一个匹配项的下标](https%3A%2F%2Fleetcode.cn%2Fproblems%2Ffind-the-index-of-the-first-occurrence-in-a-string%2F)

## KMP思路

KMP的经典思想就是:当出现字符串不匹配时，可以记录一部分之前已经匹配的文本内容，利用这些信息避免从头再去做匹配。

### 什么是前缀表

写过KMP的同学，一定都写过next数组，next数组就是一个前缀表（prefix table）。

前缀表是用来回退的，它记录了模式串与主串(文本串)不匹配的时候，模式串应该从哪里开始重新匹配。

那么什么是前缀表：记录下标i之前（包括i）的字符串中，有多大长度的相同前缀后缀。

注意 字符串的前缀是指不包含最后一个字符的所有以第一个字符开头的连续子串；后缀是指不包含第一个字符的所有以最后一个字符结尾的连续子串。

### 如何计算前缀表

指针应该移动的位置。如动画所示：

![](/images/feishu/F8lGb2hAhoWCaQx9t9gcrorV.png)

以此类推： 长度为前4个字符的子串`aaba`，最长相同前后缀的长度为1。 长度为前5个字符的子串`aabaa`，最长相同前后缀的长度为2。 长度为前6个字符的子串`aabaaf`，最长相同前后缀的长度为0。

可以看出模式串与前缀表对应位置的数字表示的就是：下标i之前（包括i）的字符串中，有多大长度的相同前缀后缀。

找到的不匹配的位置， 那么此时我们要看它的前一个字符的前缀表的数值是多少。

### 前缀表与next数组

很多KMP算法的实现都是使用next数组来做回退操作，那么next数组与前缀表有什么关系呢？

next数组就可以是前缀表，但是很多实现都是把前缀表统一减一（右移一位，初始位置为-1）之后作为next数组。

这并不涉及到KMP的原理，而是具体实现，next数组既可以就是前缀表，也可以是前缀表统一减一（右移一位，初始位置为-1）。

### 使用next数组来匹配

以下我们以前缀表统一减一之后的next数组来做演示。

有了next数组，就可以根据next数组来 匹配文本串s，和模式串t了。

注意next数组是新前缀表（旧前缀表统一减一了）。

匹配过程动画如下：

![](/images/feishu/JChMbXKcnoKYSKxdnwFcrRO8.png)

### 时间复杂度分析

其中n为文本串长度，m为模式串长度，因为在匹配的过程中，根据前缀表不断调整匹配的位置，可以看出匹配的过程是O(n)，之前还要单独生成next数组，时间复杂度是O(m)。所以整个KMP算法的时间复杂度是O(n+m)的。

暴力的解法显而易见是O(n × m)，所以KMP在字符串匹配中极大地提高了搜索的效率。

### 构造next数组

```yaml
void getNext(int* next, const string& s){
    int j = -1;
    next[0] = j;
    for(int i = 1; i < s.size(); i++) {// 注意i从1开始
         while (j >= 0 && s[i] != s[j + 1]) { // 前后缀不相同了
            j = next[j]; // 向前回退
            }
         if (s[i] == s[j + 1]) { // 找到相同的前后缀
         j++;
     }
     next[i] = j; // 将j（前缀的长度）赋给next[i]
}
}
```

## 解法

### 滑动窗口

```yaml
class Solution {
    public int strStr(String haystack, String needle) {
        int m = needle.length();
        int n = haystack.length(); 
        if(m == 0){
            return 0;
        }
        if(n < m){
            return -1;
        }
        int j = 0;
        int i = 0;
        while(i< n - m + 1){
            while(i <  n - m + 1 && haystack.charAt(i) != needle.charAt(j) ){
                i++;
            }       
            if (i == n - m + 1){
                return -1;
            } 
            i++;
            j++;
            while(i<n && j < m && haystack.charAt(i) == needle.charAt(j) ){
                i++;
                j++;
            }
            if(j == m){
                return i-j;
            }else{
                i -= j-1;
                j = 0;
            }
        }   
        return -1;
    }
}
```

### 重要！！kmp前缀表不减一（更直观）

```mermaid
class Solution {
    public int strStr(String haystack, String needle) {
        int[] next = getNext(needle);

        int j = 0;
        for(int i= 0; i < haystack.length() ;i++){
            while (j > 0 && needle.charAt(j) != haystack.charAt(i)) 
                j = next[j - 1];
            if (needle.charAt(j) == haystack.charAt(i)) 
                j++;
            if (j == needle.length()) 
                return i - needle.length() + 1;
        }
        return -1;
    }

    public int[] getNext(String needle){
        int[] next = new int[needle.length()];
        int j = 0;
        next[0] = 0;
        for(int i = 1; i < needle.length();i++){
            while(j > 0 && needle.charAt(j) != needle.charAt(i)){
                j = next[j - 1];
            }
            if(needle.charAt(j) == needle.charAt(i)){
                j++;
            }
            next[i] = j;
        }
        return next;
    }
}
```

# [459. 重复的子字符串](https%3A%2F%2Fleetcode.cn%2Fproblems%2Frepeated-substring-pattern%2F)

## 思路

其实我们只需要判断，以第一个字母为开始的子串就可以，所以一个for循环获取子串的终止位置就行了。 而且遍历的时候只需要遍历到中间位置，因为子串结束位置大于中间位置的话，一定不能重复组成字符串。

### 移动匹配

判断字符串s是否由重复子串组成，只要两个s拼接在一起，里面还出现一个s的话，就说明是由重复子串组成。

### KMP

#### 为什么会使用KMP

#### 充分性证明

如果这个字符串s是由重复子串组成，那么最长相等前后缀不包含的子串是字符串s的最小重复子串。

假设 `s = "ababab"`

1. 字符串组成：
  - 这个字符串很明显是由 `"ab"` 重复 3 次构成的。最小重复子串是 `"ab"`，长度 `m = 2`。
1. 寻找最长相等前后缀：
  - 前缀：`a`, `ab`, `aba`, `abab`, `ababa` （不包含最后一个字符）
  - 后缀：`b`, `ab`, `bab`, `abab`, `babab` （不包含第一个字符）
  - 前后缀相等：我们可以看到 `"ab"` 相等，`"abab"` 也相等。
  - 最长相等前后缀：`"abab"`（长度为 4，记为 `lps = 4`）。
1. 套用结论：
  - 总长度 `n = 6`。
  - 最长相等前后缀 `lps = 4`。
  - 计算 `n - lps = 6 - 4 = 2`。
  - 这个结果 `2` 正好是最小重复子串 `"ab"` 的长度。
#### 必要性证明

最长相等前后缀不包含的子串的长度只要被 字符串s的长度整除，最长相等前后缀不包含的子串一定是最小重复子串。

## 答案

```mermaid
class Solution {
    public boolean repeatedSubstringPattern(String s) {
        int n = s.length();
        int[] next = getNext(s , n);
        if(next[n - 1] != 0 && n % (n - next[n - 1]) == 0){
            return true;
        }else{
            return false;
        }
    }

    public int[] getNext(String s , int n){
        int j = 0;
        int[] next = new int[n];
        next[0] = 0 ;
        for (int i = 1 ; i < n ;i++){
            while(j> 0 && s.charAt(j) != s.charAt(i)){
                j = next[j - 1];
            }
            if(s.charAt(j) == s.charAt(i)){
                j++;
            }
            next[i] = j;
        }
        return next;
    }
    
}
```



