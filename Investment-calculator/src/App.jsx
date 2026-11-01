import Header from "./components/Header.jsx"
import UserInput from "./components/UserInput.jsx"
import Results from './components/Results.jsx';
import { useState } from 'react';

function App() {

    const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    });

    const isValidInput = userInput.duration > 0;
    
    function handleChange(inputIdentifier, newValue) {
        setUserInput((prevUserInput) => {
            return {
                ... prevUserInput,
                [inputIdentifier]: +newValue
            }
        })
    }

    return (<>
        <Header></Header>
        <UserInput userInputProp = {userInput} onChange1={handleChange}></UserInput>
        <Results userInput={userInput} isValidInput={isValidInput}/>
    </>)
}

export default App
