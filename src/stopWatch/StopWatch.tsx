import React from 'react';

const [isRunning, setIsRunning] = useState<boolean>(false);
const [time, setTime] = useState<number>(0);

const StopWatch = () => {
  return (
    <div className='text-center mt-[50px]'>
        <h1>00:00:00</h1>
      <button>Start</button>
      <button>Pause</button>
      <button>reset</button>

    </div>
  )
}

export default  StopWatch;
