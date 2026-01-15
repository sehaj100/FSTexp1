import { useState } from 'react'
import './App.css'

function App() {
  const [inputValues, setInputValues] = useState({
    name: '',
    email: '',
  })
  const [result, setResult] = useState(null)

  const onFormSubmit = (event) => {
    event.preventDefault()
    setResult(inputValues)
  }

  const updateField = (field) => (event) => {
    setInputValues(prev => ({
      ...prev,
      [field]: event.target.value,
    }))
  }

  return (
    <>
      <h1>Simple Form SPA</h1>

      <form onSubmit={onFormSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={inputValues.name}
          onChange={updateField('name')}
        />

        <input
          type="email"
          placeholder="Email"
          value={inputValues.email}
          onChange={updateField('email')}
        />

        <button type="submit">Submit</button>
      </form>

      {result && (
        <section>
          <h2>Submitted Data:</h2>
          <p>Name: {result.name}</p>
          <p>Email: {result.email}</p>
        </section>
      )}
    </>
  )
}

export default App
