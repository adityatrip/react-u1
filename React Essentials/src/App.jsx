import Header from './components/Header.jsx'
import { CORE_CONCEPTS } from './data.js';
import CoreConcepts from './components/CoreConcepts.jsx';
import TabButton from './components/TabButton.jsx';

function App() {

    function handleClick() {
        console.log('Hello world')
    }

    function handleClickGeneric(name) {
        console.log(name);
    }

    return (
        <div>
            <Header></Header>
            <main>
                <section id='core-concepts'>
                    <h2>Time to get started!</h2>
                    <ul>
                        <CoreConcepts title={CORE_CONCEPTS[0].title} image={CORE_CONCEPTS[0].image} description={CORE_CONCEPTS[0].description} />
                        <CoreConcepts {...CORE_CONCEPTS[1]} />
                        <CoreConcepts {...CORE_CONCEPTS[2]} />
                        <CoreConcepts {...CORE_CONCEPTS[3]} />
                    </ul>
                </section>
                <section id='examples'>
                    <h2>Examples</h2>
                    <menu>
                        <TabButton onSelect={handleClick}>Components</TabButton>
                        <TabButton onSelect={ () => handleClickGeneric('JSX')}>JSX</TabButton>
                        <TabButton>Props</TabButton>
                        <TabButton>State</TabButton>
                    </menu>

                </section>
            </main>
        </div>
    );
}

export default App;
