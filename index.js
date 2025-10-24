function task1(){
let user = {
    name: 'Albert',
    age: 18,
    email: "all@gmail",
    city: "Moscow",

}

user.isAdmin = true
delete user.email;

for(let key in user){
    console.log(`${key}: ${user[key]}`)
}
}


//задание 2

function task2(){
    let car = {
        brand: "Toyota",
        model: "Camry",
        engine:{
            power: 150,
            type:'hybrid'
        }
    }
    console.log("Мощность:", car.engine.power)
}

//задание 3
function task3(){
    let calculator = {
    add: function(a, b){
        return a + b;
    },
    sub: function(a, b) {
        return a - b;},
    mul: function(a, b) {
        return a * b;
    },
    div: function(a, b) {
        if(b===0)
            return "Ошибка: деление на ноль!"
        return a / b;
    }
    }

    let a = parseInt(prompt("Введите первое чило:"))
    let b = parseInt(prompt("Введите второе чило:"))
    
    console.log(calculator.add(a,b))
    console.log(calculator.sub(a,b))
    console.log(calculator.mul(a,b))
    console.log(calculator.div(a,b))
}

//задание 4
function task4(){
    let products = [
       {name: "Молоко", price: 60},
       {name: "Хлеб", price: 40},
       {name: "Сыр", price: 200}
    ];

    for(let i = 0; i < products.length; i++){
        if(products[i].price>50)
            console.log(products[i].name)
    }

    let a = 0
    for(let i = 0; i < products.length; i++){
        a += products[i].price 
        
    }
    let midlePrice = a / products.length
    console.log('Средняя цена:', midlePrice)

    products.push({name:"Яйца", price:80})
    console.log(products)
}
