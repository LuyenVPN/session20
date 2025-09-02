import React, { useState, useRef, useEffect } from "react";

export default function B6() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <h2>Ung dung react voi modal va focus input</h2>
      <button onClick={handleOpen}>Mo</button>
      {open && (
        <div>
          <h3>Dang nhap</h3>
          <input
            type="text"
            ref={inputRef}
            placeholder="Nhap ten nguoi dung"
          />
          <br />
          <button onClick={handleClose}>Dong</button>
        </div>
      )}
    </div>
  );
}
