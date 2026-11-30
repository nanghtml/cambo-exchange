// Crisp Inline SVG Flags (4:3 aspect ratio with subtle border)
const FLAG_SVGS = {
    KHR: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#032EA1"/><rect y="12" width="64" height="24" fill="#E00025"/><g fill="#FFF"><rect x="29" y="16" width="6" height="14"/><rect x="22" y="19" width="5" height="11"/><rect x="37" y="19" width="5" height="11"/><polygon points="32,12 29,16 35,16"/><polygon points="24.5,15.5 22,19 27,19"/><polygon points="39.5,15.5 37,19 42,19"/><rect x="19" y="29" width="26" height="2.5"/></g></svg>`,
    USD: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#B22234"/><path d="M0 5.5h64M0 12.9h64M0 20.3h64M0 27.7h64M0 35.1h64M0 42.5h64" stroke="#FFF" stroke-width="3.7"/><rect width="28" height="25.8" fill="#3C3B6E"/><g fill="#FFF"><circle cx="6" cy="5" r="1.2"/><circle cx="14" cy="5" r="1.2"/><circle cx="22" cy="5" r="1.2"/><circle cx="10" cy="9" r="1.2"/><circle cx="18" cy="9" r="1.2"/><circle cx="6" cy="13" r="1.2"/><circle cx="14" cy="13" r="1.2"/><circle cx="22" cy="13" r="1.2"/><circle cx="10" cy="17" r="1.2"/><circle cx="18" cy="17" r="1.2"/><circle cx="6" cy="21" r="1.2"/><circle cx="14" cy="21" r="1.2"/><circle cx="22" cy="21" r="1.2"/></g></svg>`,
    THB: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#A51931"/><rect y="8" width="64" height="32" fill="#F4F5F8"/><rect y="16" width="64" height="16" fill="#2D2A4A"/></svg>`,
    VND: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#DA251D"/><polygon points="32,11 35.5,21.5 46.5,21.5 37.5,28 41,38.5 32,32 23,38.5 26.5,28 17.5,21.5 28.5,21.5" fill="#FFFF00"/></svg>`,
    CNY: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#DE2910"/><polygon points="14,7 16,13 22,13 17,16.5 19,22.5 14,18.8 9,22.5 11,16.5 6,13 12,13" fill="#FFDE00"/><circle cx="26" cy="7" r="1.5" fill="#FFDE00"/><circle cx="30" cy="12" r="1.5" fill="#FFDE00"/><circle cx="30" cy="18" r="1.5" fill="#FFDE00"/><circle cx="26" cy="23" r="1.5" fill="#FFDE00"/></svg>`,
    EUR: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#003399"/><g fill="#FFCC00"><circle cx="32" cy="10" r="1.5"/><circle cx="39" cy="12" r="1.5"/><circle cx="44" cy="17" r="1.5"/><circle cx="46" cy="24" r="1.5"/><circle cx="44" cy="31" r="1.5"/><circle cx="39" cy="36" r="1.5"/><circle cx="32" cy="38" r="1.5"/><circle cx="25" cy="36" r="1.5"/><circle cx="20" cy="31" r="1.5"/><circle cx="18" cy="24" r="1.5"/><circle cx="20" cy="17" r="1.5"/><circle cx="25" cy="12" r="1.5"/></g></svg>`,
    JPY: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#FFFFFF"/><circle cx="32" cy="24" r="12" fill="#BC002D"/></svg>`,
    KRW: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#FFFFFF"/><circle cx="32" cy="24" r="11" fill="#CD2E3A"/><path d="M21,24 A11,11 0 0,0 43,24 A5.5,5.5 0 0,0 32,24 A5.5,5.5 0 0,1 21,24 Z" fill="#0047A0"/><g stroke="#000" stroke-width="2"><line x1="12" y1="11" x2="18" y2="7"/><line x1="14" y1="14" x2="20" y2="10"/><line x1="46" y1="7" x2="52" y2="11"/><line x1="44" y1="10" x2="50" y2="14"/><line x1="12" y1="37" x2="18" y2="41"/><line x1="46" y1="41" x2="52" y2="37"/></g></svg>`,
    SGD: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="24" fill="#EF3340"/><rect y="24" width="64" height="24" fill="#FFFFFF"/><circle cx="17" cy="12" r="7.5" fill="#FFFFFF"/><circle cx="20" cy="12" r="6.5" fill="#EF3340"/><g fill="#FFFFFF"><circle cx="22" cy="8" r="1.2"/><circle cx="26" cy="11" r="1.2"/><circle cx="24.5" cy="16" r="1.2"/><circle cx="19.5" cy="16" r="1.2"/><circle cx="18" cy="11" r="1.2"/></g></svg>`,
    MYR: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#CC0001"/><path d="M0 5.1h64M0 12h64M0 18.8h64M0 25.7h64M0 32.5h64M0 39.4h64M0 46.2h64" stroke="#FFF" stroke-width="3.4"/><rect width="32" height="27.4" fill="#010066"/><circle cx="14" cy="13.7" r="7.5" fill="#FFCC00"/><circle cx="16.2" cy="13.7" r="6.5" fill="#010066"/><polygon points="23,8 24.5,12 28.5,12 25.5,14.5 26.5,18.5 23,16 19.5,18.5 20.5,14.5 17.5,12 21.5,12" fill="#FFCC00"/></svg>`,
    GBP: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#012169"/><path d="M0,0 L64,48 M64,0 L0,48" stroke="#FFF" stroke-width="8"/><path d="M0,0 L64,48 M64,0 L0,48" stroke="#C8102E" stroke-width="4"/><path d="M32,0 V48 M0,24 H64" stroke="#FFF" stroke-width="13"/><path d="M32,0 V48 M0,24 H64" stroke="#C8102E" stroke-width="8"/></svg>`,
    AUD: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#00008B"/><path d="M0,0 L32,24 M32,0 L0,24" stroke="#FFF" stroke-width="4"/><path d="M16,0 V24 M0,12 H32" stroke="#FFF" stroke-width="6"/><path d="M16,0 V24 M0,12 H32" stroke="#FF0000" stroke-width="3.5"/><g fill="#FFF"><polygon points="16,31 17.5,35 21.5,35 18.2,37.5 19.5,41.5 16,39 12.5,41.5 13.8,37.5 10.5,35 14.5,35"/><circle cx="48" cy="10" r="1.8"/><circle cx="42" cy="20" r="1.8"/><circle cx="54" cy="18" r="1.8"/><circle cx="48" cy="36" r="1.8"/></g></svg>`,
    CAD: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#FF0000"/><rect x="16" width="32" height="48" fill="#FFFFFF"/><path d="M32,11 L34.5,18 L40,17 L37,23 L41,25 L33,27 L33.5,35 L30.5,35 L31,27 L23,25 L27,23 L24,17 L29.5,18 Z" fill="#FF0000"/></svg>`,
    LAK: `<svg viewBox="0 0 64 48" class="w-7 h-5 rounded-[4px] shadow-xs border border-slate-200/80 shrink-0"><rect width="64" height="48" fill="#CE1126"/><rect y="12" width="64" height="24" fill="#002868"/><circle cx="32" cy="24" r="9.5" fill="#FFFFFF"/></svg>`
};

// Currency Metadata with Khmer names
const CURRENCIES = [
    { code: 'KHR', name: 'រៀលខ្មែរ', enName: 'Cambodian Riel', symbol: '៛' },
    { code: 'USD', name: 'ដុល្លារអាមេរិក', enName: 'US Dollar', symbol: '$' },
    { code: 'THB', name: 'បាតថៃ', enName: 'Thai Baht', symbol: '฿' },
    { code: 'VND', name: 'ដុងវៀតណាម', enName: 'Vietnamese Dong', symbol: '₫' },
    { code: 'CNY', name: 'យន់ចិន', enName: 'Chinese Yuan', symbol: '¥' },
    { code: 'EUR', name: 'អឺរ៉ូ', enName: 'Euro', symbol: '€' },
    { code: 'JPY', name: 'យ៉េនជប៉ុន', enName: 'Japanese Yen', symbol: '¥' },
    { code: 'KRW', name: 'វ៉ុនកូរ៉េខាងត្បូង', enName: 'South Korean Won', symbol: '₩' },
    { code: 'SGD', name: 'ដុល្លារសិង្ហបុរី', enName: 'Singapore Dollar', symbol: 'S$' },
    { code: 'MYR', name: 'រីងហ្គីតម៉ាឡេស៊ី', enName: 'Malaysian Ringgit', symbol: 'RM' },
    { code: 'GBP', name: 'ផោនអង់គ្លេស', enName: 'British Pound', symbol: '£' },
    { code: 'AUD', name: 'ដុល្លារអូស្ត្រាលី', enName: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'ដុល្លារកាណាដា', enName: 'Canadian Dollar', symbol: 'C$' },
    { code: 'LAK', name: 'គីបឡាវ', enName: 'Lao Kip', symbol: '₭' }
];

// Reliable fallback rates (Base: 1 KHR = X target currency)
const FALLBACK_RATES_FROM_KHR = {
    KHR: 1,
    USD: 0.0002469,
    THB: 0.00852,
    VND: 6.27,
    CNY: 0.00179,
    EUR: 0.000232,
    JPY: 0.0378,
    KRW: 0.344,
    SGD: 0.000331,
    MYR: 0.00110,
    GBP: 0.000195,
    AUD: 0.000381,
    CAD: 0.000346,
    LAK: 5.42
};

let exchangeRates = { ...FALLBACK_RATES_FROM_KHR };
let selectedFrom = 'KHR';
let selectedTo = 'USD';
let isLive = false;
let isClassicFont = false;

// Toggle between modern Kantumruy Pro and classic Noto Sans Khmer
function toggleFontStyle() {
    isClassicFont = !isClassicFont;
    document.body.classList.toggle('font-classic', isClassicFont);
    const label = document.getElementById('font-style-label');
    if (label) {
        label.textContent = isClassicFont ? 'Noto Khmer' : 'Kantumruy';
    }
    showToast(isClassicFont ? 'បានប្ដូរទៅពុម្ពអក្សរ Noto Sans Khmer' : 'បានប្ដូរទៅពុម្ពអក្សរ Kantumruy Pro');
}

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderCustomDropdowns();
    updatePresets();
    calculateConversion();
    renderWatchlist();
    fetchExchangeRates(false);

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!document.getElementById('from-dropdown-wrapper').contains(e.target)) {
            document.getElementById('from-dropdown-menu').classList.add('hidden');
        }
        if (!document.getElementById('to-dropdown-wrapper').contains(e.target)) {
            document.getElementById('to-dropdown-menu').classList.add('hidden');
        }
    });

    // Auto-refresh every 5 minutes
    setInterval(() => fetchExchangeRates(false), 300000);
});

// Toggle Custom Dropdown Menu
function toggleDropdown(type) {
    const menu = document.getElementById(`${type}-dropdown-menu`);
    const otherType = type === 'from' ? 'to' : 'from';
    document.getElementById(`${otherType}-dropdown-menu`).classList.add('hidden');
    menu.classList.toggle('hidden');
}

// Render Custom SVG Dropdowns for From and To
function renderCustomDropdowns() {
    const fromCurr = CURRENCIES.find(c => c.code === selectedFrom);
    const toCurr = CURRENCIES.find(c => c.code === selectedTo);

    document.getElementById('from-selected-display').innerHTML = `
        ${FLAG_SVGS[fromCurr.code]}
        <div class="truncate">
            <span class="font-bold font-num text-sm text-slate-900">${fromCurr.code}</span>
            <span class="text-xs text-slate-500 ml-1">- ${fromCurr.name}</span>
        </div>
    `;

    document.getElementById('to-selected-display').innerHTML = `
        ${FLAG_SVGS[toCurr.code]}
        <div class="truncate">
            <span class="font-bold font-num text-sm text-slate-900">${toCurr.code}</span>
            <span class="text-xs text-slate-500 ml-1">- ${toCurr.name}</span>
        </div>
    `;

    const buildItems = (type, activeCode) => CURRENCIES.map(curr => {
        const isSelected = curr.code === activeCode;
        return `
            <button type="button" onclick="selectCurrency('${type}', '${curr.code}')" class="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 hover:bg-brand-50 transition ${isSelected ? 'bg-brand-50/80 font-semibold text-brand-900' : 'text-slate-700'}">
                <div class="flex items-center gap-3 min-w-0">
                    ${FLAG_SVGS[curr.code]}
                    <div class="truncate">
                        <span class="font-bold font-num text-xs sm:text-sm">${curr.code}</span>
                        <span class="text-xs text-slate-500 ml-1">${curr.name}</span>
                    </div>
                </div>
                ${isSelected ? '<span class="w-2 h-2 rounded-full bg-brand-600 shrink-0"></span>' : ''}
            </button>
        `;
    }).join('');

    document.getElementById('from-dropdown-menu').innerHTML = buildItems('from', selectedFrom);
    document.getElementById('to-dropdown-menu').innerHTML = buildItems('to', selectedTo);
}

// Select Currency from Custom Dropdown
function selectCurrency(type, code) {
    if (type === 'from') {
        selectedFrom = code;
    } else {
        selectedTo = code;
    }
    document.getElementById(`${type}-dropdown-menu`).classList.add('hidden');
    renderCustomDropdowns();
    updatePresets();
    calculateConversion();
}

// Fetch Live Exchange Rates from Public API with graceful fallback
async function fetchExchangeRates(manual = false) {
    const refreshIcon = document.getElementById('refresh-icon');
    const statusDot = document.getElementById('status-dot');
    const statusText = document.getElementById('status-text');

    if (refreshIcon) refreshIcon.classList.add('animate-spin');

    try {
        const response = await fetch('https://open.er-api.com/v6/latest/USD');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        if (data && data.rates && data.rates.KHR) {
            const usdToKhr = data.rates.KHR;
            const normalizedRates = {};

            CURRENCIES.forEach(c => {
                if (data.rates[c.code]) {
                    normalizedRates[c.code] = data.rates[c.code] / usdToKhr;
                } else {
                    normalizedRates[c.code] = FALLBACK_RATES_FROM_KHR[c.code];
                }
            });

            exchangeRates = normalizedRates;
            isLive = true;

            statusDot.className = 'w-2 h-2 rounded-full bg-emerald-400';
            statusText.textContent = 'ទិន្នន័យផ្ទាល់ (Live)';
            
            const now = new Date();
            document.getElementById('last-updated').textContent = `បច្ចុប្បន្នភាព៖ ${now.toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' })}`;
            
            if (manual) showToast('បានធ្វើបច្ចុប្បន្នភាពអត្រាប្ដូរប្រាក់ថ្មីបំផុត!');
        } else {
            throw new Error('Invalid API payload');
        }
    } catch (error) {
        console.warn('Using fallback rates due to network/API restriction:', error);
        isLive = false;
        statusDot.className = 'w-2 h-2 rounded-full bg-amber-400';
        statusText.textContent = 'អត្រាស្ដង់ដារបម្រុង';
        document.getElementById('last-updated').textContent = 'បច្ចុប្បន្នភាព៖ ទិន្នន័យយោង';
        if (manual) showToast('កំពុងប្រើប្រាស់អត្រាប្ដូរប្រាក់យោងស្ដង់ដារ');
    } finally {
        if (refreshIcon) refreshIcon.classList.remove('animate-spin');
        calculateConversion();
        renderWatchlist();
    }
}

// Calculate Conversion
function calculateConversion() {
    const amount = parseFloat(document.getElementById('amount-input').value);
    const fromCode = selectedFrom;
    const toCode = selectedTo;

    const outputEl = document.getElementById('converted-output');
    const targetCodeLabel = document.getElementById('target-code-label');
    const forwardRateEl = document.getElementById('unit-rate-forward');
    const inverseRateEl = document.getElementById('unit-rate-inverse');

    targetCodeLabel.textContent = toCode;

    const fromRateInKhr = exchangeRates[fromCode] || 1;
    const toRateInKhr = exchangeRates[toCode] || 1;

    const directRate = toRateInKhr / fromRateInKhr;
    const inverseRate = fromRateInKhr / toRateInKhr;

    forwardRateEl.textContent = `1 ${fromCode} = ${formatSmartNumber(directRate, toCode)} ${toCode}`;
    inverseRateEl.textContent = `1 ${toCode} = ${formatSmartNumber(inverseRate, fromCode)} ${fromCode}`;

    if (isNaN(amount) || amount <= 0) {
        outputEl.textContent = '0.00';
        return;
    }

    const result = amount * directRate;
    outputEl.textContent = formatSmartNumber(result, toCode);
}

// Smart Number Formatting
function formatSmartNumber(num, currencyCode) {
    if (num === 0) return '0';
    if (currencyCode === 'KHR' || currencyCode === 'VND' || currencyCode === 'LAK' || currencyCode === 'KRW') {
        return num >= 100
            ? num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
            : num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (num < 0.01) {
        return num.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 6 });
    }
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Update Quick Preset Buttons based on selected "From" currency
function updatePresets() {
    const fromCode = selectedFrom;
    const container = document.getElementById('preset-container');
    
    let presets = [];
    if (fromCode === 'KHR') {
        presets = [
            { val: 10000, label: '10,000 ៛' },
            { val: 50000, label: '50,000 ៛' },
            { val: 100000, label: '100,000 ៛' },
            { val: 500000, label: '500,000 ៛' },
            { val: 1000000, label: '1,000,000 ៛' }
        ];
    } else if (fromCode === 'VND' || fromCode === 'KRW' || fromCode === 'LAK') {
        presets = [
            { val: 10000, label: `10,000 ${fromCode}` },
            { val: 50000, label: `50,000 ${fromCode}` },
            { val: 100000, label: `100,000 ${fromCode}` },
            { val: 1000000, label: `1,000,000 ${fromCode}` }
        ];
    } else {
        presets = [
            { val: 1, label: `1 ${fromCode}` },
            { val: 10, label: `10 ${fromCode}` },
            { val: 50, label: `50 ${fromCode}` },
            { val: 100, label: `100 ${fromCode}` },
            { val: 500, label: `500 ${fromCode}` }
        ];
    }

    container.innerHTML = presets.map(p => `
        <button type="button" onclick="setAmount(${p.val})" class="px-3.5 py-1.5 text-xs font-num font-semibold rounded-xl bg-slate-100 hover:bg-brand-600 hover:text-white text-slate-700 border border-slate-200/80 transition active:scale-95">
            ${p.label}
        </button>
    `).join('');
}

// Set Quick Preset Amount
function setAmount(val) {
    document.getElementById('amount-input').value = val === 0 ? '' : val;
    calculateConversion();
}

// Swap From & To Currencies
function swapCurrencies() {
    const temp = selectedFrom;
    selectedFrom = selectedTo;
    selectedTo = temp;

    renderCustomDropdowns();
    updatePresets();
    calculateConversion();
}

// Render Daily Watchlist Table with SVG Flags
function renderWatchlist() {
    const tbody = document.getElementById('watchlist-tbody');
    const query = document.getElementById('search-currency').value.trim().toLowerCase();

    const filtered = CURRENCIES.filter(c => c.code !== 'KHR' && (
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        c.enName.toLowerCase().includes(query)
    ));

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="py-10 text-center text-slate-400 text-sm">មិនមានរូបិយប័ណ្ណដែលអ្នកស្វែងរកទេ</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filtered.map(curr => {
        const rateFromKhr = exchangeRates[curr.code] || 1;
        const oneForeignInKhr = 1 / rateFromKhr;
        const tenThousandKhrInForeign = 10000 * rateFromKhr;

        return `
            <tr onclick="selectForConversion('${curr.code}')" class="hover:bg-brand-50/60 transition cursor-pointer group">
                <td class="py-4 px-4">
                    <div class="flex items-center gap-3.5">
                        ${FLAG_SVGS[curr.code]}
                        <div>
                            <div class="font-bold text-slate-800 font-num flex items-center gap-1.5">
                                <span>${curr.code}</span>
                                <span class="text-xs font-normal text-slate-400">(${curr.symbol})</span>
                            </div>
                            <div class="text-xs text-slate-500">${curr.name}</div>
                        </div>
                    </div>
                </td>
                <td class="py-4 px-4 text-right font-num font-bold text-slate-900">
                    ${formatSmartNumber(oneForeignInKhr, 'KHR')} <span class="text-xs font-normal text-slate-500">៛</span>
                </td>
                <td class="py-4 px-4 text-right font-num text-slate-600 hidden sm:table-cell">
                    ${formatSmartNumber(tenThousandKhrInForeign, curr.code)} <span class="text-xs text-slate-400">${curr.code}</span>
                </td>
                <td class="py-4 px-4 text-center">
                    <button type="button" class="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 group-hover:bg-brand-600 group-hover:text-white text-slate-700 transition">
                        គណនា
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Select a currency from the watchlist to convert immediately
function selectForConversion(targetCode) {
    selectedFrom = 'KHR';
    selectedTo = targetCode;
    renderCustomDropdowns();
    updatePresets();
    calculateConversion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`បានជ្រើសរើសការប្ដូរពី KHR ទៅ ${targetCode}`);
}

// Copy converted result to clipboard
function copyResult() {
    const amount = document.getElementById('amount-input').value || 0;
    const output = document.getElementById('converted-output').textContent;

    const textToCopy = `${Number(amount).toLocaleString()} ${selectedFrom} = ${output} ${selectedTo}`;
    
    const tempInput = document.createElement('textarea');
    tempInput.value = textToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    showToast(`បានចម្លង៖ ${textToCopy}`);
}

// Toast Helper
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    msgEl.textContent = message;

    toast.classList.remove('translate-y-20', 'opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}
