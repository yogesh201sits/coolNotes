import { FaRegFileAlt } from "react-icons/fa";
import { AiOutlineDownload } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";

export default function Card({desc,fileSize,close,tag,isOpen,tagColor,reference}){

    return (
        <>
            <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} className="relative flex-shrink-0 w-60 h-80 bg-zinc-900/90 rounded-[50px] py-10 px-8 text-white p-5 overflow-hidden">
                <FaRegFileAlt/>
                <p className="text-sm leading-tight mt-5 font-semibold">{desc}</p>
                
                <div className="footer absolute bottom-0  w-full  left-0">
                    <div className="flex items-center justify-between px-8 py-3 mb-5">
                        <h5>{fileSize}</h5>
                        <span className="w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center ">
                            {close?<IoClose/>:<AiOutlineDownload size="1em" color="#fff"/>}
                        </span>
                    </div>
                    {isOpen&&(
                    <div className={`tag w-full py-4  ${tagColor==="Blue"?"bg-blue-600":"bg-green-600"}  flex items-center justify-center`}>
                        <h3 className="text-sm ">Download now</h3>
                    </div>)}
                </div>
            </motion.div>
        </>
    )
}