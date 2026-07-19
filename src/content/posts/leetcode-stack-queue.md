---
title: "LeetCode 栈与队列"
date: 2026-07-19
tags: ["LeetCode"]
summary: "Deque 是 Java 集合框架中的一个非常重要的接口，它的全称是 \"Double Ended Queue\"，即双端队列。 Deque 是一个既可以作为队列（先进先出，FIFO）使用，也可以作为栈（后进先出，LIFO）使用的接口。 通常推"
draft: false
---

## Deque

`Deque` 是 Java 集合框架中的一个非常重要的接口，它的全称是 "Double Ended Queue"，即双端队列。

`Deque` 是一个既可以作为队列（先进先出，FIFO）使用，也可以作为栈（后进先出，LIFO）使用的接口。 通常推荐使用 `ArrayDeque` 作为它的实现类。



###  核心实现类

- `ArrayDeque`：
  - 底层实现：基于可调整大小的数组。
  - 特点：它是无容量限制的（除非你设置了JVM内存上限）。性能优异，比作为栈使用的 `Stack` 类快，也比作为队列使用的 `LinkedList` 在某些场景下快（因为数组的内存连续性更好，且 `LinkedList` 需要创建额外的节点对象）。不允许存储 `null` 元素。
  - 推荐：日常开发中最常用的 `Deque` 实现。
- `LinkedList`：
  - 底层实现：基于双向链表。
  - 特点：它也实现了 `Deque` 接口。虽然也能作为双端队列，但它主要在需要频繁在列表中间进行插入/删除操作时使用。如果只是单纯想用队列或栈的功能，`ArrayDeque` 通常是更好的选择。
---

### 方法体系：12个核心方法

`Deque` 接口提供了两套方法：一套在操作失败时抛出异常，另一套在操作失败时返回特殊值（`null` 或 `false`）。

为了方便记忆，可以将其分为头部操作和尾部操作：

#### 头部操作 (First)

#### 尾部操作 (Last)

# [232. 用栈实现队列](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fimplement-queue-using-stacks%2F)

请你仅使用两个栈实现先入先出队列。队列应当支持一般队列支持的所有操作（`push`、`pop`、`peek`、`empty`）：

实现 `MyQueue` 类：

- `void push(int x)` 将元素 x 推到队列的末尾
- `int pop()` 从队列的开头移除并返回元素
- `int peek()` 返回队列开头的元素
- `boolean empty()` 如果队列为空，返回 `true` ；否则，返回 `false`


使用栈来模拟队列的行为，如果仅仅用一个栈，是一定不行的，所以需要两个栈一个输入栈，一个输出栈，这里要注意输入栈和输出栈的关系。

下面动画模拟以下队列的执行过程：

执行语句：

queue.push(1);

queue.push(2);

queue.pop(); 注意此时的输出栈的操作

queue.push(3);

queue.push(4);

queue.pop();

queue.pop();注意此时的输出栈的操作

queue.pop();

queue.empty();

![](/images/feishu/CpVIbkNN4omMqmxPzpVcJaHg.png)

```yaml
class MyQueue {

    Stack<Integer> stackIn;
    Stack<Integer> stackOut;

    /** Initialize your data structure here. */
    public MyQueue() {
        stackIn = new Stack<>(); // 负责进栈
        stackOut = new Stack<>(); // 负责出栈
    }
    
    /** Push element x to the back of queue. */
    public void push(int x) {
        stackIn.push(x);
    }
    
    /** Removes the element from in front of queue and returns that element. */
    public int pop() {    
        dumpstackIn();
        return stackOut.pop();
    }
    
    /** Get the front element. */
    public int peek() {
        dumpstackIn();
        return stackOut.peek();
    }
    
    /** Returns whether the queue is empty. */
    public boolean empty() {
        return stackIn.isEmpty() && stackOut.isEmpty();
    }

    // 如果stackOut为空，那么将stackIn中的元素全部放到stackOut中
    private void dumpstackIn(){
        if (!stackOut.isEmpty()) return; 
        while (!stackIn.isEmpty()){
                stackOut.push(stackIn.pop());
        }
    }
}
```





# [225. 用队列实现栈](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fimplement-stack-using-queues%2F)

用两个队列que1和que2实现队列的功能，que2其实完全就是一个备份的作用

![](/images/feishu/LabBbwzCVo0i1jxXGiTcTJol.png)

其实这道题目就是用一个队列就够了。

一个队列在模拟栈弹出元素的时候只要将队列头部的元素（除了最后一个元素外） 重新添加到队列尾部，此时再去弹出元素就是栈的顺序了。

```rust
class MyStack {
    Queue<Integer> queue;
    
    public MyStack() {
        queue = new LinkedList<>();
    }
    
    public void push(int x) {
        queue.offer(x);
    }
    
    public int pop() {
        rePosition();
        return queue.poll();
    }
    
    public int top() {
        rePosition();
        int result = queue.poll();
        queue.offer(result);
        return result;
    }
    
    public boolean empty() {
        return queue.isEmpty();
    }

    public void rePosition() {
        int size = queue.size();
        size--;
        while (size-- > 0) {
            queue.offer(queue.poll());
        }
    }
}
```



# [20. 有效的括号](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fvalid-parentheses%2F)

给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串，判断字符串是否有效。

有效字符串需满足：

- 左括号必须用相同类型的右括号闭合。
- 左括号必须以正确的顺序闭合。
- 注意空字符串可被认为是有效字符串。
![](/images/feishu/Tv1RblHA4onBEzxd3J8cUssQ.png)

```rust
// // 解法二
// 对应的另一半一定在栈顶
class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for(char c : s.toCharArray()){
            // 有对应的另一半就直接消消乐
            if(c == ')' && !stack.isEmpty() && stack.peek() == '(')
                stack.pop();
            else if(c == '}' && !stack.isEmpty() && stack.peek() == '{')
                stack.pop();
            else if(c == ']' && !stack.isEmpty() && stack.peek() == '[')
                stack.pop();
            else
                stack.push(c);// 没有匹配的就放进去
        }

        return stack.isEmpty();
    }
}
```



# [1047. 删除字符串中的所有相邻重复项](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fremove-all-adjacent-duplicates-in-string%2F)

```rust
class Solution {
    public String removeDuplicates(String S) {
        //ArrayDeque会比LinkedList在除了删除元素这一点外会快一点
        //参考：https://stackoverflow.com/questions/6163166/why-is-arraydeque-better-than-linkedlist
        ArrayDeque<Character> deque = new ArrayDeque<>();
        char ch;
        for (int i = 0; i < S.length(); i++) {
            ch = S.charAt(i);
            if (deque.isEmpty() || deque.peek() != ch) {
                deque.push(ch);
            } else {
                deque.pop();
            }
        }
        String str = "";
        //剩余的元素即为不重复的元素
        while (!deque.isEmpty()) {
            str = deque.pop() + str;
        }
        return str;
    }
}
```

双指针

```pascal
class Solution {
    public String removeDuplicates(String S) {
        char[] string = new char[S.length()];
        int i = 0;
        
        for (int j = 0; j < S.length(); j++) {
            char current = S.charAt(j);
            if (i > 0 && string[i-1] == current) {
                i--;
            } else {
                string[i] = current;
                i++;
            }
        }
        return new String(string, 0, i);
    }
}
```

# [150. 逆波兰表达式求值](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fevaluate-reverse-polish-notation%2F)

if- else更快一点

```rust
class Solution {
    public int evalRPN(String[] tokens) {
        Stack<Integer> stack = new Stack<>();

        for(String s : tokens){
            switch(s){
                case "+" -> {
                    int a = stack.pop();
                    int b = stack.pop();
                    stack.push(b + a);
                }
                case "-" -> {
                    int a = stack.pop();
                    int b = stack.pop();
                    stack.push(b - a);
                }
                case "*" -> {
                    int a = stack.pop();
                    int b = stack.pop();
                    stack.push(b * a);
                }
                case "/" -> {
                    int a = stack.pop();
                    int b = stack.pop();
                    stack.push(b / a);
                }
                default -> stack.push(Integer.parseInt(s));
            }
        }
        int a = stack.pop();
        return a;
    }
}
```

# [239. 滑动窗口最大值](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fsliding-window-maximum%2F)

给定一个数组 nums，有一个大小为 k 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 k 个数字。滑动窗口每次只向右移动一位。

返回滑动窗口中的最大值。

进阶：

你能在线性时间复杂度内解决此题吗？

![](/images/feishu/XcqJb8262ojAJ6xNUO2csVsk.png)

只需要维护有可能成为窗口里最大值的元素就可以了，同时保证队列里的元素数值是由大到小的。

设计单调队列的时候，pop，和push操作要保持如下规则：

1. pop(value)：如果窗口移除的元素value等于单调队列的出口元素，那么队列弹出元素，否则不用任何操作
1. push(value)：如果push的元素value大于入口元素的数值，那么就将队列入口的元素弹出，直到push元素的数值小于等于队列入口元素的数值为止
![](/images/feishu/Ugk1b7FTRocFeKxAIzQcGRWI.png)

```yaml
class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
         if (nums.length == 1) {
            return nums;
        }

        int len = nums.length - k +1;
        int[] res = new int[len];
        int num = 0;
        //自定义队列
        MyQueue myQueue = new MyQueue();
        //先将前k的元素放入队列
        for (int i = 0; i < k; i++) {
            myQueue.add(nums[i]);
        }
        res[num++] = myQueue.peek();
        for (int i = k; i < nums.length; i++) {
            //滑动窗口移除最前面的元素，移除是判断该元素是否放入队列
            myQueue.poll(nums[i - k]);
            //滑动窗口加入最后面的元素
            myQueue.add(nums[i]);
            //记录对应的最大值
            res[num++] = myQueue.peek();
        }
        return res;
    }
}

class MyQueue{
     Deque<Integer> dq = new LinkedList<>();

    void poll(int val){
        if(!dq.isEmpty() && val == dq.peek()){
            dq.poll();
        }
    }

    void add(int val){
        if(!dq.isEmpty() && val > dq.getLast()){
            dq.removeLast();
        }
        dq.add(val);
    }

    int peek(){
        return dq.peek();
    }
}
```

# [347. 前 K 个高频元素](https%3A%2F%2Fleetcode.cn%2Fproblems%2Ftop-k-frequent-elements%2F)

给定一个非空的整数数组，返回其中出现频率前 k 高的元素。

示例 1:

- 输入: nums = [1,1,1,2,2,3], k = 2
- 输出: [1,2]
示例 2:

- 输入: nums = [1], k = 1
- 输出: [1]


堆是一棵完全二叉树，树中每个结点的值都不小于（或不大于）其左右孩子的值。

大顶堆（堆头是最大元素），小顶堆（堆头是最小元素）

我们要用小顶堆，因为要统计最大前k个元素，只有小顶堆每次将最小的元素弹出，最后小顶堆里积累的才是前k个最大元素。



```yaml
class Solution {
     //基于小顶堆实现
    public int[] topKFrequent(int[] nums, int k) {
       
        Map<Integer,Integer> map = new HashMap<>(); //key为数组元素值,val为对应出现次数
        for (int num : nums) {
            map.put(num, map.getOrDefault(num, 0) + 1);
            //从 Map 中获取指定 key 对应的 value，如果 key 不存在，则返回一个默认值。
        }
        //在优先队列中存储二元组(num, cnt),cnt表示元素值num在数组中的出现次数
        //出现次数按从队头到队尾的顺序是从小到大排,出现次数最低的在队头(相当于小顶堆)
        PriorityQueue<int[]> pq = new PriorityQueue<>((pair1, pair2) -> pair1[1] - pair2[1]);
        //：Lambda 表达式作为比较器，返回负数：pair1 优先级高（排在前面）
        for (Map.Entry<Integer, Integer> entry : map.entrySet()) { //小顶堆只需要维持k个元素有序
        //Map.Entry 是 Map 接口中的内部接口，表示 Map 中的一个键值对（Key-Value Pair）。
            if (pq.size() < k) { //小顶堆元素个数小于k个时直接加
                pq.add(new int[]{entry.getKey(), entry.getValue()});
            } else {
                if (entry.getValue() > pq.peek()[1]) { //当前元素出现次数大于小顶堆的根结点(这k个元素中出现次数最少的那个)
                    pq.poll(); //弹出队头(小顶堆的根结点),即把堆里出现次数最少的那个删除,留下的就是出现次数多的了
                    pq.add(new int[]{entry.getKey(), entry.getValue()});
                }
            }
        }
        int[] ans = new int[k];
        for (int i = k - 1; i >= 0; i--) { //依次弹出小顶堆,先弹出的是堆的根,出现次数少,后面弹出的出现次数多
            ans[i] = pq.poll()[0];
        }
        return ans;
    }
}
```



## map.getOrDefault(num, 0)

`map.getOrDefault(num, 0)` 是 Java 中 `Map` 接口的一个非常实用的方法。

### 方法解释

作用：从 Map 中获取指定 key 对应的 value，如果 key 不存在，则返回一个默认值。

### 语法

`map.getOrDefault(Object key, V defaultValue)`



## PriorityQueue（优先队列）

基于优先级堆，优先级高的先出（默认是最小元素优先）

- 时间复杂度：
  - 插入：O(log n)
  - 删除：O(log n)
  - 查看堆顶：O(1)
### 常用方法

```yaml
PriorityQueue<Integer> pq = new PriorityQueue<>();

// 添加元素
pq.offer(5);    // 推荐，返回 boolean
pq.add(3);      // 可能抛出异常
pq.add(8);
pq.add(1);

// 查看堆顶元素（不移除）
int top = pq.peek();  // 返回 1

// 移除并返回堆顶元素
int min = pq.poll();  // 返回 1，队列剩下 [3, 5, 8]

// 其他方法
pq.size();        // 返回大小
pq.isEmpty();     // 判空
pq.contains(5);   // 是否包含元素
```



