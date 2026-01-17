import Card from "./card";
import { useRef, useState } from "react";

export default function ForeGround(){
  const initialFiles = [
    {
      desc: "This file contains important data and information, ready to be shared or downloaded easily.",
      fileSize: "0.34MB",
      close: true,
      tagOpen: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "Green" }
    },
    {
      desc: "This report summarizes key performance metrics, trends, and insights for recent project activities.",
      fileSize: "0.78MB",
      close: false,
      tagOpen: true,
      tag: { isOpen: false, tagTitle: "Download Now", tagColor: "Blue" }
    },
    {
      desc: "These notes include main discussion points, action items, and references from recent meetings.",
      fileSize: "0.19MB",
      close: true,
      tagOpen: true,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "Blue" }
    },
    {
      desc: "This image showcases visual content, diagrams, or photos suitable for presentations or reports.",
      fileSize: "0.56MB",
      close: false,
      tagOpen: false,
      tag: { isOpen: false, tagTitle: "Download Now", tagColor: "Blue" }
    }
  ];

  const [files, setFiles] = useState(initialFiles);
  const ref = useRef(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newDesc, setNewDesc] = useState("");

  function addCard(noteText){
    const newCard = {
      desc: noteText,
      fileSize: "0.01MB",
      close: true,
      tagOpen: false,
      tag: { isOpen: false, tagTitle: "", tagColor: "Green" }
    };
    setFiles(prev => [newCard, ...prev]);
  }

  function handleSaveNew(){
    if(!newDesc.trim()) return;
    addCard(newDesc.trim());
    setNewDesc("");
    setShowAdd(false);
  }

  return (
    <>
      <div ref={ref} className="fixed z-[3] w-full h-full flex gap-10 flex-wrap p-3">
        {files.map((item, idx) => (
          <Card
            key={idx}
            reference={ref}
            desc={item.desc}
            fileSize={item.fileSize}
            close={item.close}
            tagOpen={item.tagOpen}
            tag={item.tag}
            isOpen={item.tag.isOpen}
            tagColor={item.tag.tagColor}
          />
        ))}

        {/* Floating add button + panel */}
        <div className="fixed bottom-6 right-6 z-50">
          {!showAdd ? (
            <button onClick={()=>setShowAdd(true)} className="w-12 h-12 rounded-full bg-blue-600 text-white text-xl flex items-center justify-center shadow-lg">+</button>
          ) : (
            <div className="bg-zinc-900 p-3 rounded-lg w-64 shadow-lg">
              <textarea
                value={newDesc}
                onChange={(e)=>setNewDesc(e.target.value)}
                placeholder="Enter note for new card"
                className="w-full h-28 p-2 text-sm rounded-md bg-zinc-800 text-white resize-none"
              />
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={()=>{setShowAdd(false); setNewDesc("");}} className="px-3 py-1 rounded bg-zinc-700 text-white">Cancel</button>
                <button onClick={handleSaveNew} className="px-3 py-1 rounded bg-green-600 text-white">Add</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}