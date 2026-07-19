---
title: "LeetCode 链表"
date: 2026-07-19
tags: ["LeetCode"]
summary: "设置一个虚拟头结点，这样原链表的所有节点就都可以按照统一的方式进行移除了。 链表的基础操作 获取链表第index个节点的数值 在链表的最前面插入一个节点 在链表的最后面插入一个节点 在链表第index个节点前面插入一个节点 删除链表的第in"
draft: false
---

# 虚拟头结点

设置一个虚拟头结点，这样原链表的所有节点就都可以按照统一的方式进行移除了。

# [707. 设计链表](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fdesign-linked-list%2F)

链表的基础操作

- 获取链表第index个节点的数值
- 在链表的最前面插入一个节点
- 在链表的最后面插入一个节点
- 在链表第index个节点前面插入一个节点
- 删除链表的第index个节点的数值
# [203. 移除链表元素](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fremove-linked-list-elements%2F)

1. 头节点为空的处理
1. 删除头节点的处理
1. 循环时要对当前节点和下一节点都进行非空检查
```mermaid
class Solution {
    public ListNode removeElements(ListNode head, int val) { 
        while (head != null && head.val == val) {
            head = head.next;
        }
        ListNode a = head;
        while(a != null && a.next != null){
            if(a.next.val == val){
                a.next = a.next.next;
            }else{
            a= a.next;
            }
        }
        return head;
    }
}
```

# [206. 反转链表](https%3A%2F%2Fleetcode.cn%2Fproblems%2Freverse-linked-list%2F)

```pascal
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode a1=head,a2=null,temp;
        while(a1 != null){
            temp = a1.next;
            a1.next = a2;
            a2=a1;
            a1 = temp;
        }
        return a2;
    }
}
```

递归

```yaml
// 递归 
class Solution {
public ListNode reverseList(ListNode head) {
return reverse(null, head);
}
private ListNode reverse(ListNode prev, ListNode cur) {
    if (cur == null) {
    return prev;
    }
    ListNode temp = null;
    temp = cur.next;// 先保存下一个节点
    cur.next = prev;// 反转
    return reverse(cur, temp);
    }
}
```

# [24. 两两交换链表中的节点](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fswap-nodes-in-pairs%2F)

熟悉递归

```yaml
class Solution {
    public ListNode swapPairs(ListNode head) {
        
        return Solution(head);

    }
    public ListNode Solution(ListNode head){
        if(head == null ||head.next == null){
            return head;
        }
        ListNode a1 = head;
        ListNode a2 = head.next;
        
        a1.next = Solution(a2.next);
        a2.next = a1;

        return a2;
    }
}
```

# [19. 删除链表的倒数第 N 个结点](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fremove-nth-node-from-end-of-list%2F)

递归的应用

或者

双指针的经典应用，如果要删除倒数第n个节点，让fast移动n步，然后让fast和slow同时移动，直到fast指向链表末尾。删掉slow所指向的节点就可以了。

```yaml
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {

        ListNode newhead = new ListNode(0);
        newhead.next = head;
        so(newhead, n);
        return newhead.next;
    }

    public int so(ListNode p, int n) {
        if (p == null) {
            return 0;
        }

        int i = so(p.next, n);
        if (i == n) {
            p.next = p.next.next;
        }
        return i + 1;
    }
}
```

# [面试题 02.07. 链表相交](https%3A%2F%2Fleetcode.cn%2Fproblems%2Fintersection-of-two-linked-lists-lcci%2F)

非常优雅的一个解：

```yaml
public class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode    pa = headA,pb=headB;
        while(pa != pb){
            pa = pa == null? headB : pa.next;
            pb = pb == null? headA : pb.next;
        }
        return pa;
    }
}
```

- 假设链表A长度为 `a`，链表B长度为 `b`，公共部分长度为 `c`
- 第一个指针走过的路径：`a + (b-c)` （A全部 + B的非公共部分）
- 第二个指针走过的路径：`b + (a-c)` （B全部 + A的非公共部分）
- 两个指针走过的总长度相等：`a + b - c`
### 情况1：两个链表有交点

text

链表A: A1 → A2 → A3

链表B:            B1 → B2

- `pa`路径：A1→A2→A3→C1→C2→C3→B1→B2→C1
- `pb`路径：B1→B2→C1→C2→C3→A1→A2→A3→C1
- 在C1处相遇


或先行移动长链表实现同步移动

```yaml
public class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode curA = headA;
        ListNode curB = headB;
        int lenA = 0, lenB = 0;
        while (curA != null) { // 求链表A的长度
            lenA++;
            curA = curA.next;
        }
        while (curB != null) { // 求链表B的长度
            lenB++;
            curB = curB.next;
        }
        curA = headA;
        curB = headB;
        // 让curA为最长链表的头，lenA为其长度
        if (lenB > lenA) {//1. swap (lenA, lenB);
        int tmpLen = lenA;
        lenA = lenB;
        lenB = tmpLen;//2. swap (curA, curB);
        ListNode tmpNode = curA;
        curA = curB;
        curB = tmpNode;
    }// 求长度差
    int gap = lenA - lenB;
    // 让curA和curB在同一起点上（末尾位置对齐）
    while (gap-- > 0) {

    curA =curA.next;
}// 遍历curA 和 curB，遇到相同则直接返回
while (curA != null) {
if (curA == curB) {return curA;}
curA =curA.next;
curB =curB.next;}return null;}}
```

# [142. 环形链表 II](https%3A%2F%2Fleetcode.cn%2Fproblems%2Flinked-list-cycle-ii%2F)

```yaml
public class Solution {
    public ListNode detectCycle(ListNode head) {

        if (head == null || head.next == null) {
            return null;
        }

        ListNode fast = head , slow = head;

         while (fast != null && fast.next != null) {//有环？
            fast = fast.next.next;
            slow = slow.next;
            
            if (fast == slow) { 
                fast = head;
                while (fast != slow) {
                    fast = fast.next;
                    slow = slow.next;
                }
                return fast;  
            }
        }
        
        return null; 
    }
}
```

正确的数学推导：
设：
头节点到环入口距离：a
环入口到相遇点距离：b
相遇点到环入口距离：c

环长：L = b + c

当快慢指针第一次相遇时：
慢指针路程：a + b（因为慢指针还没走完一圈就被快指针追上了）
快指针路程：2(a + b)（快指针速度是慢指针2倍）
关键关系：快指针比慢指针多走了 n圈（n ≥ 1）

2(a + b) = a + b + nL
=> a + b = nL
=> a = nL - b


现在看 nL - b：
nL - b = n(b + c) - b
        = (n-1)(b + c) + c
        = (n-1)L + c
所以：a = (n-1)L + c

这意味着：
从head走a步到达环入口
从相遇点走c + (n-1)L步也到达环入口（走c步后再绕n-1圈）
因为ptr和slow速度相同：
ptr从head出发，走a步到环入口
slow从相遇点出发，走c步到环入口（绕圈不影响位置）
所以它们一定会在环入口相遇！

简单理解：
a = c + 整数圈 说明从head到入口的距离 = 从相遇点到入口的距离（可能加上若干圈），所以同速前进必然在入口相遇。

![](/images/feishu/HMhvbY3geoPNwBxhsBlcLfNS.png)

# 总结

![](/images/feishu/CDUCbJ7FSoZIdfxWZkqcXxLh.png)



