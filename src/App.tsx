
import { useState } from 'react';
import Button from "./components/button"
import Heading from './components/heading'
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Hello React + TypeScript!</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me!!
      </button>
      <Button/>
      <Heading/>
    </div>
  );
}
        