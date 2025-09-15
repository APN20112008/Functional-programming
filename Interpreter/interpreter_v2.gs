{-
->sample input : evalMain.input.[]
->input variable is at the end of the code
->errors like 'ExpBool.(Op1.Plus._._)' or 'ExpArith.(Op1.Eq._._)' generate display appropriate error messages. 
->s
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

evalMain: [Exp]->AsgnPair->[UnionBoolInt] ->[UnionBoolInt]
evalMain.[]._.l1=l1
evalMain.(x::xs).l.l1= let
			getVal: Exp-> AsgnPair -> [UnionBoolInt] -> [UnionBoolInt]

			getVal.(Assign.[])._._=[]
			getVal.(Assign.l).lookupList.outputList= evalMain.xs.(foldl.update.lookupList.l).outputList
			
			getVal.(ExpBool.(Op1.Plus._._))._._= error."Addition can't be done for Bool"
			getVal.(ExpBool.(Op1.Mul._._))._._= error."Multiplication can't be done for Bool"
			getVal.(ExpArith.(Op1.Great._._))._._= error."Greater than isn't an Arithmetic function"
			getVal.(ExpArith.(Op1.Less._._))._._= error."Lesser than isn't an Arithmetic function"				
			getVal.(ExpArith.(Op1.Eq._._))._._= error."Equal to isn't an Arithmetic function"
			getVal.(ExpBool.e).lookupList.outputList=evalMain.xs.lookupList.(outputList++[expEval2.e.lookupList])
			getVal.(ExpArith.e).lookupList.outputList=evalMain.xs.lookupList.(outputList++[expEval2.e.lookupList])
			getVal.(If.e.l).l1.l2
					|head.(getVal.e.l1.l2) == B.True = evalMain.l.l1.l2 ++ evalMain.xs.l1.l2
					|otherwise = [B.False] 
			in getVal.x.l.l1 
-------------------------------------------------------------------------------
input= [
       Assign.[Aspa.('x',2),Aspa.('y',2)],
       If.(ExpBool.(Op1.Great.(LfConst.(I.6)).(LfConst.(I.2)))).[(ExpArith.(Op1.Plus.(LfVar.'x').(LfVar.'y')))],
       ExpBool. ( Op1.Less.(LfConst.(I.3)) . (LfConst.(I.4)) ),
       ExpArith.(Op1.Mul.(LfConst.(I.2)).(LfConst.(I.3)))
       ]
