const dashboardLink = document.querySelector('[data-view="dashboard"]');
const holidaysLink = document.querySelector('[data-view="holidays"]');
const eventsLink = document.querySelector('[data-view="events"]');
const weatherLink = document.querySelector('[data-view="weather"]');
const currencyLink = document.querySelector('[data-view="currency"]');
const plansLink = document.querySelector('[data-view="my-plans"]');

const dashboardView = document.getElementById("dashboard-view");
const holidaysView = document.getElementById("holidays-view");
const eventsView = document.getElementById("events-view");
const weatherView = document.getElementById("weather-view");
const currencyView = document.getElementById("currency-view");
const plansView = document.getElementById("my-plans-view");

const pageTitle = document.getElementById("page-title");

const countrySelect = document.getElementById("global-country");
const citySelect = document.getElementById("global-city");
const yearSelect = document.getElementById("global-year");
const searchBtn = document.getElementById("global-search-btn");

const statCountries = document.getElementById("stat-countries");
const statHolidays = document.getElementById("stat-holidays");

let selectedCountry = "";
let selectedCountryCode = "";
let selectedCity = "";
let selectedYear = "";

let countries = [];

function hideAllViews() {

    dashboardView.classList.remove("active");
    holidaysView.classList.remove("active");
    eventsView.classList.remove("active");
    weatherView.classList.remove("active");
    currencyView.classList.remove("active");
    plansView.classList.remove("active");
    longWeekendsView.classList.remove("active");
    sunTimesView.classList.remove("active");

    dashboardLink.classList.remove("active");
    holidaysLink.classList.remove("active");
    eventsLink.classList.remove("active");
    weatherLink.classList.remove("active");
    currencyLink.classList.remove("active");
    plansLink.classList.remove("active");
    longWeekendsLink.classList.remove("active");
    sunTimesLink.classList.remove("active");

}

dashboardLink.onclick = function (e) {

    e.preventDefault();

    hideAllViews();

    dashboardView.classList.add("active");
    dashboardLink.classList.add("active");

    pageTitle.innerHTML = "Dashboard";

};

holidaysLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    holidaysView.classList.add('active');
    holidaysLink.classList.add('active');
    pageTitle.innerText = "Holidays";
    window.location.hash = "/holidays";
    fetchAndRenderHolidays();
};

eventsLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    eventsView.classList.add('active');
    eventsLink.classList.add('active');
    pageTitle.innerText = "Events";
    window.location.hash = "/events";
    renderEvents();
};

weatherLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    weatherView.classList.add('active');
    weatherLink.classList.add('active');
    pageTitle.innerText = "Weather";
    window.location.hash = "/weather";
    fetchAndRenderWeather();
};

currencyLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    currencyView.classList.add('active');
    currencyLink.classList.add('active');
    pageTitle.innerText = "Currency Converter";
    window.location.hash = "/currency";
    initCurrencyConverter();
};

plansLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    plansView.classList.add('active');
    plansLink.classList.add('active');
    pageTitle.innerText = "My Plans";
    window.location.hash = "/plans";
    renderMyPlans();
};

async function loadCountries() {

    try {

        const response = await fetch("https://date.nager.at/api/v3/AvailableCountries");

        countries = await response.json();

        let cartoona = `<option value="">Select Country</option>`;

        for (let i = 0; i < countries.length; i++) {

            cartoona += `
                <option
                    value="${countries[i].name}"
                    data-code="${countries[i].countryCode}">
                    ${countries[i].name}
                </option>
            `;

        }

        countrySelect.innerHTML = cartoona;

    } catch (error) {

        console.log(error);

    }

}

loadCountries();

const API_KEY = "rc_live_388b856ead894ca5a1ac0fd1f092d167";

countrySelect.addEventListener("change", async function () {

    let countryName = this.value;

    if (!countryName) {
        citySelect.innerHTML = `<option value="">Select City</option>`;
        return;
    }

    try {
        const response = await fetch(
            `https://api.restcountries.com/countries/v5?response_fields_omit=names.translations&limit=5&pretty=1&q=${encodeURIComponent(countryName)}&api_key=${API_KEY}`
        );

        const data = await response.json();
        console.log(data);

        const results = data.data.objects;

        let countryObj = results.find(function (obj) {
            return obj.names?.common?.toLowerCase() === countryName.toLowerCase()
                || obj.names?.official?.toLowerCase() === countryName.toLowerCase();
        });

        if (!countryObj) {
            countryObj = results[0];
        }

        console.log("Matched country object:", countryObj);

        let capital = countryObj?.capitals?.[0]?.name;

        if (capital) {
            citySelect.innerHTML = `
                <option value="${capital}" selected>${capital}</option>
            `;
        } else {
            citySelect.innerHTML = `<option value="">No Capital Found</option>`;
        }

    } catch (error) {
        console.log(error);
        citySelect.innerHTML = `<option value="">No Capital Found</option>`;
    }
});

const dashboardCountryInfo = document.getElementById("dashboard-country-info");
const selectedCountryFlag = document.getElementById("selected-country-flag");
const selectedCountryName = document.getElementById("selected-country-name");
const selectedCityName = document.getElementById("selected-city-name");

async function renderDashboardCountryInfo(countryName, cityName) {

    try {
        const response = await fetch(
            `https://api.restcountries.com/countries/v5?response_fields_omit=names.translations&limit=5&pretty=1&q=${encodeURIComponent(countryName)}&api_key=${API_KEY}`
        );

        const data = await response.json();
        const results = data.data.objects;

        let countryObj = results.find(function (obj) {
            return obj.names?.common?.toLowerCase() === countryName.toLowerCase();
        }) || results[0];

        if (!countryObj) {
            dashboardCountryInfo.innerHTML = `<p>Country data not found.</p>`;
            return;
        }

        const flagUrl = countryObj.flag?.url_png || countryObj.flag?.url_svg || "";
        const commonName = countryObj.names?.common || countryName;
        const officialName = countryObj.names?.official || "";
        const region = countryObj.region || "";
        const capital = countryObj.capitals?.[0]?.name || "N/A";
        const population = countryObj.population;
        const areaKm = countryObj.area?.kilometers;
        const continent = countryObj.continents?.[0] || "";
        const callingCode = countryObj.calling_codes?.[0] || "";
        const drivingSide = countryObj.cars?.driving_side || "";
        const weekStart = countryObj.date?.start_of_week || "";
        const currencyName = countryObj.currencies?.[0]?.name || "";
        const languages = countryObj.languages || [];
        const neighbors = countryObj.borders || [];

        if (selectedCountryFlag) {
            selectedCountryFlag.src = flagUrl;
            selectedCountryFlag.alt = commonName;
        }
        if (selectedCountryName) {
            selectedCountryName.innerText = commonName;
        }
        if (selectedCityName) {
            selectedCityName.innerText = `• ${cityName}`;
        }

        dashboardCountryInfo.innerHTML = `
            <div class="dashboard-country-header">
                <img src="${flagUrl}" alt="${commonName}" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                    <h3>${commonName}</h3>
                    <p class="official-name">${officialName}</p>
                    <span class="region"><i class="fa-solid fa-location-dot"></i> ${region}</span>
                </div>
            </div>

            <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${capital}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${population ?? "N/A"}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${areaKm ? areaKm + " km²" : "N/A"}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${continent}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">+${callingCode}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${drivingSide}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${weekStart}</span>
                </div>
            </div>

            <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                    <div class="extra-tags">
                        <span class="extra-tag">${currencyName}</span>
                    </div>
                </div>
                <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-language"></i> Languages</h4>
                    <div class="extra-tags">
                        ${languages.map(function(lang) {
                            return `<span class="extra-tag">${lang.name || lang}</span>`;
                        }).join("")}
                    </div>
                </div>
                <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                    <div class="extra-tags">
                        ${neighbors.map(function(code) {
                            return `<span class="extra-tag border-tag">${code}</span>`;
                        }).join("")}
                    </div>
                </div>
            </div>
        `;

    } catch (error) {
        console.log(error);
        dashboardCountryInfo.innerHTML = `<p>Could not load country info.</p>`;
    }
}

searchBtn.onclick = function() {
    selectedCountry = countrySelect.value;
    selectedCity = citySelect.value;
    selectedYear = yearSelect.value;

    if (selectedCountry === '' || selectedCity === '') {
        alert('Please select a country and enter a city!');
        return;
    }

    renderDashboardCountryInfo(selectedCountry, selectedCity);

    fetch(`https://date.nager.at/api/v3/AvailableCountries`)
        .then(function(response) {
            return response.json();
        })
        .then(function(countries) {
            var shortCode = '';
            for (var i = 0; i < countries.length; i++) {
                if (countries[i].name === selectedCountry) {
                    shortCode = countries[i].countryCode;
                }
            }

            selectedCountryCode = shortCode;

            if (shortCode !== '') {
                fetch(`https://date.nager.at/api/v3/PublicHolidays/${selectedYear}/${shortCode}`)
                    .then(function(response) {
                        return response.json();
                    })
                    .then(function(holidays) {
                        statHolidays.innerText = holidays.length;
                    })
                    .catch(function(error) {
                        statHolidays.innerText = '0';
                    });
            }
        });
};

var holidaysContent = document.getElementById('holidays-content');

function fetchAndRenderHolidays() {
    if (selectedCountry === '' || selectedYear === '') {
        holidaysContent.innerHTML = `<p style="text-align: center; color: #666;">Please select a country and year from the Dashboard first!</p>`;
        return;
    }

    fetch(`https://date.nager.at/api/v3/AvailableCountries`)
        .then(function(response) {
            return response.json();
        })
        .then(function(countries) {
            var shortCode = '';
            for (var i = 0; i < countries.length; i++) {
                if (countries[i].name === selectedCountry) {
                    shortCode = countries[i].countryCode;
                }
            }

            if (shortCode !== '') {
                fetch(`https://date.nager.at/api/v3/PublicHolidays/${selectedYear}/${shortCode}`)
                    .then(function(response) {
                        return response.json();
                    })
                    .then(function(holidays) {
                        if (holidays.length === 0) {
                            holidaysContent.innerHTML = `<p style="text-align: center; color: #666;">No holidays found for this selection.</p>`;
                            return;
                        }

                        var holidaysHtml = '';
                        for (var i = 0; i < holidays.length; i++) {
                            var holiday = holidays[i];
                            holidaysHtml += `
                                <div class="holiday-card" style="background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                                    <div>
                                        <h4 style="margin: 0; color: #333;">${holiday.localName}</h4>
                                        <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">${holiday.name}</p>
                                        <span style="display: inline-block; margin-top: 5px; background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-size: 12px;">${holiday.date}</span>
                                    </div>
                                    <button onclick="saveToPlans('${holiday.localName}', '${holiday.date}', 'holiday')" class="btn-save-plan" style="background: #3b82f6; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">
                                        <i class="fa-solid fa-bookmark"></i> Save
                                    </button>
                                </div>
                            `;
                        }
                        holidaysContent.innerHTML = holidaysHtml;
                    });
            }
        });
}

var eventsContent = document.getElementById('events-content');

function renderEvents() {
    if (selectedCountry === '') {
        eventsContent.innerHTML = `<p style="text-align: center; color: #666;">Please select a country from the Dashboard first!</p>`;
        return;
    }

    var mockEvents = [
        { title: `${selectedCountry} International Tech Expo`, date: `${selectedYear || 2026}-09-15`, location: "Grand Exhibition Center", category: "Technology" },
        { title: "Global Food & Culture Festival", date: `${selectedYear || 2026}-10-22`, location: "City Main Park", category: "Culture" },
        { title: "National Music & Arts Concert", date: `${selectedYear || 2026}-11-05`, location: "Downtown Opera House", category: "Arts" },
        { title: "Annual Business & Innovation Summit", date: `${selectedYear || 2026}-12-12`, location: "Convention Hall B", category: "Business" }
    ];

    var eventsHtml = `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">`;

    for (var i = 0; i < mockEvents.length; i++) {
        var ev = mockEvents[i];
        eventsHtml += `
            <div class="event-card" style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <span style="display: inline-block; background: #fef3c7; color: #d97706; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; margin-bottom: 10px;">${ev.category}</span>
                    <h4 style="margin: 0 0 10px 0; color: #333; line-height: 1.4;">${ev.title}</h4>
                    <p style="margin: 5px 0; color: #666; font-size: 14px;"><i class="fa-solid fa-location-dot" style="margin-right: 5px;"></i> ${ev.location}</p>
                    <p style="margin: 5px 0; color: #888; font-size: 13px;"><i class="fa-solid fa-calendar" style="margin-right: 5px;"></i> ${ev.date}</p>
                </div>
                <button onclick="saveToPlans('${ev.title}', '${ev.date}', 'event')" class="btn-save-event" style="background: #10b981; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; margin-top: 15px; width: 100%;">
                    <i class="fa-solid fa-plus"></i> Add to My Plans
                </button>
            </div>
        `;
    }

    eventsHtml += `</div>`;
    eventsContent.innerHTML = eventsHtml;
}

var weatherContent = document.getElementById('weather-content');
var weatherHeaderDesc = document.getElementById('weather-header-desc');
var weatherSelectionFlag = document.getElementById('weather-selection-flag');
var weatherSelectionCountry = document.getElementById('weather-selection-country');
var weatherSelectionCity = document.getElementById('weather-selection-city');

function fetchAndRenderWeather() {
    if (selectedCity === '' || selectedCountry === '') {
        weatherContent.innerHTML = `<p style="text-align: center; color: #666;">Please select a country and city in the Dashboard first!</p>`;
        return;
    }

    weatherContent.innerHTML = `<p style="text-align: center; color: #666;">Loading weather...</p>`;

    fetch(
        `https://api.restcountries.com/countries/v5?response_fields_omit=names.translations&limit=5&pretty=1&q=${encodeURIComponent(selectedCountry)}&api_key=${API_KEY}`
    )
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var results = data.data.objects;

            var countryObj = results.find(function (obj) {
                return obj.names?.common?.toLowerCase() === selectedCountry.toLowerCase();
            }) || results[0];

            var lat = countryObj?.coordinates?.lat;
            var lng = countryObj?.coordinates?.lng;
            var alpha2 = countryObj?.codes?.alpha_2?.toLowerCase();
            var commonName = countryObj?.names?.common || selectedCountry;

            if (weatherHeaderDesc) {
                weatherHeaderDesc.innerText = `Check 7-day weather forecasts for ${selectedCity}`;
            }
            if (weatherSelectionFlag && alpha2) {
                weatherSelectionFlag.src = `https://flagcdn.com/w40/${alpha2}.png`;
                weatherSelectionFlag.alt = commonName;
            }
            if (weatherSelectionCountry) {
                weatherSelectionCountry.innerText = commonName;
            }
            if (weatherSelectionCity) {
                weatherSelectionCity.innerText = `• ${selectedCity}`;
            }

            if (lat === undefined || lng === undefined) {
                weatherContent.innerHTML = `<p style="text-align: center; color: #666;">Could not find coordinates for ${selectedCountry}.</p>`;
                return;
            }

            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`);
        })
        .then(function(response) {
            if (!response) return;
            return response.json();
        })
        .then(function(data) {
            if (!data) return;

            var daily = data.daily;
            var weatherHtml = `<h3 style="margin-bottom: 15px;">7-Day Forecast for ${selectedCity}</h3><div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px;">`;

            for (var i = 0; i < daily.time.length; i++) {
                weatherHtml += `
                    <div style="background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); text-align: center;">
                        <h5 style="margin: 0 0 10px 0; color: #555;">${daily.time[i]}</h5>
                        <p style="margin: 5px 0; font-size: 18px; font-weight: bold; color: #ef4444;">${daily.temperature_2m_max[i]}°C</p>
                        <p style="margin: 5px 0; font-size: 14px; color: #3b82f6;">${daily.temperature_2m_min[i]}°C</p>
                    </div>
                `;
            }

            weatherHtml += `</div>`;
            weatherContent.innerHTML = weatherHtml;
        })
        .catch(function(error) {
            console.log(error);
            weatherContent.innerHTML = `<p style="text-align: center; color: #666;">Could not load weather data.</p>`;
        });
}

function computeLongWeekends(holidayDates, year) {

    function isWeekendDay(dow) {
        return dow === 5 || dow === 6;
    }

    function toKey(d) {
        return d.toISOString().split('T')[0];
    }

    var holidaySet = {};
    for (var i = 0; i < holidayDates.length; i++) {
        holidaySet[holidayDates[i]] = true;
    }

    var startDate = new Date(year, 0, 1);
    var endDate = new Date(year, 11, 31);

    var offMap = {};
    for (var d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        var key = toKey(d);
        offMap[key] = isWeekendDay(d.getDay()) || !!holidaySet[key];
    }

    var allDays = Object.keys(offMap).sort();

    var bridgedOffMap = {};
    var bridges = {};
    for (var i = 0; i < allDays.length; i++) {
        bridgedOffMap[allDays[i]] = offMap[allDays[i]];
    }

    for (var i = 1; i < allDays.length - 1; i++) {
        var key = allDays[i];
        if (!offMap[key] && offMap[allDays[i - 1]] && offMap[allDays[i + 1]]) {
            bridgedOffMap[key] = true;
            bridges[key] = true;
        }
    }

    var longWeekends = [];
    var i = 0;
    while (i < allDays.length) {
        if (!bridgedOffMap[allDays[i]]) { i++; continue; }

        var runStart = i;
        var runEnd = i;
        var hasBridge = !!bridges[allDays[i]];

        while (runEnd + 1 < allDays.length && bridgedOffMap[allDays[runEnd + 1]]) {
            runEnd++;
            if (bridges[allDays[runEnd]]) hasBridge = true;
        }

        var runLength = runEnd - runStart + 1;

        if (runLength >= 3) {
            longWeekends.push({
                startDate: allDays[runStart],
                endDate: allDays[runEnd],
                days: runLength,
                bridgeRequired: hasBridge
            });
        }

        i = runEnd + 1;
    }

    return longWeekends;
}

var lwContent = document.getElementById('lw-content');

function renderLongWeekends() {
    if (selectedCountry === '' || selectedYear === '') {
        lwContent.innerHTML = `<p style="text-align: center; color: #666;">Please select a country and year in the Dashboard first!</p>`;
        return;
    }

    lwContent.innerHTML = `<p style="text-align: center; color: #666;">Loading long weekends...</p>`;

    fetch(`https://date.nager.at/api/v3/AvailableCountries`)
        .then(function(response) {
            return response.json();
        })
        .then(function(countriesList) {
            var shortCode = '';
            for (var i = 0; i < countriesList.length; i++) {
                if (countriesList[i].name === selectedCountry) {
                    shortCode = countriesList[i].countryCode;
                }
            }

            if (shortCode === '') {
                lwContent.innerHTML = `<p style="text-align: center; color: #666;">Could not find holiday data for this country.</p>`;
                return;
            }

            return fetch(`https://date.nager.at/api/v3/PublicHolidays/${selectedYear}/${shortCode}`)
                .then(function(response) {
                    return response.json();
                })
                .then(function(holidays) {
                    var holidayDates = holidays.map(function(h) { return h.date; });
                    var longWeekends = computeLongWeekends(holidayDates, parseInt(selectedYear));

                    if (longWeekends.length === 0) {
                        lwContent.innerHTML = `<p style="text-align: center; color: #666;">No long weekends found for ${selectedCountry} in ${selectedYear}.</p>`;
                        return;
                    }

                    var dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                    var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                    var lwHtml = '';

                    for (var i = 0; i < longWeekends.length; i++) {
                        var lw = longWeekends[i];
                        var start = new Date(lw.startDate);
                        var end = new Date(lw.endDate);

                        var dateRangeText = monthNames[start.getMonth()] + ' ' + start.getDate() + ' - ' + monthNames[end.getMonth()] + ' ' + end.getDate() + ', ' + selectedYear;

                        var infoBoxHtml = lw.bridgeRequired
                            ? `<div class="lw-info-box warning"><i class="fa-solid fa-info-circle"></i> Requires taking a bridge day off</div>`
                            : `<div class="lw-info-box success"><i class="fa-solid fa-check-circle"></i> No extra days off needed!</div>`;

                        var daysVisualHtml = '';
                        var cursor = new Date(start);
                        while (cursor <= end) {
                            var dow = cursor.getDay();
                            var isWeekendDay = (dow === 5 || dow === 6);
                            daysVisualHtml += `
                                <div class="lw-day${isWeekendDay ? ' weekend' : ''}">
                                    <span class="name">${dayNames[dow]}</span>
                                    <span class="num">${cursor.getDate()}</span>
                                </div>
                            `;
                            cursor.setDate(cursor.getDate() + 1);
                        }

                        lwHtml += `
                            <div class="lw-card">
                                <div class="lw-card-header">
                                    <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${lw.days} Days</span>
                                    <button class="holiday-action-btn" onclick="saveToPlans('Long Weekend #${i + 1}', '${dateRangeText}', 'longweekend')"><i class="fa-regular fa-heart"></i></button>
                                </div>
                                <h3>Long Weekend #${i + 1}</h3>
                                <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${dateRangeText}</div>
                                ${infoBoxHtml}
                                <div class="lw-days-visual">
                                    ${daysVisualHtml}
                                </div>
                            </div>
                        `;
                    }

                    lwContent.innerHTML = lwHtml;
                });
        })
        .catch(function(error) {
            console.log(error);
            lwContent.innerHTML = `<p style="text-align: center; color: #666;">Could not load long weekend data.</p>`;
        });
}

function parseUtcOffset(tzString) {
    if (!tzString) return 0;
    var match = tzString.match(/UTC([+-])(\d{2}):(\d{2})/);
    if (!match) return 0;
    var sign = match[1] === '-' ? -1 : 1;
    var hours = parseInt(match[2], 10);
    var minutes = parseInt(match[3], 10);
    return sign * (hours * 60 + minutes);
}

function formatLocalTime(utcIsoString, offsetMinutes) {
    var utcDate = new Date(utcIsoString);
    var localDate = new Date(utcDate.getTime() + offsetMinutes * 60000);
    var hours = localDate.getUTCHours();
    var minutes = localDate.getUTCMinutes();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    var displayHours = hours % 12;
    if (displayHours === 0) displayHours = 12;
    var displayMinutes = minutes < 10 ? '0' + minutes : minutes;
    return displayHours + ':' + displayMinutes + ' ' + ampm;
}

var sunTimesContent = document.getElementById('sun-times-content');

function renderSunTimes() {
    if (selectedCountry === '' || selectedCity === '') {
        sunTimesContent.innerHTML = `<p style="text-align: center; color: #666;">Please select a country and city in the Dashboard first!</p>`;
        return;
    }

    sunTimesContent.innerHTML = `<p style="text-align: center; color: #666;">Loading sun times...</p>`;

    fetch(`https://api.restcountries.com/countries/v5?response_fields_omit=names.translations&limit=5&pretty=1&q=${encodeURIComponent(selectedCountry)}&api_key=${API_KEY}`)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var results = data.data.objects;
            var countryObj = results.find(function (obj) {
                return obj.names?.common?.toLowerCase() === selectedCountry.toLowerCase();
            }) || results[0];

            var lat = countryObj?.coordinates?.lat;
            var lng = countryObj?.coordinates?.lng;
            var offsetMinutes = parseUtcOffset(countryObj?.timezones?.[0]);

            if (lat === undefined || lng === undefined) {
                sunTimesContent.innerHTML = `<p style="text-align: center; color: #666;">Could not find coordinates for ${selectedCountry}.</p>`;
                return;
            }

            return fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0`)
                .then(function(response) {
                    return response.json();
                })
                .then(function(sunData) {
                    var results2 = sunData.results;

                    var dawn = formatLocalTime(results2.civil_twilight_begin, offsetMinutes);
                    var sunrise = formatLocalTime(results2.sunrise, offsetMinutes);
                    var solarNoon = formatLocalTime(results2.solar_noon, offsetMinutes);
                    var sunset = formatLocalTime(results2.sunset, offsetMinutes);
                    var dusk = formatLocalTime(results2.civil_twilight_end, offsetMinutes);

                    var dayLengthSeconds = results2.day_length;
                    var dayHours = Math.floor(dayLengthSeconds / 3600);
                    var dayMinutes = Math.floor((dayLengthSeconds % 3600) / 60);
                    var dayLengthText = dayHours + 'h ' + dayMinutes + 'm';

                    var nightSeconds = 86400 - dayLengthSeconds;
                    var nightHours = Math.floor(nightSeconds / 3600);
                    var nightMinutes = Math.floor((nightSeconds % 3600) / 60);
                    var nightLengthText = nightHours + 'h ' + nightMinutes + 'm';

                    var dayPercent = ((dayLengthSeconds / 86400) * 100).toFixed(1);

                    var today = new Date();
                    var dateText = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                    var dayText = today.toLocaleDateString('en-US', { weekday: 'long' });

                    sunTimesContent.innerHTML = `
                        <div class="sun-main-card">
                            <div class="sun-main-header">
                                <div class="sun-location">
                                    <h2><i class="fa-solid fa-location-dot"></i> ${selectedCity}</h2>
                                    <p>Sun times for your selected location</p>
                                </div>
                                <div class="sun-date-display">
                                    <div class="date">${dateText}</div>
                                    <div class="day">${dayText}</div>
                                </div>
                            </div>

                            <div class="sun-times-grid">
                                <div class="sun-time-card dawn">
                                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                                    <div class="label">Dawn</div>
                                    <div class="time">${dawn}</div>
                                    <div class="sub-label">Civil Twilight</div>
                                </div>
                                <div class="sun-time-card sunrise">
                                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                                    <div class="label">Sunrise</div>
                                    <div class="time">${sunrise}</div>
                                    <div class="sub-label">Golden Hour Start</div>
                                </div>
                                <div class="sun-time-card noon">
                                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                                    <div class="label">Solar Noon</div>
                                    <div class="time">${solarNoon}</div>
                                    <div class="sub-label">Sun at Highest</div>
                                </div>
                                <div class="sun-time-card sunset">
                                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                                    <div class="label">Sunset</div>
                                    <div class="time">${sunset}</div>
                                    <div class="sub-label">Golden Hour End</div>
                                </div>
                                <div class="sun-time-card dusk">
                                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                                    <div class="label">Dusk</div>
                                    <div class="time">${dusk}</div>
                                    <div class="sub-label">Civil Twilight</div>
                                </div>
                                <div class="sun-time-card daylight">
                                    <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                                    <div class="label">Day Length</div>
                                    <div class="time">${dayLengthText}</div>
                                    <div class="sub-label">Total Daylight</div>
                                </div>
                            </div>
                        </div>

                        <div class="day-length-card">
                            <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
                            <div class="day-progress">
                                <div class="day-progress-bar">
                                    <div class="day-progress-fill" style="width: ${dayPercent}%"></div>
                                </div>
                            </div>
                            <div class="day-length-stats">
                                <div class="day-stat">
                                    <div class="value">${dayLengthText}</div>
                                    <div class="label">Daylight</div>
                                </div>
                                <div class="day-stat">
                                    <div class="value">${dayPercent}%</div>
                                    <div class="label">of 24 Hours</div>
                                </div>
                                <div class="day-stat">
                                    <div class="value">${nightLengthText}</div>
                                    <div class="label">Darkness</div>
                                </div>
                            </div>
                        </div>
                    `;
                });
        })
        .catch(function(error) {
            console.log(error);
            sunTimesContent.innerHTML = `<p style="text-align: center; color: #666;">Could not load sun times data.</p>`;
        });
}

var commonCurrencies = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'EGP', name: 'Egyptian Pound' },
    { code: 'SAR', name: 'Saudi Riyal' },
    { code: 'AED', name: 'UAE Dirham' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'CNY', name: 'Chinese Yuan' },
    { code: 'INR', name: 'Indian Rupee' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'CHF', name: 'Swiss Franc' },
    { code: 'TRY', name: 'Turkish Lira' },
    { code: 'KWD', name: 'Kuwaiti Dinar' },
    { code: 'QAR', name: 'Qatari Riyal' }
];

function populateCurrencySelect(selectEl, defaultCode) {
    selectEl.innerHTML = '';
    for (var i = 0; i < commonCurrencies.length; i++) {
        var c = commonCurrencies[i];
        var option = document.createElement('option');
        option.value = c.code;
        option.innerText = c.code + ' - ' + c.name;
        if (c.code === defaultCode) {
            option.selected = true;
        }
        selectEl.appendChild(option);
    }
}

function initCurrencyConverter() {
    var convertBtn = document.getElementById('convert-btn');
    var amountInput = document.getElementById('currency-amount');
    var fromCurrency = document.getElementById('currency-from');
    var toCurrency = document.getElementById('currency-to');
    var resultContainer = document.getElementById('currency-result');
    var swapBtn = document.getElementById('swap-currencies-btn');

    if (!convertBtn) return;

    populateCurrencySelect(fromCurrency, 'USD');
    populateCurrencySelect(toCurrency, 'EGP');

    function runConversion() {
        var amount = amountInput.value;
        var from = fromCurrency.value;
        var to = toCurrency.value;

        if (amount === '' || amount <= 0) {
            alert('Please enter a valid amount!');
            return;
        }

        fetch(`https://open.er-api.com/v6/latest/${from}`)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                var rate = data.rates[to];

                if (!rate) {
                    resultContainer.innerHTML = `<p style="text-align:center; color:#ef4444;">This currency pair is not supported.</p>`;
                    return;
                }

                var convertedAmount = (amount * rate).toFixed(2);

                resultContainer.innerHTML = `
                    <div class="conversion-display">
                        <div class="conversion-from">
                            <span class="amount">${parseFloat(amount).toFixed(2)}</span>
                            <span class="currency-code">${from}</span>
                        </div>
                        <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
                        <div class="conversion-to">
                            <span class="amount">${convertedAmount}</span>
                            <span class="currency-code">${to}</span>
                        </div>
                    </div>
                    <div class="exchange-rate-info">
                        <p>1 ${from} = ${rate.toFixed(4)} ${to}</p>
                        <small>Last updated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</small>
                    </div>
                `;
            })
            .catch(function(error) {
                resultContainer.innerHTML = `<p style="text-align:center; color:#ef4444;">Could not fetch exchange rate right now.</p>`;
            });
    }

    convertBtn.onclick = runConversion;

    if (swapBtn) {
        swapBtn.onclick = function() {
            var temp = fromCurrency.value;
            fromCurrency.value = toCurrency.value;
            toCurrency.value = temp;
            runConversion();
        };
    }
}

var myPlans = JSON.parse(localStorage.getItem('userPlans')) || [];

function saveToPlans(title, date, type) {
    for (var i = 0; i < myPlans.length; i++) {
        if (myPlans[i].title === title && myPlans[i].date === date) {
            alert('This is already added to your plans!');
            return;
        }
    }

    myPlans.push({ title: title, date: date, type: type });
    localStorage.setItem('userPlans', JSON.stringify(myPlans));
    
    var statSaved = document.getElementById('stat-saved');
    if (statSaved) {
        statSaved.innerText = myPlans.length;
    }

    alert('Added to My Plans successfully! 🎉');
}

var plansContent = document.getElementById('plans-content');
var currentPlanFilter = 'all';

var filterAllCount = document.getElementById('filter-all-count');
var filterHolidayCount = document.getElementById('filter-holiday-count');
var filterEventCount = document.getElementById('filter-event-count');
var filterLwCount = document.getElementById('filter-lw-count');

function updatePlanCounts() {
    var holidayCount = 0, eventCount = 0, lwCount = 0;

    for (var i = 0; i < myPlans.length; i++) {
        if (myPlans[i].type === 'holiday') holidayCount++;
        else if (myPlans[i].type === 'event') eventCount++;
        else if (myPlans[i].type === 'longweekend') lwCount++;
    }

    if (filterAllCount) filterAllCount.innerText = myPlans.length;
    if (filterHolidayCount) filterHolidayCount.innerText = holidayCount;
    if (filterEventCount) filterEventCount.innerText = eventCount;
    if (filterLwCount) filterLwCount.innerText = lwCount;

    var statSaved = document.getElementById('stat-saved');
    if (statSaved) statSaved.innerText = myPlans.length;
}

var typeLabels = { holiday: 'Holiday', event: 'Event', longweekend: 'Long Weekend' };
var typeStyles = {
    holiday: 'background: #e0f2fe; color: #0369a1;',
    event: 'background: #fef3c7; color: #d97706;',
    longweekend: 'background: #ffedd5; color: #c2410c;'
};

function attachStartExploringBtn() {
    var startExploringBtn = document.getElementById('start-exploring-btn');
    if (startExploringBtn) {
        startExploringBtn.onclick = function() {
            dashboardLink.click();
        };
    }
}

function renderMyPlans() {
    if (!plansContent) return;

    updatePlanCounts();

    var hasVisiblePlans = false;
    var plansHtml = '';

    for (var i = 0; i < myPlans.length; i++) {
        var plan = myPlans[i];

        if (currentPlanFilter !== 'all' && plan.type !== currentPlanFilter) {
            continue;
        }

        hasVisiblePlans = true;

        plansHtml += `
            <div class="plan-card" style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <span style="display: inline-block; ${typeStyles[plan.type] || ''} padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; margin-bottom: 10px;">${typeLabels[plan.type] || plan.type}</span>
                    <h4 style="margin: 0 0 10px 0; color: #333;">${plan.title}</h4>
                    <p style="margin: 5px 0; color: #888; font-size: 13px;"><i class="fa-solid fa-calendar"></i> ${plan.date}</p>
                </div>
                <button onclick="deletePlan(${i})" style="background: #ef4444; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; margin-top: 15px; width: 100%;">
                    <i class="fa-solid fa-trash"></i> Remove
                </button>
            </div>
        `;
    }

    if (!hasVisiblePlans) {
        plansContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                <h3>No Saved Plans Yet</h3>
                <p>Start exploring and save holidays, events, or long weekends you like!</p>
                <button class="btn-primary" id="start-exploring-btn">
                    <i class="fa-solid fa-compass"></i> Start Exploring
                </button>
            </div>
        `;
        attachStartExploringBtn();
        return;
    }

    plansContent.innerHTML = plansHtml;
}

var planFilterButtons = document.querySelectorAll('.plan-filter');
planFilterButtons.forEach(function(btn) {
    btn.onclick = function() {
        planFilterButtons.forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
        currentPlanFilter = this.dataset.filter;
        renderMyPlans();
    };
});

var clearAllPlansBtn = document.getElementById('clear-all-plans-btn');
if (clearAllPlansBtn) {
    clearAllPlansBtn.onclick = function() {
        if (confirm('Are you sure you want to clear all your saved plans?')) {
            myPlans = [];
            localStorage.setItem('userPlans', JSON.stringify(myPlans));
            renderMyPlans();
        }
    };
}

window.deletePlan = function(index) {
    myPlans.splice(index, 1);
    localStorage.setItem('userPlans', JSON.stringify(myPlans));
    renderMyPlans();
};

updatePlanCounts();

const longWeekendsLink = document.querySelector('[data-view="long-weekends"]');
const longWeekendsView = document.getElementById("long-weekends-view");

longWeekendsLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    longWeekendsView.classList.add('active');
    longWeekendsLink.classList.add('active');
    pageTitle.innerText = "Long Weekends";
    window.location.hash = "/long-weekends";
    renderLongWeekends();
};

const sunTimesLink = document.querySelector('[data-view="sun-times"]');
const sunTimesView = document.getElementById("sun-times-view");

sunTimesLink.onclick = function(event) {
    event.preventDefault();
    hideAllViews();
    sunTimesView.classList.add('active');
    sunTimesLink.classList.add('active');
    pageTitle.innerText = "Sun Times";
    window.location.hash = "/sun-times";
    renderSunTimes();
};