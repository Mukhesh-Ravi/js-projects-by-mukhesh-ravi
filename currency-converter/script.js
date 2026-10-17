async function fetchCountriesData() {
    try {
        const response = await fetch(
            'https://api.restcountries.com/countries/v5?response_fields=names.common,names.native,names.official,currencies,flag.emoji&limit=100&offset=0&api-key=rc_live_752ccdbb11b042e39b6a2e787d828280'
        );
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }
        
        const jsonResponse = await response.json();
        
        if (jsonResponse.data?.objects) {
            return jsonResponse.data.objects;
        }
        return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

function extractCurrencies(countriesData) {
    const currencyArray = []; 

    countriesData.forEach(country => {
    
        if (country.currencies && country.currencies.length > 0 && country.flag?.emoji) {
            
           
            country.currencies.forEach(currency => {
                const alreadyExists = currencyArray.some(item => item.code === currency.code);
                
                
                if (!alreadyExists && currency.code) {
                    currencyArray.push({
                        code: currency.code,
                        name: currency.name,
                        flag: country.flag.emoji
                    });
                }
            });
        }
    });

    return currencyArray.sort((a, b) => (a.code > b.code ? 1 : -1));
}

function createDropdownMenus(currencyList) {
    const selects = document.querySelectorAll('.dropDown select');

    selects.forEach(select => {
        select.innerHTML = ''; 

        currencyList.forEach(currency => {
            const option = document.createElement('option');
            option.value = currency.code;
            option.textContent = `${currency.flag} ${currency.code} - ${currency.name}`;

            select.appendChild(option);
        });
    });
}

async function initializeCurrencyConverter() {
    const rawCountriesData = await fetchCountriesData();
    if (rawCountriesData.length > 0) {
        const processedCurrencies = extractCurrencies(rawCountriesData);
        createDropdownMenus(processedCurrencies);
    }
}

initializeCurrencyConverter();


async function performCurrencyConversion(amountInput, fromCurrency, toCurrency, resultMsg, errorMsg) {
    try {
        const exchangeUrl = `https://v6.exchangerate-api.com/v6/8ca1096ee17809a7c5737027/pair/${fromCurrency}/${toCurrency}`;
        const response = await fetch(exchangeUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch exchange rate');
        }

        const data = await response.json();
        const conversionRate = data.conversion_rate;
        
        const convertedAmount = (amountInput * conversionRate).toFixed(2);
        
        resultMsg.textContent = `${amountInput} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    } catch (error) {
        errorMsg.textContent = 'An error occurred, please try again later';
        errorMsg.style.display = 'block';
        resultMsg.textContent = '';
    }
}

document.querySelector('form').addEventListener('submit', async (event) => {
    event.preventDefault(); 
    
    const amountInput = document.querySelector('input').value;
    const fromCurrency = document.getElementById('currency1').value;
    const toCurrency = document.getElementById('currency2').value;
    
    const resultMsg = document.querySelector('.resultMsg');
    const errorMsg = document.querySelector('.errorMsg');

    resultMsg.textContent = 'Getting live rate...';
    errorMsg.style.display = 'none';
    
    if (!amountInput || isNaN(amountInput) || amountInput <= 0) {
        errorMsg.textContent = 'An error occurred, please enter a valid number';
        errorMsg.style.display = 'block';
        resultMsg.textContent = '';
        return;
    }
    await performCurrencyConversion(amountInput, fromCurrency, toCurrency, resultMsg, errorMsg);
});