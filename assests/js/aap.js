const cl= console.log;
cl(20)

const tabClass= [...document.querySelectorAll('.tabClass li' )];
const cards =[...document.querySelectorAll('.tabdescription .card')];

const onTabChange = eve =>{

    let activeCard = document.querySelector('.tabdescription .card.active')

    activeCard.classList.remove('active')

    let getid= eve.target.dataset.id 
    let card = document.getElementById(getid)
    card.classList.add('active')

    let activeHead = document.querySelector('.tabClass li.active')
    activeHead.classList.remove('active')
    eve.target.classList.add('active')
}

tabClass.forEach(li =>{
    li.addEventListener('click',onTabChange)
})