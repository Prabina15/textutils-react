import React, {useState} from 'react';

export default function TextForm(props) {
  const handleUpClick = ()=>{
    //  console.log("Uppercase was clicked");
     let newtext=text.toUpperCase();
      setText(newtext);
      props.showAlert("Converted to uppercase!","success");
  
  }
   const handleLowClick = ()=>{
    //  console.log("Lowercase was clicked");
     let newtext=text.toLowerCase();
      setText(newtext);
      props.showAlert("Converted to lowercase!","success");
   }
    const handleOnChange = (event)=>{
    //  console.log("Onchanged");
     setText(event.target.value);
  }

    const handleSpeak = ()=>{
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
    props.showAlert("Text to speech has been enabled","success");
  }

     const handleClearClick = () => {
    setText('');
    props.showAlert("Text cleared","success");
  };
  const [text, setText] = useState('Enter text here');
  
  // text = "new text"; // wrong way to change the state
  // setText("new text"); // correct way to change the state
  return (
    <>
    <div className='container' style={{color: props.mode === 'dark' ? 'white' : '#344f79ff'}} >
      
      <h2>{props.heading}</h2>
      <div className="mb-3">
        <label htmlFor="myBox" className="form-label">
        </label>
        <textarea className="form-control" id="myBox" value={text} onChange={handleOnChange}  style={{
            backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
            color: props.mode === 'dark' ? 'white' : '#3769b4ff'
          }}rows="8"
         ></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUpClick} >Convert to uppercase</button>
      <button className="btn btn-primary mx-2" onClick={handleLowClick} >Convert to lowercase</button>
      <button className="btn btn-primary mx-2" onClick={handleSpeak} >Speak</button>
      <button className="btn btn-primary mx-2" onClick={handleClearClick} >Clear Text</button>
    </div>

    <div className="container my-3"  style={{color: props.mode === 'dark' ? 'white' : '#344f79ff'}}>
      <h3>Your text summary </h3>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h3>Preview</h3>
      <p>{text.length>0?text:"Enter something to preview"}</p>
    </div>
    
      </>


  );
}
