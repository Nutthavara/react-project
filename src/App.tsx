import { useState,useEffect } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

interface ComponentProps {
  name: string
  foo: boolean
}

function Component(props: ComponentProps) {
  return (
    <div>Hello {props.name}!</div>
  )
}

// function ToggleBotton() {
//   console.log('render')
//   // const isOn = true
//   const [isOn, setIsOn] = useState(false)
//   return (
//     <button 
//       style={{backgroundColor: isOn ? 'green' : 'black'}}
//       onClick={() => {
//         setIsOn(!isOn)
//       }}
//       >{isOn ? 'On':'Off'}</button>
//   )
// }

const OPTIONS = ['Other','Male', 'Female', 'Other']
const FOODS = ['Cake', 'Noodle', 'Curry', 'Coffee'];


function Form() {

  console.log('render')

  const [text, setText] = useState('')
  const [gender, setGender] = useState('Other')
  const [selectedFood, setSelectedFood] = useState<string[]>([])

  useEffect(() => {
    window.localStorage.setItem('my-item',JSON.stringify({
    text: text,gender: gender,selectedFood: selectedFood
  }))
}, [text,gender,selectedFood])


  return (
    <form>
      <input
        type="text"
        value={text}
        onChange={(event) => {
          setText(event.target.value)
        }} />
      
      {/* male,female,others
      <select name="" id="">
        <option>male</option>
        <option>female</option>
        <option>others</option>
      </select> */}

      <select 
        name="gender"
        onChange={(event) => {
          console.log(event.target.value)
        }}
      >
        {OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {/* cake,noddle, curry, coffee */}
      <div>
        {
          FOODS.map((food) => (
            <React.Fragment key={food}>
              <input type="checkbox" name="food" value={food} id={food} 
                onChange={(event) => {
                  console.log(event.target.value)
                  const value = event.target.value
                  if (selectedFood.includes(value)) {
                    setSelectedFood([...selectedFood.filter((f) => f !== value)])
                  } else {
                    setSelectedFood([...selectedFood, value])
                  }
                }}
              />
              <label htmlFor={food}>{food}</label>
            </React.Fragment>
          ))
        }
      </div>

      {/* hot,cold */}
      <input type="radio" name="" id=""></input>hot
      <input type="radio" name="" id=""></input>cold

      <div>Your typing :{ text }</div>

      <button>Summit</button>
    </form>
  )
}


function App() {

  return (
    <>
      {/* <Component name='Fon' foo={false} /> */}
      {/* <ToggleBotton /> */}
      <Form />
    </>
  )
}

export default App

