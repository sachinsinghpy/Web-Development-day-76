// async function getData(){

//     // Simulate getting data from a server
//     return new Promise((reslove, reject)=>{
//         setTimeout(() => {
//             reslove(455)
//         }, 3500);
//     })

// }

async function getData() {
    // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    // let data = await x.json()
   
    // return data

   let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
//   .then((response) => response.json())
//   .then(data =>{})
  let data = await x.json();

  return data;

}
async function main(){

    console.log("Loading modules")
    
    console.log("Do Something else")
    
    console.log("Load Data")
    
    let data = await getData();
    console.log(data)
        
    console.log("Process data ")
    console.log('task 2');
}
main()

// data.then((v)=>{

//     console.log(data)
    
//     console.log("Process data ")
//     console.log('task 2');
// })
