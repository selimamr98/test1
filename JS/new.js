let darkMode = document.getElementById('darkMode')
let lightMode = document.getElementById('lightMode')
let blueMode = document.getElementById('blueMode')

let body = document.body

darkMode.addEventListener('click', function(){
  body.classList.remove('blue', 'light')
  body.classList.add('dark')
})

lightMode.addEventListener('click', function(){
  body.classList.remove('blue', 'dark')
  body.classList.add('light')
})

blueMode.addEventListener('click', function(){
  body.classList.remove('dark', 'light')
  body.classList.add('blue')
})

