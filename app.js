const fs = require('fs')
let questions = JSON.parse(fs.readFileSync('questions.json'))
let currentQuestion = 0
let userData = {
  name: '',
  class: '',
  answers: []
}

function startTest() {
  const name = document.getElementById('name').value
  const cls = document.getElementById('class').value
  if (!name || !cls) return alert('Ism va sinfni kiriting!')

  userData.name = name
  userData.class = cls

  document.getElementById('login').style.display = 'none'
  document.getElementById('test').style.display = 'block'
  showQuestion()
}

function showQuestion() {
  const q = questions[currentQuestion]
  document.getElementById('question').innerText = q.savol
  const optionsDiv = document.getElementById('options')
  optionsDiv.innerHTML = ''
  q.variantlar.forEach(opt => {
    const btn = document.createElement('button')
    btn.innerText = opt
    btn.onclick = () => {
      userData.answers.push({question: q.savol, answer: opt})
      alert(opt === q.javob ? 'To‘g‘ri!' : 'Xato!')
      nextQuestion()
    }
    optionsDiv.appendChild(btn)
  })
}

function nextQuestion() {
  currentQuestion++
  if (currentQuestion >= questions.length) {
    alert('Test tugadi!')
    fs.writeFileSync('user_answers.json', JSON.stringify(userData, null, 2))
    alert('Javoblar user_answers.json faylga saqlandi. Python skript orqali yuborish mumkin.')
    document.getElementById('test').style.display = 'none'
  } else {
    showQuestion()
  }
}
