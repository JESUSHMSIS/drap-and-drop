import React, { useState } from "react";

export default function ReorderableList() {
  // ---------- ESTADO ----------
  const [source] = useState(["Item A", "Item B", "Item C"]);
  const [list, setList] = useState([]);

  // Índice que se está arrastrando dentro de la lista
  const [dragIndex, setDragIndex] = useState(null);

  // ---------- ORIGEN -> LISTA ----------
  const handleDragStartSource = (e, text) => {
    e.dataTransfer.setData("text/plain", text);
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleDragOverList = (e) => e.preventDefault();

  const handleDropOnList = (e) => {
    e.preventDefault();
    const text = e.dataTransfer.getData("text/plain");
    if (text && !list.includes(text)) setList((prev) => [...prev, text]);
  };

  // ---------- REORDENAR DENTRO DE LISTA ----------
  const handleDragStartList = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // Necesitamos algo en setData para que Firefox no ignore el evento
    e.dataTransfer.setData("text/plain", "");
  };

  const handleDragOverItem = (e, hoverIndex) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === hoverIndex) return;

    // Reordenar
    setList((prev) => {
      const newList = [...prev];
      const [dragged] = newList.splice(dragIndex, 1);
      newList.splice(hoverIndex, 0, dragged);
      return newList;
    });
    setDragIndex(hoverIndex); // actualizar índice mientras se mueve
  };

  const handleDragEnd = () => setDragIndex(null);

  // ---------- RENDER ----------
  return (
    <div style={{ display: "flex", gap: 40, fontFamily: "sans-serif" }}>
      {/* ORIGEN */}
      <div>
        <h3>Origen</h3>
        {source.map((txt) => (
          <div
            key={txt}
            draggable
            onDragStart={(e) => handleDragStartSource(e, txt)}
            style={{
              padding: 8,
              margin: 4,
              background: "#0af",
              color: "#fff",
              cursor: "grab",
            }}
          >
            {txt}
          </div>
        ))}
      </div>

      {/* LISTA DESTINO (reordenable) */}
      <div
        onDragOver={handleDragOverList}
        onDrop={handleDropOnList}
        style={{
          minWidth: 200,
          minHeight: 200,
          border: "2px dashed #666",
          padding: 12,
        }}
      >
        <h3>Lista destino</h3>
        {list.length === 0 && <p>(vacío)</p>}
        {list.map((txt, idx) => (
          <div
            key={txt}
            draggable
            onDragStart={(e) => handleDragStartList(e, idx)}
            onDragOver={(e) => handleDragOverItem(e, idx)}
            onDragEnd={handleDragEnd}
            style={{
              padding: 8,
              margin: 4,
              background: dragIndex === idx ? "#ffa" : "#eee",
              cursor: "move",
              color: "#000",
            }}
          >
            {idx}: {txt}
          </div>
        ))}
      </div>
    </div>
  );
}
