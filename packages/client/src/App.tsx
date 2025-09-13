import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
   const [message, setMessage] = useState('');

   useEffect(() => {
      fetch('/api/hamo')
         .then((res) => res.json())
         .then((data) => {
            setMessage(data.message);
         });
   }, []);
   const handleButtonClick = () => {
      setMessage('Hi');
   };
   return (
      <>
         <h1 className="text-3xl font-bold underline text-red-500">
            {message}
         </h1>
         <Button variant={'outline'} onClick={handleButtonClick}>
            Click me
         </Button>
      </>
   );
}

export default App;
