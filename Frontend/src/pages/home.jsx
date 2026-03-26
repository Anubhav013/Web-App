import React, { useState, useEffect } from "react"; // Added useState here

function Home() {
  // 1. Initialize state as an empty array if you expect a list
  const [data, setData] = useState([]);
  const [user, setUser] = useState();
  useEffect(() => {

    const fetchdata = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const result = await response.json();
        console.log(result);
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    const fetchusers = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/users');
        const result = await response.json();
        console.log(result);
        setUser(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };


    fetchdata();
    fetchusers();
    
  }, []); 

   return(
    <div className="App">
      <h1>{user}</h1>
        <ul>
{data.map((item,index) =>(<>
    <li key={item.id}>{item.title}</li>
    <li>{item.body}</li>
    </>
))

}


        </ul>
     
    </div>
  );
}
export default Home;