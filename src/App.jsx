import { useState } from 'react'
import Header from './Header'
import Button from './Button'
import Total from './Total'
import Toolbar from './Toolbar'
import ListComponent from './ListComponent'


function App() {
  const [count, setCount]=useState(0)
  return (
    <>
    <div>
      <Header/>
      <Button/>
      <Total/>
      <Toolbar/>
      <ListComponent/>
    </div>
    </>
  );
}

export default App;
      