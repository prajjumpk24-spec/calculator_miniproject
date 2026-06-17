import React, { useState, useEffect } from "react";
import { evaluate } from "mathjs";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    if (input === "Error") {
      setInput(value);
      return;
    }
    setInput((prev) => prev + value);
  };

  const clearDisplay = () => {
    setInput("");
  };

  const backspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      if (!input) return;

      const result = evaluate(input).toString();

      setHistory((prev) => [
        `${input} = ${result}`,
        ...prev.slice(0, 4),
      ]);

      setInput(result);
    } catch {
      setInput("Error");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      if ("0123456789+-*/.".includes(key)) {
        setInput((prev) => prev + key);
      }

      if (key === "Enter") {
        calculate();
      }

      if (key === "Backspace") {
        backspace();
      }

      if (key === "Escape") {
        clearDisplay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  const buttons = [
    "AC",
    "⌫",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
  ];

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Segoe UI',sans-serif;
        }

        .app{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:linear-gradient(
            135deg,
            #0f172a,
            #1e293b,
            #312e81
          );
          overflow:hidden;
          position:relative;
        }

        .circle{
          position:absolute;
          border-radius:50%;
          filter:blur(100px);
        }

        .circle1{
          width:280px;
          height:280px;
          background:#00e5ff;
          top:5%;
          left:5%;
          animation:float 8s infinite ease-in-out;
        }

        .circle2{
          width:240px;
          height:240px;
          background:#ff00c8;
          bottom:5%;
          right:5%;
          animation:float 10s infinite ease-in-out;
        }

        @keyframes float{
          50%{
            transform:translateY(-40px);
          }
        }

        .calculator{
          width:400px;
          padding:25px;
          border-radius:30px;
          background:rgba(255,255,255,0.08);
          backdrop-filter:blur(25px);
          border:1px solid rgba(255,255,255,0.15);
          box-shadow:
            0 25px 50px rgba(0,0,0,.4),
            inset 0 1px 1px rgba(255,255,255,.2);
          z-index:10;
          animation:cardFloat 4s infinite ease-in-out;
        }

        @keyframes cardFloat{
          50%{
            transform:translateY(-10px);
          }
        }

        .header{
          display:flex;
          gap:8px;
          margin-bottom:20px;
        }

        .dot{
          width:12px;
          height:12px;
          border-radius:50%;
        }

        .red{
          background:#ff5f57;
        }

        .yellow{
          background:#ffbd2e;
        }

        .green{
          background:#28c840;
        }

        .title{
          color:white;
          text-align:center;
          margin-bottom:15px;
          letter-spacing:3px;
        }

        .history{
          color:#cbd5e1;
          font-size:0.85rem;
          margin-bottom:15px;
          max-height:90px;
          overflow-y:auto;
        }

        .history div{
          margin-bottom:5px;
        }

        .display{
          width:100%;
          min-height:90px;
          border-radius:20px;
          background:rgba(0,0,0,.35);
          color:#00e5ff;
          font-size:2.8rem;
          font-weight:600;
          display:flex;
          justify-content:flex-end;
          align-items:center;
          padding:20px;
          margin-bottom:20px;
          overflow-x:auto;

          text-shadow:
            0 0 10px #00e5ff,
            0 0 20px #00e5ff;

          box-shadow:
            inset 0 0 20px rgba(0,229,255,.2);
        }

        .buttons{
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:12px;
        }

        button{
          height:65px;
          border:none;
          border-radius:18px;
          font-size:1.2rem;
          cursor:pointer;
          color:white;
          background:rgba(255,255,255,.08);

          transition:all .2s ease;

          box-shadow:
            0 4px 12px rgba(0,0,0,.25);
        }

        button:hover{
          transform:translateY(-3px);
          background:rgba(255,255,255,.15);

          box-shadow:
            0 0 15px rgba(255,255,255,.25);
        }

        button:active{
          transform:scale(.94);
        }

        .operator{
          background:#7c3aed;
        }

        .operator:hover{
          background:#8b5cf6;
        }

        .equal{
          background:#06b6d4;
        }

        .equal:hover{
          background:#22d3ee;
        }

        .clear{
          background:#ef4444;
        }

        .clear:hover{
          background:#f87171;
        }

        .zero{
          grid-column:span 2;
        }

        @media(max-width:500px){
          .calculator{
            width:95%;
          }

          .display{
            font-size:2rem;
          }

          button{
            height:58px;
          }
        }
      `}</style>

      <div className="app">
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>

        <div className="calculator">
          <div className="header">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>

          <h2 className="title">CALCULATOR</h2>

          <div className="history">
            {history.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>

          <div className="display">
            {input || "0"}
          </div>

          <div className="buttons">
            {buttons.map((btn) => (
              <button
                key={btn}
                className={`
                  ${["+", "-", "*", "/"].includes(btn) ? "operator" : ""}
                  ${btn === "=" ? "equal" : ""}
                  ${btn === "AC" ? "clear" : ""}
                  ${btn === "0" ? "zero" : ""}
                `}
                onClick={() => {
                  if (btn === "AC") clearDisplay();
                  else if (btn === "⌫") backspace();
                  else if (btn === "=") calculate();
                  else handleClick(btn);
                }}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}