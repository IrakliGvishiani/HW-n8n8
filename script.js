


let btn = document.querySelector('#bt')

let namee =  document.querySelector('#name')

let email = document.querySelector('#email')

let conta = document.querySelector('.conta')


    // console.log(namee.value,email.value);
    function workFlow (id){
            fetch('https://rame123.app.n8n.cloud/webhook-test/Products', {
        method: 'POST',
        headers: {
            "Content-Type" : 'application/json'
        },
        body: JSON.stringify({
            userName : namee.value,
            userEmail : email.value,
            orderedProduct : id
        })
    }).then(res => res.json())
    .then(data => {
        console.log(data);
        
    })
    }







// productId

    fetch('https://restaurant.stepprojects.ge/api/Products/GetAll')
    .then(res => res.json())
    .then(data => {
        console.log(data);
        
        render(data)
    })


    function render (array){
        array.forEach(el => {
            conta.innerHTML += `
                <div class="card" style="width: 18rem;">
  <img src="${el.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${el.name}</h5>
  
    <button onclick=add(${el.id},${el.price}) class="btn btn-primary">Go somewhere</button>
  </div>
</div>
            `
        });
    }


    function add (id,price){
        console.log(id,price);
        

        fetch('https://restaurant.stepprojects.ge/api/Baskets/AddToBasket', {
            method: 'POST',
                    headers: {
            "Content-Type" : 'application/json'
        },
        body: JSON.stringify({
            
         quantity: 1,
         price: price,
         productId: id
  
        })
        }).then(resp => resp.json())
        .then(data => {
            workFlow(data.productId)
        }
        
        )
    }