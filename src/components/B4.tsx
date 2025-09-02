import React, { useState, useEffect } from "react";

export default function B4() {
  const [title, setTitle] = useState("");
  useEffect(() => {
    document.title = title || "Chua co tieu de";
  }, [title]); 
  return (
    <div>
      <div>Chao mung</div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhap tieu de"
      />
    </div>
  );
}
