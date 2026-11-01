export default function Tabs({children, buttons, buttonsContainer}) {
    const BtnContainer = buttonsContainer; // this makes Tabs component more reuseable, as we can use multiple types of html elements here.
    return <>
        <BtnContainer>
            {buttons}
        </BtnContainer>
        {children}
    </>
}