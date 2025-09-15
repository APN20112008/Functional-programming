#!/usr/bin/env python
# coding: utf-8

# In[3]:


from random import randint
arr= [randint(0,100) for i in range(10)]
arr


# In[25]:


def ins_sort(array):
    for i in range(0,len(array)):
        key=array[i]
        space= i
        for j in range( space-1 ,-1,-1):
            if key<array[j]:
                array[j+1]=array[j]
                space=j
                continue
            break
        array[space]=key
    return array


# In[26]:


ins_sort(arr)


# In[34]:


21*8*100000


# In[ ]:




