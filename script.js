
const nameInput = document.querySelector("#name-input")
const passName = document.querySelector("#pass-name")
const workshopName = document.querySelector("#workshop-name")
const workshopPass = document.querySelector("#workshop-pass")
const passHeading = document.querySelector("#pass-heading")
const selectInput = document.querySelector("#select-input")
const darkBtn = document.querySelector("#dark-btn")
const lightBtn = document.querySelector("#light-btn")
const resetBtn = document.querySelector("#reset-btn")
const tag1 = document.querySelector("#tag1")
const tag2 = document.querySelector("#tag2")

nameInput.addEventListener("input",()=>{
    if(nameInput.value.trim()===""){
        passName.textContent = "Your Name"
    } else {
        passName.textContent = nameInput.value
    }
})

selectInput.addEventListener("change",()=>{
    workshopName.textContent = selectInput.options[selectInput.selectedIndex].text;
})

darkBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    workshopPass.classList.remove("bg-[url('./light-pass-bg.png')]")
    workshopPass.classList.add("bg-[url('./dark-pass-bg.png')]")
    passHeading.classList.remove("text-deep-emerald")
    passName.classList.remove("text-dark-green")
    workshopName.classList.remove("text-dark-green")
    passName.classList.remove("text-forest-green")
    tag1.classList.remove("text-emerald")
    tag2.classList.remove("text-emerald")
    tag1.classList.add("text-white")
    tag2.classList.add("text-white")
    passHeading.classList.add("text-accent")
})

lightBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    workshopPass.classList.remove("bg-[url('./dark-pass-bg.png')]")
    workshopPass.classList.add("bg-[url('./light-pass-bg.png')]")
    passHeading.classList.remove("text-accent")
    passHeading.classList.add("text-deep-emerald")
    passName.classList.add("text-dark-green")
    workshopName.classList.add("text-dark-green")
    passName.classList.add("text-forest-green")
    tag1.classList.remove("text-white")
    tag2.classList.remove("text-white")
    tag1.classList.add("text-dark-green")
    tag2.classList.add("text-dark-green")
})

resetBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    nameInput.textContent=""
    passName.textContent = "Your Name"
    selectInput.selectedIndex = 0;
    workshopName.textContent = selectInput.options[selectInput.selectedIndex].text;
    workshopPass.classList.remove("bg-[url('./light-pass-bg.png')]")
    workshopPass.classList.add("bg-[url('./dark-pass-bg.png')]")
    passHeading.classList.remove("text-deep-emerald")
    passName.classList.remove("text-dark-green")
    workshopName.classList.remove("text-dark-green")
    passName.classList.remove("text-forest-green")
    tag1.classList.remove("text-dark-green")
    tag2.classList.remove("text-dark-green")
    passHeading.classList.add("text-accent")
})


