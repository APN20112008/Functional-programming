insertion: [Int]->[Int]->[Int]
insertion.[]._=[]
insertion.l.acc= foldl.insert1.acc.l
	    --or foldl.insert2.acc.l

insert1:[Int]->Int-> [Int]
insert1.[].e=[e]
insert1.(x::xs).e
		|e<=x = insert.e.(x::xs)
		|otherwise = x:: insert1.xs.e

insert2.[].e=[e]
insert2.l.e= takeWhile.(e>).l ++ [e] ++ dropWhile.(e>).l



merger: ([Int],[Int])-> [Int]
merger.(left,right)= insertion.right.left

mergemain: [Int]-> [Int]
mergemain.l
	  |length.l==1 = l
	  |otherwise =mergemain1.l

mergemain1:[Int] -> [Int]
mergemain1.l = merger.( mergemain.(take.( (length.l) /2).l  ), mergemain.(drop.( (length.l)/2).l))