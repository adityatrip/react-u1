import { useState } from 'react';

import Header from './components/Header.jsx'
import { CORE_CONCEPTS } from './data.js';
import CoreConcepts from './components/CoreConcepts.jsx';
import TabButton from './components/TabButton.jsx';
import { EXAMPLES } from './data-with-examples.js';

function App() {
    // const tabActionMessage = useState('Please select a tab');
    // useState return an array of only 2 elements. first element is current data snapshot for component, which will be latest.
    // Second element is the function, that can be executed to update this variable (first element). 
    // Calling this second element function also tells react to reload the component again. 
    const [tabActionMessage, updateTabContent] = useState();

    let tabContent = 'Please select a tab.';

    function handleClickGeneric(name) {
        // tabContent = name;
        updateTabContent(name);
    }

    return (
        <div>
            <Header></Header>
            <main>
                <section id='core-concepts'>
                    <h2>Time to get started!</h2>
                    <ul>
                        {CORE_CONCEPTS.map((conceptItem) => <CoreConcepts {...conceptItem} key={conceptItem.title}></CoreConcepts>)}
                        Above approach uses map function of js, which return a new array consisting of 
                    </ul>
                        {/* This below approach is not perfect. We still have a better approach on displaying Core Concepts array. */}
                    {/* <ul>
                        <CoreConcepts title={CORE_CONCEPTS[0].title} image={CORE_CONCEPTS[0].image} description={CORE_CONCEPTS[0].description} />
                        <CoreConcepts {...CORE_CONCEPTS[1]} />
                        <CoreConcepts {...CORE_CONCEPTS[2]} />
                        <CoreConcepts {...CORE_CONCEPTS[3]} />
                    </ul> */}
                </section>
                <section id='examples'>
                    <h2>Examples</h2>
                    <menu>
                        <TabButton
                            onSelect={() => handleClickGeneric('components')}
                            isSelected={tabActionMessage === 'components'}>Components</TabButton>
                        <TabButton
                            onSelect={() => handleClickGeneric('jsx')}
                            isSelected={tabActionMessage === 'jsx'}>JSX</TabButton>
                        <TabButton
                            onSelect={() => handleClickGeneric('props')}
                            isSelected={tabActionMessage === 'props'}>Props</TabButton>
                        <TabButton
                            onSelect={() => handleClickGeneric('state')}
                            isSelected={tabActionMessage === 'state'}>State</TabButton>
                    </menu>
                    {/* <p>{tabActionMessage}</p> */}
                    {/* Below approach can be altered with && usage, and using null as else part of ternary expression.
                    We can also use a separate variable, set the value dynamically outside jsx, but inside component, and simply output the variable. */}
                    {!tabActionMessage ?
                        <p>Please select a topic.</p>
                        :
                        <div id='tab-content'>
                            <h3>{EXAMPLES[tabActionMessage].title}</h3>
                            <p>{EXAMPLES[tabActionMessage].description}</p>
                            <pre>
                                <code>
                                    {EXAMPLES[tabActionMessage].code}
                                </code>
                            </pre>
                        </div>
                    }
                </section>
            </main>
        </div>
    );
}

export default App;
