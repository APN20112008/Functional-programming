{-
->sample input : evalMain.input.[]
->input variable is at the end of the code
-> Assignment is not working the way I want it to :(((
-->Wanted it to update the paramater list  with the a new list, which would then get carried on to be used by other functions such as lookUp
-->Would work if a pre-defined list of type [UnionBoolInt] is passed as 2 argument instead of empty list.
--->Added at the end of code
--->sample input: evalMain.input.listPairs

->errors like 'ExpBool.(Op1.Plus._._)' or 'ExpArith.(Op1.Eq._._)' generate display appropriate error messages. 
-}
ctype Exp where
      Assign: [UnionBoolInt]-> Exp
      ExpBool , ExpArith :ExpTree1-> Exp
      If: Exp->[Exp]->Exp

ctype UnionBoolInt where
      B: Bool-> UnionBoolInt
      I: Int-> UnionBoolInt
      Aspa: (Char,Int)->UnionBoolInt 

ctype BOp where
      Mul,Plus,Great,Less,Eq: BOp

ctype ExpTree1 where
      LfConst : UnionBoolInt -> ExpTree1
      LfVar : Char -> ExpTree1
      Op1   : BOp -> ExpTree1 -> ExpTree1 -> ExpTree1
-------------------------------------
type AsgnPair= [UnionBoolInt]
--example : [Aspa.('x',2), Aspa.('y',2)]

-------------------------------------
lookUp: Char->AsgnPair->Int
lookUp.v.[]= error."char not found"
lookUp.x.(Aspa.(c,i)::ls)= if (x==c) then i else lookUp.x.ls

--sample input: lookUp.'x'.listAsgnPair
-------------------------------------

getInt : UnionBoolInt -> Int
getInt.(I.c) = c

--sample input: getInt.(expEval2.(ExpArith.(Op1.Plus.(Lf.9).(Lf.2))))
-------------------------------------

update: AsgnPair->UnionBoolInt->AsgnPair
update.[].(Aspa.(c,i))=[Aspa.(c,i)]
update.(Aspa.(x,y)::xs).(Aspa.(c,i))
		|c==x = [Aspa.(x,i)]
		|otherwise= [Aspa.(x,y)] ++ update.xs.(Aspa.(c,i))
-------------------------------------

getVal: Exp-> AsgnPair -> [UnionBoolInt]

getVal.(Assign.[])._=[]
getVal.(Assign.l).l1=foldl.update.l1.l

getVal.(ExpBool.(Op1.Plus._._))._= error."Addition can't be done for Bool"
getVal.(ExpBool.(Op1.Mul._._))._= error."Multiplication can't be done for Bool"
getVal.(ExpArith.(Op1.Great._._))._= error."Greater than isn't an Arithmetic function"
getVal.(ExpArith.(Op1.Less._._))._= error."Lesser than isn't an Arithmetic function"
getVal.(ExpArith.(Op1.Eq._._))._= error."Equal to isn't an Arithmetic function"

getVal.(ExpBool.e).l=[expEval2.e.l]
getVal.(ExpArith.e).l=[expEval2.e.l]
getVal.(If.e.l).l1
		|head.(getVal.e.l1) == B.True = evalMain.l.l1
		|otherwise = [B.False] 
-----------------------------------------------	     
expEval2: ExpTree1 ->AsgnPair-> UnionBoolInt
expEval2.(LfConst.c)._=c
expEval2.(LfConst.c)._=c
expEval2.(LfVar.v).l=I. (lookUp.v.l)
expEval2.(LfVar.v).l=I. (lookUp.v.l)
expEval2.(Op1.Plus.lt.rt ).l = I.(getInt.(expEval2.lt.l) + getInt.(expEval2.rt.l))
expEval2.(Op1.Mul.lt.rt).l = I.( getInt.(expEval2.lt.l) * getInt.(expEval2.rt.l))
expEval2.(Op1.Great.lt.rt).l = B.(getInt.(expEval2.lt.l) > getInt.(expEval2.rt.l))
expEval2.(Op1.Less.lt.rt).l = B.(getInt.(expEval2.lt.l) < getInt.(expEval2.rt.l))
expEval2.(Op1.Eq.lt.rt).l= B.(getInt.(expEval2.lt.l) == getInt.(expEval2.rt.l))

-------------------------------------------------------------------------------

evalMain: [Exp]->AsgnPair ->[UnionBoolInt]
evalMain.[]._=[]
evalMain.(x::xs).l= getVal.x.l ++ evalMain.xs.l

-------------------------------------------------------------------------------
input= [
       Assign.[Aspa.('x',2),Aspa.('y',2)],
       If.(ExpBool.(Op1.Great.(LfConst.(I.6)).(LfConst.(I.2)))).[(ExpArith.(Op1.Plus.(LfConst.(I.4)).(LfConst.(I.3))))],
       ExpBool. ( Op1.Less.(LfConst.(I.3)) . (LfConst.(I.4)) ),
       ExpArith.(Op1.Mul.(LfConst.(I.2)).(LfConst.(I.3)))
       ]

listPairs= [Aspa.('x',2),Aspa.('y',3)]