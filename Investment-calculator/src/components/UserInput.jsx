
export default function UserInput({userInputProp, onChange1}) {

    return <section id="user-input">
        <div className='input-group'>
            <p>
                <label>Initial Investment</label>
                <input 
                    type='number' 
                    required
                    value={userInputProp.initialInvestment}
                    onChange={(event) => onChange1('initialInvestment', event.target.value)}
                    ></input>
            </p>

            <p>
                <label>Annual Investment</label>
                <input type='number' 
                    required
                    value={userInputProp.annualInvestment}
                    onChange={(event) => onChange1('annualInvestment', event.target.value)}></input>
            </p>
        </div>
        <div className='input-group'>
            <p>
                <label>Expected Return</label>
                <input type='number' 
                    required
                    value={userInputProp.expectedReturn}
                    onChange={(event) => onChange1('expectedReturn', event.target.value)}></input>
            </p>

            <p>
                <label>Duration</label>
                <input type='number' 
                    required
                    value={userInputProp.duration}
                    onChange={(event) => onChange1('duration', event.target.value)}></input>
            </p>
        </div>
    </section>
}