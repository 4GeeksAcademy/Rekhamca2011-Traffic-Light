import { useEffect, useState } from 'react';

const Home = () => {
  const initialColors = ['red', 'yellow', 'green'];
  const [colors, setColors] = useState(initialColors);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => (prevIndex + 1) % colors.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [colors.length]);

  const handleAdd = () => {
    if (!colors.includes('purple')) {
      setColors(prevColors => [...prevColors, 'purple']);
    }
  };

  const handleClick = (index) => {
    setActiveIndex(index);
  };
  return (
    <div className="container">
      <div className="traffic-light">
        {colors.map((color, index) => (
          <div
            key={color}
            className={`light ${color} ${activeIndex === index ? 'glow' : ''}`}
            onClick={() => handleClick(index)}
          ></div>
        ))}
      </div>

      <div className="button-container">
        <button onClick={handleAdd} className="btn btn-secondary m-2">
          Add Purple
        </button>
      </div>
    </div>
  );
};

export default Home;