/**Method 1 to fetch API 
const App = () => {

    const getData = async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')

        const data = await response.json()
        console.log(data)
    }

    return (
        <div>
            <button onClick={getData}>
                GET DATA
            </button>
        </div>
    )
}

export default App */

/***Method 2 using Axios to Fetch API 

import React from 'react'
import axios from 'axios'
const App = () => {
    const getData = async ()=>{
        const response = await axios('https://jsonplaceholder.typicode.com/posts/1')

        const data = await response.json()
        console.log(data) ;
         
    }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
    </div>
  )
}

export default App*/

import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";


const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`,
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );

  let printUserData = (
    <h3 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem = {elem}/>
        </div>
      );
    });
  }

  return (
  <div className="bg-black h-screen flex flex-col text-white overflow-hidden">

    {/* Image container - only this section will scroll */}
    <div className="flex-1 overflow-y-auto p-4">
      <div className="flex flex-wrap gap-4 p-2">
        {printUserData}
      </div>
    </div>

    {/* Pagination - stays at the bottom */}
    <div className="flex justify-center gap-6 items-center p-4 bg-black shrink-0">

      <button
        disabled={index === 1}
        className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold disabled:opacity-60"
        onClick={() => {
          setIndex(index - 1);
          setUserData([]);
        }}
      >
        Prev
      </button>

      <h4>Page {index}</h4>

      <button
        className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        onClick={() => {
          setIndex(index + 1);
          setUserData([]);
        }}
      >
        Next
      </button>

    </div>
  </div>
);
};

export default App;
