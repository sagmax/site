import './style.css'

const input = document.createElement('input')
input.type = 'email'
input.placeholder = 'Введите email'

const button = document.createElement('button')
button.textContent = 'Отправить письмо'

const message = document.createElement('p')

button.addEventListener('click', async () => {
  const email = input.value.trim()

  if (!email) {
    message.textContent = 'Введите email'
    return
  }

  try {
    const response = await fetch('http://localhost:3001/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })

    const data = await response.json()
    message.textContent = data.message
  } catch (error) {
    message.textContent = 'Ошибка отправки'
  }
})

document.body.appendChild(input)
document.body.appendChild(button)
document.body.appendChild(message)