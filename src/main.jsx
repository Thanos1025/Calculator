import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BussinessCard } from './BusinessCard/BussinessCard.jsx'
// import {Calculator} from './Calculator/Calculator.jsx'
// import { ToDoListApp } from './TodoList/ToDoListApp.jsx'
// import {TrafficLight} from './TrafficLight/TrafficLight.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Calculator /> */}
    {/* <ToDoListApp /> */}
    <BussinessCard />
    {/* <TrafficLight /> */}
  </StrictMode>,
)
