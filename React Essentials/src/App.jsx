import reactCoreConecpt from './assets/react-core-concepts.png';
const reactDescs = ['Fundamental', 'Crucial', 'Core'];
import componentImg from './assets/components.png';
import {CORE_CONCEPTS} from './data.js';

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

// first custom component
function Header() {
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

function CoreConcepts({title, image, description}) {
  return (
    <li>
      <img src={image} alt={title}></img>
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  )
}

function App() {
  return (
    <div>
      <Header></Header>
      <main>
        <section id='core-concepts'>
          <h2>Time to get started!</h2>
          <ul>
            <CoreConcepts title= {CORE_CONCEPTS[0].title} image={CORE_CONCEPTS[0].image} description={CORE_CONCEPTS[0].description}/>
            <CoreConcepts {... CORE_CONCEPTS[1]}/>
            <CoreConcepts {... CORE_CONCEPTS[2]}/>
            <CoreConcepts {... CORE_CONCEPTS[3]}/>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
