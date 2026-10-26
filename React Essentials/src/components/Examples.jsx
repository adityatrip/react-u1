import TabButton from '../components/TabButton';
import {useState} from 'react';
import { EXAMPLES } from '../data-with-examples'; 
import Section from './Section';
import Tabs from './Tabs';

export default function Examples() {

    // const tabActionMessage = useState('Please select a tab');
    // useState return an array of only 2 elements. first element is current data snapshot for component, which will be latest.
    // Second element is the function, that can be executed to update this variable (first element). 
    // Calling this second element function also tells react to reload the component again. 
    const [tabActionMessage, updateTabContent] = useState();
    
    function handleClickGeneric(name) {
        updateTabContent(name);
    }

    let tabContent = <p>Please select a topic.</p>

    if (tabActionMessage) {
        tabContent = <div id='tab-content'>
            <h3>{EXAMPLES[tabActionMessage].title}</h3>
            <p>{EXAMPLES[tabActionMessage].description}</p>
            <pre>
                <code>
                    {EXAMPLES[tabActionMessage].code}
                </code>
            </pre>
        </div>
    }

    return (
        <Section id='examples' heading='Examples'>
            <Tabs buttonsContainer="menu"
            // here, we have to pass custom component as buttonsContainer={Section}
                buttons={
                <>
                    <TabButton
                        onClick={() => handleClickGeneric('components')}
                        isSelected={tabActionMessage === 'components'}>Components</TabButton>
                    <TabButton
                        onClick={() => handleClickGeneric('jsx')}
                        isSelected={tabActionMessage === 'jsx'}>JSX</TabButton>
                    <TabButton
                        onClick={() => handleClickGeneric('props')}
                        isSelected={tabActionMessage === 'props'}>Props</TabButton>
                    <TabButton
                        onClick={() => handleClickGeneric('state')}
                        isSelected={tabActionMessage === 'state'}>State</TabButton>
                </>
            }> 
                {tabContent} 
            </Tabs>
        </Section>
    )
}