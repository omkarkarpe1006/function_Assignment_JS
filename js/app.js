//Addition of the two number
function add(a,b){
    return a+b;
}
document.getElementById("btnAdd").addEventListener("click",()=>{
    const a=parseInt(document.getElementById("num1").value);
    const b=parseInt(document.getElementById("num2").value);
    document.getElementById("addResult").innerText=add(a,b); 
});

// Check the number is even or Odd
function checkOddEven(a){
    if(a%2===0)
    {
        return true;
    }
    else{
        return false;
    }
}
document.getElementById("btnOddEven").addEventListener("click",()=>{
    const a=parseInt(document.getElementById("num").value);
    document.getElementById("checkEvenOdd").innerText=((checkOddEven(a)===true)?"Even":"Odd");
});

// Finging the square of the number
function checksq(a){
    return a*a;
}
document.getElementById("btnsq").addEventListener("click",()=>{
    const a=parseInt(document.getElementById("num").value);
    document.getElementById("checkEvenOdd").innerText=checksq(a);
})

// Convert the string in the uppercase
function convertUppercase(str){
    return str.toUpperCase();
}

document.getElementById("btnconvertuppercase").addEventListener("click",()=>{
    const s=document.getElementById("str").value;
    document.getElementById("convertUppercase").innerText=convertUppercase(s);
});

// Reverse string
function reverseStr(s){
    return s.split("").reverse().join("");
}

//Factorial of the number
function factorial(n){
    let fact=1;
   while(n>0)
   {
        fact*=n;
        n--;
   }
   return fact;
}

// Check Number is prime or not
function isPrime(n){
    if(n>1){
        let i=1;
        let count=0;
        while(i<=n){
            if(n%i===0)
            {
                count++;
            }    
            i++;
        }
        if(count===2)
            return true;
        else
            return false;
    }
    else
    {
        return false;
    }
}

// printng Fibonacci-sequence 

function fibon_sequ(n)
{
    let seq=[0,1];
    let i=2;
    while(i<n)
    {
        seq.push(seq[i-1]+seq[i-2]);
        i++;
    }
    return seq.slice(0,n);
}

//check String is palindrom or not

function palindromOrNot(str)
{
    let i=0;
    let j=str.length-1;
    while(i<=j)
    {
        if(str.charAt(i)!=str.charAt(j))
        {
            return false;
        }
        i++;
        j--;
    }
    return true;
}

//count vowels of the string
function countVowels(str)
{
    let count=0;
    for(let i=0;i<str.length;i++)
    {
        let ch=str.charAt(i);
        if(ch==='a' || ch==='A' || ch==='e' || ch==='E' || ch==='i' || ch==='I' || ch==='o' || ch==='O' || ch==='u' || ch==='U')
        {
            count++;
        }
    }
    return count;
}


// Array opretion

//Max Element in thr array

function findMax(a){
    const arr=a.split(",").map(Number);
    let max=Number.MIN_VALUE;
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i]>max)
        {
            max=arr[i];
        }
    }
    return max;
}

//Sum of the array element

function sumOfArrayElement(a)
{
    const arr=a.split(",").map(Number);
    let sum=0;
    for(let i=0;i<arr.length;i++)
    {
        sum+=arr[i];
    }
    return sum;
}

//remove duplicate 

function removeDuplicate(a)
{
    const arr=a.split(",").map(Number);
    let n=[];
    arr.sort((a,b)=>a-b);
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i]!==arr[i+1])
        {
            n.push(arr[i]);
        }
    }
    return n;
}

//merge two array
function margeArray(str1,str2)
{
    const arr=str1.split(",").map(Number);
    const arr1=str2.split(",").map(Number);
    let marge=arr.concat(arr1);
    return marge;
}

//String anagaram or Not 
function checkAngaram(str1,str2)
{
    return str1.split('').sort().join()===str2.split('').sort().join();
}

function sortArray(a)
{
    return a.split(",").sort().join();
}

// calculate Simple interst

function CalSI(p,r,t){
    return p*r*t/100;
}

//calculate the area of the circle

function areaOfCircle(n)
{
    return 3.14*n*n;
}

// perimeter of reactangel

function PerimeterOfReactangle(n,n1)
{
    return Number.parseInt(2*(parseInt(n)+parseInt(n1)));
}
//button sound effect
// Play click sound
function playClick() {
  const sound = document.getElementById("clickSound");
  sound.currentTime = 0; // rewind to start for quick repeated clicks
  sound.play();
}

// Attach to all buttons
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", playClick);
});

