import { Button } from './ui/button';

const Chatbot = () => {
   return (
      <div className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl">
         <textarea className="w-full border-0 focus:ring-0 focus:outline-none resize-none" />
         <Button>Send</Button>
      </div>
   );
};

export default Chatbot;
