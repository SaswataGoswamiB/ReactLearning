var array = ['xyz', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqr', 'stu', 'vwx', 'yz'];
array.forEach((item)=>{
    console.log(item+'  is present in the array');
});


var obj1 ={
    name: 'John',
    age: 30,
    city: 'New York'
};


var obj2 ={
    name: 'Wick',
    age: 32,
    city: 'New Jersey'
};


var obj3 = [obj1,obj2];

console.log(obj3);



//This 


var obj = {
    name : function(){
        console.log(this)
    },
    email:"sasxxxxxxxxxxx"
}

console.log(obj.name());