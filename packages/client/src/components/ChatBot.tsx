import { Button } from './ui/button';
import { FaArrowUp } from 'react-icons/fa';

const Chatbot = () => {
   return (
      <div className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl">
         <textarea
            className="w-full border-0 focus:ring-0 focus:outline-none resize-none"
            placeholder="Ask anything"
            maxLength={1000}
         />
         <Button className="w-10 h-10 rounded-full">
            <FaArrowUp />
         </Button>
      </div>
   );
};

export default Chatbot;
