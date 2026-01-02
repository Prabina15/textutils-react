import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import { useActionState, useState } from 'react';
import Alert from './components/Alert';

//import About from './components/About';


function App() {
  const[mode , setMode]= useState('dark'); //whether dark mode is enabled or not
  const[alert, setAlert]= useState(null);

 const showAlert=(message, type)=>{
  setAlert({
    msg: message,
    type: type
  });
  setTimeout(() => {
     setAlert(null);
   }, 3000);
 }  

 const toggleMode =()=>{
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor='#183c72ff';
      showAlert("Dark mode has been enabled","success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("Light mode has been enabled","success");
    }
    };
  return (
    <>
    <Navbar title="TextUtils2" mode={mode} toggleMode={toggleMode} />
    <Alert alert={alert} />
    <div className='container'>
    <TextForm heading="Enter the text to analyze below"  mode={mode} showAlert={showAlert} />
    {/* <About /> */}
    </div>
    
  
   </>
  );
}

export default App;
