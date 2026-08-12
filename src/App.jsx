import { useState, useCallback, useEffect, useRef } from 'react'

//useEffect is a hook that is used to run a callback based on any change in the dependencies. we have to pass all the dependencies in the array as the second argument to useEffect hook. if any of the dependencies change, the callback function will be executed. if we pass an empty array, the callback function will be executed only once when the component is mounted. if we don't pass any array, the callback function will be executed on every render of the component.

//useCallback is a hook that is used to memoize a function. we pass dependencies in this hook too. everytime a dependency is changed, the funcion is recreated. but when we use useCallback hook, the function is not recreated unless any dependecy is changed. useCallback tells React: “Don’t re-create this function unless its dependencies change.” it  memoizes the reference so React can reuse the same function between renders.

//useRef is a hook that is used to access a DOM element directly. it returns a mutable object which has a property called current. we can assign the ref object to any DOM element using the ref attribute. we can access the DOM element using the current property of the ref object. Unlike useState, updating useRef.current does not trigger a re-render.

function App() {
  const [length, setLength] = useState(8)   //use to track length of password
  const [numberAllowed, setNumberAllowed] = useState(false);  
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")  //used as a state to store the generated password and display it in the input field

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"
    //the function passwordGenerator will only be recreated if any of the dependencies change and the useEffect hook will use the same instance of the function unless any dependency changes
    //this optimizes the performance of the application by preventing unnecessary re-renders and function recreations

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  //setPassword doesnt need to be a dependency in useCallback because react guarantees that the setState function will never change between re-renders. so it is safe to omit it from the dependency array.


  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])
  //passwordRef is passed as a ref in the input field. then we use current property of the ref. The password will be selected when the copy button is clicked. we can also set the range of the selection using setSelectionRange method.

  useEffect(() => {   
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
//it will run only when any dependency changes. the passwordGenerator function is also a dependency because it is also created only when any of the dependencies change. so suppose if the defination of the funtion is changed, the useEffect hook will run again with the new instance of the function rather that the old one. Because passwordGenerator is wrapped in useCallback, it only changes when dependencies change. So useEffect is guaranteed to always use the latest version of passwordGenerator.

  return (
    
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
      <h1 className='text-white text-center my-3'>Password generator</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef}   //useRef hook
        />
        <button
        onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >copy</button>
        
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input 
        type="range"
        min={6}
        max={100}
        value={length}
         className='cursor-pointer'
         onChange={(e) => {setLength(e.target.value)}}
          />
          <label>Length: {length}</label>
      </div>
      <div className="flex items-center gap-x-1">
      <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={() => {
              setNumberAllowed((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput">Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
      </div>
    </div>
</div>
    
  )
}

export default App
