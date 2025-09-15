#!/usr/bin/env python
# coding: utf-8

# In[1]:


from random import randint
l= [randint(0,100) for i in range(10)]
l


# In[2]:


def insertion(l,acc):
    #l-> unsorted list ; acc -> accumulator / in this case ->sorted list
    #if list length = 0 return accumulator
    if len(l)==0:
        return acc
    else:
        #recursive call with parameters -> (tail.list, insert1 applied on accumulator,head.list)
        return insertion(l[1:],insert1(acc,l[0]))


# In[3]:


def insert1(acc,x):
    #initialize an empty list to store sorted list
    acc1=[]
    if acc==[]:
        #if accumulator is empty, return singleton list [x]
        return [x]
    else:
        for i in range(len(acc)):
            if x<= acc[i]:
                #if x<acc[i]=> all elements acc[i:] > x
                # => append [x]+acc[i:] to acc1 which will have all values < x
                acc1= acc1 + [x] +acc[i:]
                return acc1
            else:
                #while x>acc[i], append to acc1 
                acc1.append(acc[i])
        #if x> all acc[i] then append it at the end 
        acc1.append(x)
        return acc1


# In[4]:


insertion(l,[])


# In[ ]:




