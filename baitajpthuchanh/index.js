//Câu 1

let input = prompt("Nhập vào một biến số nguyên n (câu 1)");
input = Number(input);

if(input % 2 === 0){
    console.log(`${input} là số chẵn`);
    
}else{
    console.log(`${input} là số lẻ`);
    
}


if(input > 0 ){
    console.log(`${input} là số dương`);
    
}else if(input < 0){
    console.log(`${input} là số âm`);
    
}else{
    console.log("số bằng 0");
    
}


if(input > 0){
    for(let i = 1 ; i<= input ; i++){
        console.log(i);
    }
    
    
}else{
    alert(`Giá trị ${input} không hợp lệ để tạo dãy số`);
    
}


//câu 2
let number1 = 0;
let number2 = 0;


for(let i = 1 ; i<= 50 ; i++ ){

    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
        
    }else if(i % 3 === 0){
        console.log("Fizz");
        number1++;
        
    }else if(i % 5 === 0){
        console.log("Buzz");
    
    }else{
        console.log(`In ra ${i}`);
        
    }   
}

console.log(`
    Tổng của tất cả các số đã in ra chữ "Fizz" : ${number1};    
`);

