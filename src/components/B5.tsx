import React, { useEffect, useState } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []); 

  return (
    <div>
      <h1>Bo dem thoi gian</h1>
      <p>So giay: {count}</p>
    </div>
  );
}
