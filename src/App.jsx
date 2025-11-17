import './App.css';
import { Routes,Route } from 'react-router-dom';
import HomePage from './components/homepage/homepage';
import Create from './components/create/create';
import Update from './components/update/update';
import UserList from './components/userlist/userlist';

const App = ()=>{

  return(
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/create' element={<Create/>}></Route>
      <Route path='/update/:id' element={<Update/>}></Route>
      <Route path='/userlist' element={<UserList/>}></Route>
    </Routes>
  )
}
export default App;