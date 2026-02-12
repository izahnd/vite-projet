import './style.css'

document.querySelector('#app').innerHTML = `
  
    <header>
      <span>Vite + Vanilla JS</span>
    </header>
    <h1>Main content</h1>
  
`

setupCounter(document.querySelector('#counter'))
