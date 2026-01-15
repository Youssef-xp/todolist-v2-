import './App.css';
import Todolist from './Todolist';

import { Mycontexte } from './Context/Mycontexte';
import { useState } from 'react';


function App() {
    const [todos  , settodos ] = useState([
        {id:1  , title:"قراءة كتب " , iscomplet:false , details:"قراءة "},
        {id:2  , title:"انجاز مشروع متكامل " , iscomplet:false , details:"انجاز "},
        {id:3  , title:"مشهدة حلقة ون بيس " , iscomplet:false , details:" مشهدة"}, ]
       ) ; 
  
  return (
    <div className="App" >
      <Mycontexte.Provider value={{todos , settodos}}>

      <Todolist />

      </Mycontexte.Provider>




     
    </div>
  );
}

export default App;
