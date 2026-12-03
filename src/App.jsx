import './App.css'
import { Routes,Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Home from './pages/Home'
import Edit from './pages/Edit'
import New from './pages/New'
import NotFound from './pages/NotFound'
import Button from './components/Button'
import Header from './components/Header'

function App() {
  return (
      <div>
        <Header title='Header'
        leftchild={<Button text='left'/>}
        rightchild={<Button text='right'/>}/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/new' element={<New/>}/>
      <Route path='/edit/:id' element={<Edit/>}/>
      <Route path='/diary/:id' element={<Diary/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    </div>
  )
}

export default App
