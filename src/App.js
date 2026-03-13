import React, { useEffect, useState } from "react";
import { FaRobot } from "react-icons/fa";
import "./App.css";

function App() {

  const [data,setData] = useState([]);
  const [search,setSearch] = useState("");
  const [favorites,setFavorites] = useState([]);
  const [typingText,setTypingText] = useState("");

  const fullText = "Generating AI ideas...";

  useEffect(()=>{

    fetch("https://opensheet.elk.sh/10nH6Xrz83C2xodtZMQMlapidiBGh-xpT2_mkedAVIoo/Sheet1")
    .then(res=>res.json())
    .then(result=>{
      setData(result);
    });

  },[]);

  // typing animation
  useEffect(()=>{

    let i = 0;

    const interval = setInterval(()=>{

      setTypingText(fullText.substring(0,i));

      i++;

      if(i > fullText.length){
        clearInterval(interval);
      }

    },80);

  },[]);

  const toggleFavorite = (title)=>{

    if(favorites.includes(title)){
      setFavorites(favorites.filter(f=>f!==title));
    }else{
      setFavorites([...favorites,title]);
    }

  }

  const filteredData = data.filter(item =>
    item["Video Title"]?.toLowerCase().includes(search.toLowerCase()) ||
    item["Keywords"]?.toLowerCase().includes(search.toLowerCase())
  );

  return(

    <div className="app">

      <header className="header">

        <div className="logo-container">

          <FaRobot className="robot-icon"/>

          <h1 className="logo">
            AI Idea Engine
          </h1>

        </div>

        <p>
          Automated by RSS • Gemini AI • Make Automation
        </p>

        <div className="typing">
          {typingText}
        </div>

        <input
          type="text"
          placeholder="Search AI ideas..."
          className="search"
          onChange={(e)=>setSearch(e.target.value)}
        />

      </header>

      <div className="analytics">

        <div className="stat">
          <h2>{data.length}</h2>
          <p>Total Ideas</p>
        </div>

        <div className="stat">
          <h2>{favorites.length}</h2>
          <p>Favorites</p>
        </div>

      </div>

      <div className="card-container">

        {filteredData.map((item,index)=>{

          const isFav = favorites.includes(item["Video Title"]);

          return(

            <div key={index} className="card">

              <div className="card-top">

                <h2>{item["Video Title"]}</h2>

                <button
                  className="fav-btn"
                  onClick={()=>toggleFavorite(item["Video Title"])}
                >
                  {isFav ? "⭐" : "☆"}
                </button>

              </div>

              <p className="hook">
                <span>Hook:</span> {item["Hook"]}
              </p>

              <p className="angle">
                <span>Angle:</span> {item["Angle"]}
              </p>

              <div className="keywords">

                {item["Keywords"] &&
                  item["Keywords"].split(",").map((k,i)=>(
                    <span key={i} className="tag">{k}</span>
                ))}

              </div>

            </div>

          )

        })}

      </div>

    </div>

  );

}

export default App;