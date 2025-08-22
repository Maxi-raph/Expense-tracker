const desc = document.querySelector('.desc')
const amt = document.querySelector('.amount')
const btn = document.querySelector('.add-transact')
const baldisplay = document.querySelector('.bal')
const incdisplay = document.querySelector('.inc')
const expdisplay = document.querySelector('.exp')
const datedisplay = document.querySelector('.date')
const listContain = document.querySelector('.ul')
const clrbtn = document.querySelector('.clr-btn')
let storeList = JSON.parse(localStorage.getItem('lists')) || []
let income = 0
let expense = 0
let balance = 0
let count = 0
let transactions = {}

function updateStats(){
 if(desc.value.trim() === ''|| amt.value.trim() === '')return
  if (amt.value < 0) {
    transactions = {"desc":desc.value, "amt":parseInt(amt.value)}
    storeList.push(transactions)
    balance = storeList.reduce((acc,curr)=>{
    return acc + curr.amt
    },0)
    expense += Math.abs(parseInt(amt.value))
    updateDisplay()
  }
  else {
     transactions = { desc: desc.value, amt: parseInt(amt.value) };
    storeList.push(transactions);
    balance = storeList.reduce((acc,curr)=>{
    return acc + curr.amt
    },0)
    income += parseInt(amt.value)
    updateDisplay()
  }
  localStorage.setItem('lists', JSON.stringify(storeList))
  clrbtn.style.display = 'block'
}

function updateDisplay() {
  listContain.innerHTML = ''
 income = 0
 expense = 0
 balance = 0
  for (data of storeList) {
    let formattedAmt = data['amt'].toLocaleString('en-NG', {
  style: 'currency',
  currency: 'NGN'
})
    if (data['amt'] < 0) {
      listContain.innerHTML += `
  <li class="flex"><span class='text'>${data['desc']}</span><span class="sub">${formattedAmt}</span></li>
  `
      expense += Math.abs(parseInt(data['amt']))
    }
    else {
      listContain.innerHTML += `
  <li class="flex"><span class='text'>${data['desc']}</span><span class="add">+${formattedAmt}</span></li>
  `
      income += data['amt']
    }
    balance += data['amt']
baldisplay.textContent = `${balance.toLocaleString('en-NG', {
  style: 'currency',
  currency: 'NGN'
})}`
expdisplay.textContent = `${expense.toLocaleString('en-NG', {
  style: 'currency',
  currency: 'NGN'
})}`
incdisplay.textContent = `${income.toLocaleString('en-NG', {
  style: 'currency',
  currency: 'NGN'
})}`
datedisplay.textContent = new Date().toLocaleDateString()
clrbtn.style.display = 'block'
}
  desc.value = ''
  amt.value = ''
}

btn.addEventListener('click',updateStats)
clrbtn.addEventListener('click', () => {
  localStorage.clear()
  listContain.innerHTML = ''
  baldisplay.textContent = ''
  expdisplay.textContent = ''
  incdisplay.textContent = ''
  datedisplay.textContent = ''
  income = 0
  balance = 0
  expense = 0
  storeList = []
  clrbtn.style.display = 'none'
})

updateDisplay()

