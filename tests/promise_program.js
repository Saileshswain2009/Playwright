const count=true;

let countValue=new Promise((resolve,reject)
{
    if(count)
    {
        resolve("Promise resolved successfully.");
    }
    else
    {
        reject("Promise rejected.");
    }
});
console.log(countValue);