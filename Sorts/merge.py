from insertion_func_prog import insertion, insert1

def merger(left, right):
    return insertion(right,left)
def mergemain(l):
    length =len(l)
    if length == 1:
        return l
    else:
        return merger(mergemain(l[0:length//2]),mergemain(l[length//2:]))

from random import randint
l= [randint(0,100) for i in range(10)]
l

print("unsorted: ",l)
print("\nsorted: ",mergemain(l))
