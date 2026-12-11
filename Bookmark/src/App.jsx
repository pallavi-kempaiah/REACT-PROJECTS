import { useState,useEffect} from "react";
function CRUD(){
  const [book,setBook]=useState("");
  const [url,setUrl]=useState("");
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);
  function handleAdd(){
    if(book.trim()!="" && url.trim()!=""){
      setBooks([...books,{book,url}]);
      setBook("");
      setUrl("");
    }
  }
  return(
    <div>
      <input 
       type="text"
       value={book}
       placeholder="enter the book name... "
       onChange={(e)=>setBook(e.target.value)}
       />
       <input
        type="url"
         value={url}
        placeholder="enter the url.."
         onChange={(e)=>setUrl(e.target.value)}
        />
        <button onClick={handleAdd}>Add Book</button>
        <ul>
          {books.map((item,index)=>{
            return (
              <div key={index}>
                <li>{item.book} - {item.url}</li>
                <button onClick={()=>window.open(item.url,"_blank")}>visit</button>
              </div>
            )
          })}
        </ul>
    </div>
  );
}
export default function Details(){
  return (
    <CRUD />
  );
}