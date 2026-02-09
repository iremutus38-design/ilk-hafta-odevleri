import { useState } from 'react';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

function Dashboard() {
  const [count, setCount] = useState(0);

  const incrementCount = () => setCount(count + 1);

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px', border: '2px solid gray' }}>
      <LeftPanel onButtonClick={incrementCount} />
      
      <RightPanel displayValue={count} />
    </div>
  );
}

export default Dashboard;