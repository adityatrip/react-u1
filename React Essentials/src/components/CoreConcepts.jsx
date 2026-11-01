import { CORE_CONCEPTS } from "./../data-with-examples";
import CoreConcept from '../components/CoreConcept';
import Section from './Section';

export default function CoreConcepts() {
    return (
        <Section id='core-concepts' heading='Time to get started!'>
            <ul>
                {CORE_CONCEPTS.map((conceptItem) => <CoreConcept {...conceptItem} key={conceptItem.title}></CoreConcept>)}
                {/* Above approach uses map function of js, which return a new array consisting of  */}
            </ul>
                {/* This below approach is not perfect. We still have a better approach on displaying Core Concepts array. */}
            {/* <ul>
                <CoreConcept title={CORE_CONCEPTS[0].title} image={CORE_CONCEPTS[0].image} description={CORE_CONCEPTS[0].description} />
                <CoreConcept {...CORE_CONCEPTS[1]} />
                <CoreConcept {...CORE_CONCEPTS[2]} />
                <CoreConcept {...CORE_CONCEPTS[3]} />
            </ul> */}
        </Section>
    )
}