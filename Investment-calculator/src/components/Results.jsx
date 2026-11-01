import { calculateInvestmentResults, formatter } from './../util/investment';

export default function Results({ userInput, isValidInput }) {
    console.log(userInput);
    const finalResult = calculateInvestmentResults(userInput);
    console.log(finalResult);
    const initialInvestment = finalResult[0].valueEndOfYear - finalResult[0].interest - finalResult[0].annualInvestment;

    return <>
        {isValidInput ?
            <table id='result'>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment value</th>
                        <th>Investment (year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capitals</th>
                    </tr>
                </thead>
                <tbody>
                    {finalResult.map(yearData => {

                        const totalInterest = yearData.valueEndOfYear - (yearData.annualInvestment * yearData.year) - initialInvestment;
                        const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

                        return <tr key={yearData.year}>
                            <td>{yearData.year}</td>
                            <td>{formatter.format(yearData.valueEndOfYear)}</td>
                            <td>{formatter.format(yearData.interest)}</td>
                            <td>{formatter.format(totalInterest)}</td>
                            <td>{formatter.format(totalAmountInvested)}</td>
                        </tr>
                    })}
                </tbody>
            </table>
            :
            <p>Input is invalid</p>
        }
    </>
}