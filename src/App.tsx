
import './App.css'
//import CounterDec from './component/CounterDec'
//import CounterInc from './component/Counterlnc'
//import CounterScore from './component/CounterScore'
//import { ShowTodoList } from './component/todoCompoment/showTodoList'
//import { TodoForm } from './component/todoCompoment/todoForm'
import { CourseForm } from './courseCompoment/CourseForm'
import { CourseList } from './courseCompoment/CourseList'


function App() {
  return (
    <>
    <div>
      <CourseForm />
      <CourseList />
      {/*<TodoForm />
      <ShowTodoList />      
      <CounterScore />
      <CounterInc />
      <CounterDec />*/}
    </div>

    </>
  )
}

export default App
