import { Button } from './ui/button';
import { FaArrowUp } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import axios from 'axios';
type FormData = {
   prompt: string;
};
const Chatbot = () => {
   const {
      register,
      handleSubmit,
      reset,
      formState: { isSubmitting, isValid },
   } = useForm<FormData>();
   const onSubmit = (data: FormData) => {
      console.log('submitting data');
      console.log(data);
      // send axios request to server
      axios.post('/api/chat', {
         prompt: data.prompt,
      });
      reset();
   };
   const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         handleSubmit(onSubmit)();
      }
   };
   return (
      <form
         onSubmit={handleSubmit(onSubmit)}
         onKeyDown={onKeyDown}
         className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl"
      >
         <textarea
            {...register('prompt', {
               required: true,
               validate: (value) => value.trim().length > 0,
            })}
            className="w-full border-0 focus:ring-0 focus:outline-none resize-none"
            placeholder="Ask anything"
            maxLength={1000}
         />
         <Button
            disabled={isSubmitting || !isValid}
            className="w-10 h-10 rounded-full"
         >
            <FaArrowUp />
         </Button>
      </form>
   );
};

export default Chatbot;
