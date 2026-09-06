// 2. Function Returning Function 

function CreateMultiplier(number){
    return function(value){
        return value*number;
    }
}

let double=CreateMultiplier(2)
console.log(double(5))