import  {useState} from 'react'

export default function TextForm(props) {
  const handleUpClick = ()=>{
    // console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("converted to uppercase" , "success");
  }
  const handleLoClick = ()=>{
    // console.log("Uppercase was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("converted to loewercase", "success");
  }
  const handleOnChange = (event)=>{
    // console.log("On change");
    setText(event.target.value);
    props.showAlert("converted to onchange", "sucess");
  }
   
  const handleClearClick = ()=>{
    // console.log("On change");
    let newText = ' ' 
    setText(newText);
    props.showAlert("converted to clear" , "success");
  }
  const handleCopy = () => {
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("converted to copy", "success");
  }
  const handleExtraSpaces = () =>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("remove extra space" , "success");
  }

  // const handleCapitalizedClick = ()=>{
  //   console.log("Capitalizedcase was clicked" + text);
  //   let newText = text.toCapitalizedCase();
  //   setText(newText);
  // }
   
  const [text,setText] = useState('');
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.heading}</h1>
       <div className="mb-3">
       <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgrounColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'grey':'#042743'}} id="myBox" rows="8"></textarea>
       </div>
     <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to Lowercase</button>
     <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Uppercase</button>
     <button className="btn btn-primary mx-1" onClick={handleClearClick}>Clear the text</button> 
     {/* <button className="btn btn-primary mx-1" onClick={handleCapitalizedClick}>Convert to CapitalizedCase</button> */}
     <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove Extraspace</button>
     <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy Text</button>
     </div> 
     <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
     <h1>Your text summary</h1>
     <p>{text.split(" ").length-1} words and{text.length} characters</p>
     <p>{0.008 * text.split(" ").length} Minutes read</p>
     <h2>Preview</h2>
     <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}