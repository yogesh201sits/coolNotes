import Card from "./card";
import { useRef } from "react";

export default function ForeGround(){
   let files = [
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

   const ref = useRef(null);

    return (
        <>
            <div ref={ref} className="fixed z-[3] w-full h-full flex gap-10 flex-wrap p-3">
                {files.map((item,idx)=>(
                    <Card key={idx} reference={ref} desc={item.desc} fileSize={item.fileSize} close={item.close}tagOpen={item.tagOpen}tag={item.tag}isOpen={item.tag.isOpen}tagColor={item.tag.tagColor}/>
                ))}
            
            </div>
        </>
    )
}