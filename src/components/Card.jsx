import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import {motion} from "framer-motion"


const Card = ({data, reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} dragElastic={1.2} dragTransition={{bounceStiffness:800, bounceDamping:30}} className="relative cursor-pointer w-60 flex-shrink-0 h-72 rounded-[30px] bg-zinc-900/90 p-8 px-5 text-white overflow-hidden">
      <FaRegFileAlt/> 
      <p className="mt-3 font-black leading-none text-sm">{data.desc}</p>
      <div className="footer absolute  bottom-0 left-0  w-full px-5 py-2">
        <div className="flex items-center justify-between py-8 mb-5">
          <h5>{data.filesize}</h5>
          <span className="w-8 h-8 bg-zinc-600 rounded-full flex items-center justify-center ">
            {data.close ? <IoClose className="cursor-pointer" /> : <MdOutlineFileDownload size={20} color="#fff" className="cursor-pointer" />}
          </span>
        </div>
        {
          data.tag.isOpen && (
            <div className={`tag w-full py-3 rounded-3xl ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600" } flex items-center justify-center mt-auto`}>
              <h3 className="text-md">{data.tag.tagTitle}</h3>
            </div>
          )}
        
      </div>
    </motion.div>
  )
}
    
export default Card