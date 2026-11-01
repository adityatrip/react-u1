export default function Section(propObj) {
    return (
        <section id={propObj.id}>
            <h2>{propObj.heading}</h2>
            {propObj.children}
        </section>
    )
}