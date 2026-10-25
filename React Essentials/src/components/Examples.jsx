import TabButton from '../components/TabButton';
import {useState} from 'react';
import { EXAMPLES } from '../data-with-examples'; 
import Section from './Section';

export default function Examples() {

    // const tabActionMessage = useState('Please select a tab');
    // useState return an array of only 2 elements. first element is current data snapshot for component, which will be latest.
    // Second element is the function, that can be executed to update this variable (first element). 
    // Calling this second element function also tells react to reload the component again. 
    const [tabActionMessage, updateTabContent] = useState();
    
    function handleClickGeneric(name) {
        updateTabContent(name);
    }

    return (
        <Section id='examples' heading='Examples'>
            <menu>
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
        </Section>
    )
}