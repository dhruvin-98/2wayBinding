import React from 'react'

function App() {

  const [username, setUsername] = React.useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log(`Your name is ${username}`)
  }

  return (
    <div>
      <form onSubmit={(e)=>submitHandler(e)}>

        <input type="text" placeholder='enter name ' onChange={(e)=>{setUsername(e.target.value)}}/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App