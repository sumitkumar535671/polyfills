//===================-ForEach-============//

Array.prototype.myForEach = function(callback){
    if(typeof callback !== 'function'){
        throw 'not a function'
    }

    for(let i=0 ;i < this.length ; i++){
        callback(this[i],i,this)
    }
}
let arr=[2,3,4,5];
// arr.myForEach((e)=>{console.log(e)})



Array.prototype.advForEach = function (callback,thiscontext){
    if(typeof callback !== 'function'){
        throw 'not a function'
    }
    let length = this.length;
    let i=0;
    while(i<length){
        if(this.hasOwnProperty){
            callback.call(thiscontext,this[i],i,this)
            //context lene ke liye call ka use kiya hai
        }
        i++;
    }
}




//======================-map-======================//
Array.prototype.myMap = function(callback){
    if(typeof callback !== 'function'){
        throw 'not a function'
    }
    let newArr = [];

    for(let i=0; i<this.length; i++){
        newArr.push(callback(this[i],i,this))
    }
    return newArr;
}


// console.log(arr.myMap((e,p)=>e*9 + p))


//========================-Reduce-==================//

Array.prototype.myReduce = function(callback, initialValue){
    let accumulator = initialValue;
    let startIndex = 0;
    
    //Agar initialValue nahi diya 
    if(accumulator===undefined){
        accumulator = this[0]
        startIndex = 1;
    }

    for(let i = startIndex; i<this.length; i++){
        accumulator = callback(accumulator, this[i],i,this);
    }
    return accumulator;
}

console.log(arr.myReduce((r,c)=> {
    return r+c;
},0))