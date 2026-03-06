
public class MultiplywithoudAdd {
public static int  MutliplyWithoutAdd(int a,int b)
{
int result =0 ;
boolean isNegative = (a <0) ^ (b<0);

if(a == 0 || b == 0){
    return 0;
}

 a = Math.abs(a);
 b = Math.abs(b);



for (int i =0;i<b;i++){
    result = result + a;
}

if(isNegative){
    result = - result;
}
return result;
}
public static void main(String... args){
 int result =  MutliplyWithoutAdd(5,3);
 System.out.println(result);
}

}

