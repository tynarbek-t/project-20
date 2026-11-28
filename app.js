// //resy, spread

// const girls=['Anna', 'Rose', 'Alexa', 'Kim', 'Naomi']
// console.log(girls[0]);

// const [,,a,,b]=girls

// console.log(a,b);

// const boys=['Jack', 'Bill', 'Steve', 'Marc']

// const mixed=[...girls, 'Aizaada', ...boys]
// console.log(mixed);

// const letters=[...a]
// console.log(letters);


const list=document.querySelector('#list')
//fetch

//Promise





function getData(){
      fetch('https://jsonplaceholder.typicode.com/users')
          .then(response=>response.json()
          .then(data=>{
              console.log(data);
              showData(data)
    
        })
     ) 
}

getData()

function showData(arr){
    for (const item of arr) {
        list.innerHTML+=
        <li>${item.title}</li>


    }
}
    


