#!/usr/bin/env python
# coding: utf-8

# In[3]:


from random import randint
x=[randint(-100,100) for i in range(15)]


# In[17]:


def minHeapify(l,heapSize,i):
    lt= 2*i+1
    rt= lt+1
    smallest= i
    if (lt<heapSize) and (l[smallest]> l[lt]):
        smallest= lt
    if (rt<heapSize) and (l[smallest]> l[rt]):
        smallest= rt
    if (smallest !=i) :
        l[i],l[smallest]= l[smallest],l[i]

def buildMinHeap(l):
    heapSize= len(l)
    ln= (heapSize//2)-1
    for i in range(ln,-1,-1):
        minHeapify(l,heapSize,i)
    return  l

def extractMin(l):
    return buildMinHeap(l)[0]

def HeapSort(l):
    heapSize=len(l)
    if heapSize == 1:
        return []
    return [extractMin(l)] + HeapSort(l[1:])


# In[18]:


HeapSort(x)

