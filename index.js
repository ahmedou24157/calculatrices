let resultat = document.getElementById("resultat");
let total="";
let sum =0;
let operat="";
let prod=1;
 let values ="";
let number_s="1234567890.";

function aficher(id)
{
    if(number_s.includes(id)){
total+=id;
resultat.value = total;
    }
}
function operateur(id)
{
if(id=="+"){
 sum= +total;
 total="";
 operat="+";
 resultat.value=""
}
else if(id=="-"){
 sum=total ;
 total="";
 operat="-";
  resultat.value=""
}
else if(id=="x"){
 prod=+total;
 total="";
 operat="*";
  resultat.value=""
}
else{
 prod= +total;
 total="";
 operat="/";
  resultat.value=""
}
}
function afiche()
{
   values = resultat.value;
    if(operat=="+"){
      sum = sum + +values
      resultat.value = sum
      sum=0;
      total="";
    }
      else if(operat=="-"){
      sum = sum - +values
      resultat.value = sum
       sum=0;
      total="";
    }
    else  if(operat=="*"){
      prod = prod * +values
      resultat.value = prod
      prod=1;  
      total="";
    }
      else{
      prod = prod / +values
      resultat.value = prod
      prod=1;
      total="";
    }
}

