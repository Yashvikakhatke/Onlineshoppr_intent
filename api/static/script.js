
document.getElementById('prediction-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const data = {
        Administrative: parseInt(document.getElementById('Administrative').value),
        Administrative_Duration: parseFloat(document.getElementById('Administrative_Duration').value),
        Informational: parseInt(document.getElementById('Informational').value),
        Informational_Duration: parseFloat(document.getElementById('Informational_Duration').value),
        ProductRelated: parseInt(document.getElementById('ProductRelated').value),
        ProductRelated_Duration: parseFloat(document.getElementById('ProductRelated_Duration').value),
        BounceRates: parseFloat(document.getElementById('BounceRates').value),
        ExitRates: parseFloat(document.getElementById('ExitRates').value),
        PageValues: parseFloat(document.getElementById('PageValues').value),
        SpecialDay: parseFloat(document.getElementById('SpecialDay').value),
        Month: parseInt(document.getElementById('Month').value),
        OperatingSystems: parseInt(document.getElementById('OperatingSystems').value),
        Browser: parseInt(document.getElementById('Browser').value),
        Region: parseInt(document.getElementById('Region').value),
        TrafficType: parseInt(document.getElementById('TrafficType').value),
        VisitorType: parseInt(document.getElementById('VisitorType').value),
        Weekend: parseInt(document.getElementById('Weekend').value)
    };

    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result';
    resultDiv.textContent = 'Predicting...';
    resultDiv.classList.remove('hidden');

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || 'Prediction API failed');
        }

        if (
            typeof result.prediction !== 'number' ||
            typeof result.probability !== 'number' ||
            typeof result.message !== 'string'
        ) {
            throw new Error('Invalid prediction response: ' + JSON.stringify(result));
        }

        const probability = (result.probability * 100).toFixed(1);

        if (result.prediction === 1) {
            resultDiv.classList.add('purchase');
            resultDiv.innerHTML = `✅ ${result.message}<br><small>Probability: ${probability}%</small>`;
        } else {
            resultDiv.classList.add('no-purchase');
            resultDiv.innerHTML = `❌ ${result.message}<br><small>Probability: ${probability}%</small>`;
        }

    } catch (error) {
        resultDiv.textContent = 'Prediction Error: ' + error.message;
    }
})
