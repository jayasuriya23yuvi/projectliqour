import "./Input.css";




function InputBox() {
    return (
        <>
    <div className="searchbox">
        <input type="text" placeholder="Enter the customer number" className="input"/>
        <button className="searchbutton">Search</button>
    </div>
    </>
    );
}
export default InputBox;