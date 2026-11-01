const reactDescs = ['Fundamental', 'Crucial', 'Core'];
import reactCoreConecpt from '../assets/react-core-concepts.png';
import "./Header.css"; // Here also it can be included.

// first custom component
export default function Header() {
  const desc = reactDescs[getRandomInt(2)];

  return (<header>
    <img src={reactCoreConecpt} alt="Stylized atom" />
    <h1>React Essentials</h1>
    <p>
      {desc} React concepts you will need for almost any app you are
      going to build!
    </p>
  </header>)
}

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}