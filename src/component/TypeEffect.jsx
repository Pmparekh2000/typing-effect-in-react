import React, { useEffect, useState, useRef } from 'react'

const TypeEffect = ({text="", delay=0}) => {
  const [outputString, setOutputString] = useState(text);
  const velocityRef = useRef({speed: 1, index: 0});

  useEffect(() => {
    const stringInterval = setInterval(() => {
        velocityRef.current.index += velocityRef.current.speed;
        setOutputString(text.slice(0, velocityRef.current.index));
        if (velocityRef.current.index === text?.length) {
            velocityRef.current.speed = -1;
        } else if (velocityRef.current.index === 0) {
            velocityRef.current.speed = 1;
        }
    }, delay);

    return () => {
        clearInterval(stringInterval);
    }
  }, [text, delay]);

  return (
    <h1>{outputString}
        <span className='hideAndShow'>|</span>
    </h1>
  )
}

export default TypeEffect