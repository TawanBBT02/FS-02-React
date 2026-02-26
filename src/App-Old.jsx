//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import Contact from './assets/Contact.jsx'
import Hello from './assets/Hello.jsx'
import Counter from './assets/Counter.jsx';

function App() {

  const helloData = [
    {name:'John Doe',message: "Hi there!."},
    {name:'Jane Smith',message: "Hello there!."}
  ];

  return (
    <div >
        <Counter />
      {helloData.map((data, index) => (
        <Hello key={index} name={data.name} message={data.message} />
      ))}

      <Contact email="contact@example.com" phone="123-456-7890"/>
    </div>
  );
}

export default App
