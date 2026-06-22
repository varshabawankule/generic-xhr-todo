const cl= console.log;

const BASE_URL = `https://jsonplaceholder.typicode.com`
const TODOS_URL = `${BASE_URL}/todos`

const todoContainer= document.getElementById('todoContainer')
const spinner= document.getElementById('spinner')
const todoForm= document.getElementById('todoForm')
const titleControl= document.getElementById('title')
const completedControl= document.getElementById('completed')

const userIdControl= document.getElementById('userId')
const addbtn= document.getElementById('addbtn')
const updatebtn= document.getElementById('updatebtn')

function tooltip(){
    $(function () {
  $('[data-toggle="tooltip"]').tooltip()
})
}

function snackbar(msg, icon){
    Swal.fire({
        title: msg,
        icon:icon,
        timer: 3000
    })
}


function makeApiCall(methodName, api_url, body, successCb, errorCb){

    //spinner.classList.remove('d-none')

    body=body ? JSON.stringify(body) :null

    let xhr= new XMLHttpRequest()
    xhr.open(methodName, api_url)
    xhr.send(body)
    xhr.onload=function(){
        if(xhr.status >= 200 && xhr.status <= 299){

            let res= JSON.parse(xhr.response)
            if(methodName == 'GET' && Array.isArray()){
                successCb(res.reverse())

            }else if(methodName == 'GET'){
                successCb(res)
            }else if(methodName == 'POST'){
                let obj= {...JSON.parse(body), id: res.id}
                successCb(obj)
            }else if(methodName == 'PUT' || methodName == 'PATCH'){
                successCb(JSON.parse(body))
            }else if(methodName == 'DELETE'){
                successCb()
            }
        }
        else{
            errorCb()
            //spinner.classList.add('d-none')

        }
    }

}


function createCards(arr){
    let result = '';

    arr.forEach(todo =>{
        result+= `
        <div class="col-md-4 mb-3" id="${todo.id}">
            <div class="card">
                <div class="card-header data-toggle="tooltip" data-placement="top" title="${todo.title}"">
                    <h3>${todo.title}</h3>
                </div>
                <div class="card-body">
                    <p>${todo.userId}</p>
                    <span>${todo.completed}</span>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onClick="onEdit(this)" class="btn btn-sm btn-primary">Edit</button>
                    <button onClick="onRemove(this)" class="btn btn-sm btn-danger">Remove</button>
                </div>
            </div>
        </div>
        
        
        
        `
    })
    todoContainer.innerHTML= result
    tooltip()
}




makeApiCall('GET', TODOS_URL, null, createCards, snackbar)














function onSubmit(eve){
    eve.preventDefault();

    let newObj={
        title: titleControl.value ,
        userId: userIdControl.value ,
        completed: completedControl.value ,

    }


makeApiCall('POST', TODOS_URL, newObj, createSingleCard, snackbar)


}


function createSingleCard(res){
    let col=document.createElement('div')
    col.className='col-md-4 mb-3'
    col.id= res.id
    col.innerHTML= `
     <div class="card">
                <div class="card-header">
                    <h3 data-toggle="tooltip" data-placement="top" title="${res.title}">${res.title}</h3>
                </div>
                <div class="card-body">
                    <p>${res.userId}</p>
                    <span>${res.completed}</span>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onClick="onEdit(this)" class="btn btn-sm btn-primary">Edit</button>
                    <button onClick="onRemove(this)" class="btn btn-sm btn-danger">Remove</button>
                </div>
            </div>
    
    
    
    `
todoContainer.prepend(col)

tooltip()
}


function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    localStorage.setItem('REMOVE_ID', REMOVE_ID)
    let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID}`

    makeApiCall('GET', REMOVE_URL, null, removeCallback, snackbar)
}


function removeCallback(){
let REMOVE_ID= localStorage.getItem('REMOVE_ID')

document.getElementById(REMOVE_ID).remove()

}



function onEdit(ele){
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL= `${BASE_URL}/todos/${EDIT_ID}`

makeApiCall('GET', EDIT_URL, null, patchDataINform, snackbar)



}

function patchDataINform(ele){
    let EDIT_ID=localStorage.getItem('EDIT_ID') 

    titleControl.value = ele.title,
    userIdControl.value= ele. userId,
    completedControl.value= ele.completed

    addbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')

    todoForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })


}


function onUpdate(ele){
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    let col= document.getElementById(UPDATE_ID)
     
    let h3= col.querySelector('.card-header h3')
    let p= col.querySelector('.card-body span')
   h3.innerHTML= ele.title
  p.innerHTML= ele.completed


  
      
addbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')



}




todoForm.addEventListener('submit', onSubmit)
updatebtn.addEventListener('click', onUpdate)


