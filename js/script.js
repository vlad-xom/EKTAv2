let currentTariff = 'start';
let selectedCountries = [];
let selectedRest = '';
let touristCount = 0;

const cal = {
  year:  new Date().getFullYear(),
  month: new Date().getMonth(),
  start: null,
  end:   null,
  step:  'start'
};

const Month = ['Январь','Февраль','Март','Апрель','Май','Июнь',
                'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

const ValidPromo = ['123'];

const stepBar = {
  update: function(activeNum) {
    for (let i = 1; i <= 4; i++) {
      const s = document.getElementById('s' + i);
      const sc = document.getElementById('sc' + i);
      if (i < activeNum) {
        s.classList.add('done');
        s.classList.remove('active');
        sc.innerHTML = '<img src="../img/check--box-step.png" alt="icon" class="sc1--image__content">';
      } else if (i === activeNum) {
        s.classList.add('active');
        s.classList.remove('done');
        sc.innerHTML = i;
      } else {
        s.classList.remove('active', 'done');
        sc.innerHTML = i;
      }
    }
  }
};

// СТАЛО:
function switchBlock(hideId, showId) {
  const hideEl = document.getElementById(hideId);
  const showEl = document.getElementById(showId);

  hideEl.style.opacity = '0';
  hideEl.style.transform = 'translateY(-20px)';

  setTimeout(() => {
    hideEl.classList.remove('active');
    hideEl.style.opacity = '';
    hideEl.style.transform = '';

    showEl.classList.add('active');
    showEl.style.opacity = '0';
    showEl.style.transform = 'translateY(20px)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        showEl.style.opacity = '1';
        showEl.style.transform = 'translateY(0)';
      });
    });
  }, 350);
}

function updatePrice() {
  const rates = { start: 15, standart: 23, max: 39 };
  const annual = document.getElementById('annual-toggle').checked;

  let days = 14;
  if (cal.start && cal.end) {
    days = Math.max(1, Math.round((cal.end - cal.start) / 86400000));
  }

  let price = (rates[currentTariff] || 10) * days;
  if (annual) price = Math.round(price * 0.9);

  document.getElementById('b1-duration').textContent = days + ' дней';
  document.getElementById('b1-price').textContent = price + ' UAH';
  document.getElementById('b2-duration').textContent = days + ' дней';
  document.getElementById('b2-price').textContent = price + ' UAH';
}

document.querySelectorAll('.tariff-btn[data-tariff]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tariff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTariff = btn.dataset.tariff;
    updatePrice();
  });
});

document.getElementById('annual-toggle').addEventListener('change', updatePrice);

function togglePromo() {
  const wrap = document.getElementById('promo-input-wrap');
  const checked = document.getElementById('has-promo').checked;
  wrap.classList.toggle('show', checked);
  if (!checked) {
    const inp = document.getElementById('promo-input');
    inp.value = '';
    inp.classList.remove('error', 'success');
    document.getElementById('promo-status-icon').innerHTML = '';
    document.getElementById('err-promo').classList.remove('show');
  }
}

function checkPromo() {
  const inp = document.getElementById('promo-input');
  const icon = document.getElementById('promo-status-icon');
  const err = document.getElementById('err-promo');
  const val = inp.value.trim().toUpperCase();

  if (!val) {
    inp.classList.remove('error', 'success');
    icon.innerHTML = '';
    err.classList.remove('show');
    return;
  }

  const ok = ValidPromo.includes(val);
  inp.classList.toggle('error', !ok);
  inp.classList.toggle('success', ok);
  icon.innerHTML = ok ? '<span style="color:#2e7d32;font-size:16px;"><img src="../icon/chec--int.png" alt=""></span>' : '✕';
  icon.className = 'input-icon ' + (ok ? 'ok' : 'err');
  err.classList.toggle('show', !ok);
}

document.getElementById('has-promo').addEventListener('change', togglePromo);
document.getElementById('promo-input').addEventListener('input', checkPromo);

function closeAllDropdowns() {
  document.querySelectorAll('.select-display.open').forEach(d => d.classList.remove('open'));
  document.querySelectorAll('.select-dropdown.open').forEach(d => d.classList.remove('open'));
}

function getAllCountries() {
  return [...document.querySelectorAll('#country-dropdown .select-option:not(.select-option--special)')]
    .map(o => o.dataset.country);
}

const EUROPE = [
  'Албания','Андорра','Австрия','Беларусь','Бельгия','Болгария',
  'Босния и Герцеговина','Венгрия','Германия','Гернси','Гибралтар',
  'Греция','Дания','Джерси','Ирландия','Исландия','Испания','Италия',
  'Латвия','Литва','Лихтенштейн','Люксембург','Мальта','Молдова',
  'Монако','Норвегия','Остров Мэн','Польша','Португалия',
  'Северная Македония','Россия','Румыния','Сан-Марино','Сербия',
  'Словакия','Словения','Соединенное Королевство Великобритании и Северной Ирландии',
  'Украина','Фарерские острова','Финляндия','Франция','Хорватия',
  'Черногория','Чешская Республика','Швейцария','Швеция',
  'Шпицберген и Ян Майен','Эстония','Эландские острова','Ватикан'
];

function renderCountryTags() {
  const container = document.getElementById('country-tags');
  const placeholder = document.getElementById('country-placeholder');

  if (selectedCountries.length === 0) {
    container.innerHTML = '';
    container.appendChild(placeholder);
    placeholder.style.display = '';
  } else {
    placeholder.style.display = 'none';
    container.querySelectorAll('.country-tag').forEach(t => t.remove());
    selectedCountries.forEach(name => {
      const tag = document.createElement('div');
      tag.className = 'country-tag';
      tag.innerHTML = `${name} <span class="country-tag-x"><img src="icon/countries-cross.svg" alt=""></span>`;
      tag.querySelector('.country-tag-x').addEventListener('click', e => {
        e.stopPropagation();
        removeCountry(name);
      });
      container.insertBefore(tag, placeholder);
    });
  }
}

function removeCountry(name) {
  selectedCountries = selectedCountries.filter(c => c !== name);
  document.querySelectorAll('#country-dropdown .select-option').forEach(opt => {
    if (opt.dataset.country === name) opt.classList.remove('active');
  });
  renderCountryTags();
}

function selectCountry(name, optEl) {
  if (selectedCountries.includes(name)) {
    selectedCountries = selectedCountries.filter(c => c !== name);
    optEl.classList.remove('active');
  } else {
    selectedCountries.push(name);
    optEl.classList.add('active');
  }
  renderCountryTags();
  document.getElementById('err-country').classList.remove('show');
  document.getElementById('country-display').classList.remove('error');
}

function selectGroup(list, triggerOpt) {
  const isActive = triggerOpt.classList.contains('active');
  if (isActive) {
    list.forEach(name => {
      selectedCountries = selectedCountries.filter(c => c !== name);
      document.querySelectorAll('#country-dropdown .select-option').forEach(o => {
        if (o.dataset.country === name) o.classList.remove('active');
      });
    });
    triggerOpt.classList.remove('active');
  } else {
    list.forEach(name => {
      if (!selectedCountries.includes(name)) {
        selectedCountries.push(name);
        document.querySelectorAll('#country-dropdown .select-option').forEach(o => {
          if (o.dataset.country === name) o.classList.add('active');
        });
      }
    });
    triggerOpt.classList.add('active');
  }
  renderCountryTags();
  document.getElementById('err-country').classList.remove('show');
  document.getElementById('country-display').classList.remove('error');
}

function toggleCountryDropdown() {
  const disp = document.getElementById('country-display');
  const drop = document.getElementById('country-dropdown');
  const isOpen = drop.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    disp.classList.add('open');
    drop.classList.add('open');
  }
}

document.getElementById('country-display').addEventListener('click', toggleCountryDropdown);

document.querySelectorAll('#country-dropdown .select-option').forEach(opt => {
  opt.addEventListener('click', () => {
    const name = opt.dataset.country;
    selectCountry(name, opt);
  });
});

document.getElementById('country-tags').addEventListener('wheel', function(e) {
  e.preventDefault();
  this.scrollLeft += e.deltaY;
});

function selectRest(value, optEl) {
  selectedRest = value;
  const placeholder = document.getElementById('rest-placeholder');
  placeholder.textContent = value;
  placeholder.classList.remove('select-placeholder');
  document.getElementById('rest-display').classList.remove('error', 'open');
  document.getElementById('rest-dropdown').classList.remove('open');
  document.getElementById('err-rest').classList.remove('show');
  document.querySelectorAll('#rest-dropdown .select-option').forEach(o => o.classList.remove('active'));
  optEl.classList.add('active');
}

function toggleRestDropdown() {
  const disp = document.getElementById('rest-display');
  const drop = document.getElementById('rest-dropdown');
  const isOpen = drop.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    disp.classList.add('open');
    drop.classList.add('open');
  }
}

document.getElementById('rest-display').addEventListener('click', toggleRestDropdown);

document.querySelectorAll('#rest-dropdown .select-option').forEach(opt => {
  opt.addEventListener('click', () => selectRest(opt.dataset.rest, opt));
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.custom-select')) closeAllDropdowns();
  if (!e.target.closest('#calendar-popup') && !e.target.closest('#dates-input') && !e.target.closest('#dates-icon')) {
    closeCalendar();
  }
});

function pad(n) { return String(n).padStart(2, '0'); }

function formatDate(d) {
  return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
}

function updateDatesInput() {
  const inp = document.getElementById('dates-input');
  const icon = document.getElementById('dates-icon');

  if (cal.start && cal.end) {
    inp.value = formatDate(cal.start) + ' - ' + formatDate(cal.end);
    inp.classList.add('success');
    inp.classList.remove('error');
    icon.innerHTML = '<span style="color:#2e7d32;font-size:16px;"><img src="../icon/chec--int.png" alt=""></span>';
    document.getElementById('err-dates').classList.remove('show');
  } else if (cal.start) {
    inp.value = formatDate(cal.start);
  }
}

function renderCalendar() {
  document.getElementById('cal-title').textContent = Month[cal.month] + ' ' + cal.year;

  const grid = document.getElementById('cal-grid');
  grid.innerHTML = '';

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let firstDow = new Date(cal.year, cal.month, 1).getDay();
  firstDow = (firstDow === 0) ? 6 : firstDow - 1;

  const daysInMonth = new Date(cal.year, cal.month + 1, 0).getDate();
  const prevDays = new Date(cal.year, cal.month, 0).getDate();

  for (let i = firstDow - 1; i >= 0; i--) {
    const el = document.createElement('div');
    el.className = 'cal-day other';
    el.textContent = prevDays - i;
    grid.appendChild(el);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(cal.year, cal.month, d);
    date.setHours(0, 0, 0, 0);
    const el = document.createElement('div');
    const dow = date.getDay();
    const classes = ['cal-day'];

    if (dow === 0 || dow === 6) classes.push('we');
    if (date < today) classes.push('disabled');

    const ts = date.getTime();
    const ts1 = cal.start ? cal.start.getTime() : null;
    const ts2 = cal.end ? cal.end.getTime() : null;

    if (ts1 && ts2) {
      if (ts === ts1) classes.push('range-start');
      else if (ts === ts2) classes.push('range-end');
      else if (ts > ts1 && ts < ts2) classes.push('in-range');
    } else if (ts1 && ts === ts1) {
      classes.push('selected');
    }

    if (date.getTime() === today.getTime()) classes.push('today-underline');

    el.className = classes.join(' ');
    el.textContent = d;

    if (!el.classList.contains('disabled')) {
      el.addEventListener('click', (e) => onCalDayClick(date, e));
    }

    grid.appendChild(el);
  }

  const total = firstDow + daysInMonth;
  const nextCount = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let d = 1; d <= nextCount; d++) {
    const el = document.createElement('div');
    el.className = 'cal-day other';
    el.textContent = d;
    grid.appendChild(el);
  }
}

function onCalDayClick(date, event) {
  if (event) event.stopPropagation();
  if (cal.step === 'start') {
    cal.start = date;
    cal.end = null;
    cal.step = 'end';
    document.getElementById('cal-hint').textContent = 'Выберите дату окончания поездки';
  } else {
    if (date <= cal.start) {
      cal.end = cal.start;
      cal.start = date;
    } else {
      cal.end = date;
    }
    cal.step = 'start';
    document.getElementById('cal-hint').textContent = 'Выберите дату начала поездки';
    closeCalendar();
  }
  updateDatesInput();
  renderCalendar();
  updatePrice();
}

function toggleCalendar(e) {
  if (e) e.stopPropagation();
  const popup = document.getElementById('calendar-popup');
  if (popup.classList.contains('open')) {
    closeCalendar();
  } else {
    closeAllDropdowns();
    renderCalendar();
    popup.classList.add('open');
  }
}

function closeCalendar() {
  document.getElementById('calendar-popup').classList.remove('open');
}

function calNav(dir) {
  cal.month += dir;
  if (cal.month > 11) { cal.month = 0; cal.year++; }
  if (cal.month < 0) { cal.month = 11; cal.year--; }
  renderCalendar();
}

document.getElementById('dates-input').addEventListener('click', toggleCalendar);
document.getElementById('dates-icon').addEventListener('click', toggleCalendar);
document.getElementById('cal-prev').addEventListener('click', e => { e.stopPropagation(); calNav(-1); });
document.getElementById('cal-next').addEventListener('click', e => { e.stopPropagation(); calNav(1); });

function applyDobMask(input) {
  input.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 2) v = v.slice(0, 2) + '.' + v.slice(2);
    if (v.length > 5) v = v.slice(0, 5) + '.' + v.slice(5);
    if (v.length > 10) v = v.slice(0, 10);
    this.value = v;
  });
}

document.querySelectorAll('.f-dob').forEach(applyDobMask);

function markOk(input, errEl) {
  input.classList.remove('error');
  input.classList.add('success');
  const icon = input.parentElement.querySelector('.status-icon');
  if (icon) {
    icon.innerHTML = '<span style="color:#2e7d32;font-size:16px;"><img src="../icon/chec--int.png" alt=""></span>';
    icon.className = 'input-icon status-icon ok';
  }
  if (errEl) errEl.classList.remove('show');
}

function markErr(input, errEl) {
  input.classList.remove('success');
  input.classList.add('error');
  const icon = input.parentElement.querySelector('.status-icon');
  if (icon) { icon.textContent = '✕'; icon.className = 'input-icon status-icon err'; }
  if (errEl) errEl.classList.add('show');
}

function clearMark(input) {
  input.classList.remove('error', 'success');
  const icon = input.parentElement ? input.parentElement.querySelector('.status-icon') : null;
  if (icon) { icon.textContent = ''; icon.className = 'input-icon status-icon'; }
}

function validateDob(input) {
  const val = input.value.trim();
  const errEl = input.closest('.field-group').querySelector('.err-dob');

  if (!val) { markErr(input, errEl); return false; }

  const parts = val.split('.');
  if (parts.length !== 3 || val.length !== 10) { markErr(input, errEl); return false; }

  const [dd, mm, yyyy] = parts.map(Number);
  const date = new Date(yyyy, mm - 1, dd);
  const valid = date.getDate() === dd && date.getMonth() + 1 === mm &&
    date.getFullYear() === yyyy && yyyy >= 1900 && date <= new Date();

  valid ? markOk(input, errEl) : markErr(input, errEl);
  return valid;
}

function validatePerson(container) {
  const LATIN = /^[A-Za-z]+$/;
  let ok = true;

  const nameInp = container.querySelector('.f-name');
  if (nameInp) {
    const v = LATIN.test(nameInp.value.trim());
    v ? markOk(nameInp, container.querySelector('.err-name')) : markErr(nameInp, container.querySelector('.err-name'));
    if (!v) ok = false;
  }

  const surInp = container.querySelector('.f-surname');
  if (surInp) {
    const v = LATIN.test(surInp.value.trim());
    v ? markOk(surInp, container.querySelector('.err-surname')) : markErr(surInp, container.querySelector('.err-surname'));
    if (!v) ok = false;
  }

  const dobInp = container.querySelector('.f-dob');
  if (dobInp && !validateDob(dobInp)) ok = false;

  const passInp = container.querySelector('.f-passport');
  if (passInp) {
    const v = passInp.value.trim().length >= 5;
    v ? markOk(passInp, container.querySelector('.err-passport')) : markErr(passInp, container.querySelector('.err-passport'));
    if (!v) ok = false;
  }

  const phoneInp = container.querySelector('.f-phone');
  if (phoneInp) {
    const v = phoneInp.value.trim().length === 9;
    const wrap = phoneInp.closest('.phone-field-wrap');
    const errEl = container.querySelector('.err-phone');
    if (wrap) { wrap.classList.toggle('error', !v); wrap.classList.toggle('success', v); }
    if (errEl) errEl.classList.toggle('show', !v);
    if (!v) ok = false;
  }

  const emailInp = container.querySelector('.f-email');
  if (emailInp) {
    const v = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInp.value.trim());
    v ? markOk(emailInp, container.querySelector('.err-email')) : markErr(emailInp, container.querySelector('.err-email'));
    if (!v) ok = false;
  }

  return ok;
}
function initPersonValidation(container) {
  const LATIN = /^[A-Za-z]+$/;

  const fields = [
    container.querySelector('.f-name'),
    container.querySelector('.f-surname'),
    container.querySelector('.f-dob'),
    container.querySelector('.f-passport'),
    container.querySelector('.f-phone'),
    container.querySelector('.f-email'),
  ].filter(Boolean);

  if (container.id === 'buyer-fields') {
    const first = container.querySelector('.f-name');
    if (first) setTimeout(() => first.focus(), 400);
  }

  fields.forEach((field, i) => {
    if (field.classList.contains('f-name') || field.classList.contains('f-surname')) {
      field.addEventListener('input', () => {
        const pos = field.selectionStart;
        field.value = field.value.toUpperCase();
        field.setSelectionRange(pos, pos);
      });
    }

    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const next = fields[i + 1];
        if (next) next.focus();
      }
    });
  });

  const nameInp = container.querySelector('.f-name');
  if (nameInp) {
    nameInp.addEventListener('blur', () => {
      LATIN.test(nameInp.value.trim())
        ? markOk(nameInp, container.querySelector('.err-name'))
        : markErr(nameInp, container.querySelector('.err-name'));
    });
    nameInp.addEventListener('input', () => { if (!nameInp.value.trim()) clearMark(nameInp); });
  }

  const surInp = container.querySelector('.f-surname');
  if (surInp) {
    surInp.addEventListener('blur', () => {
      LATIN.test(surInp.value.trim())
        ? markOk(surInp, container.querySelector('.err-surname'))
        : markErr(surInp, container.querySelector('.err-surname'));
    });
    surInp.addEventListener('input', () => { if (!surInp.value.trim()) clearMark(surInp); });
  }

  const dobInp = container.querySelector('.f-dob');
  if (dobInp) {
    applyDobMask(dobInp);
    dobInp.addEventListener('blur', () => validateDob(dobInp));
  }

  const passInp = container.querySelector('.f-passport');
  if (passInp) {
    passInp.addEventListener('blur', () => {
      passInp.value.trim().length >= 5
        ? markOk(passInp, container.querySelector('.err-passport'))
        : markErr(passInp, container.querySelector('.err-passport'));
    });
  }

  const phoneInp = container.querySelector('.f-phone');
  if (phoneInp) {
    phoneInp.addEventListener('input', () => {
      phoneInp.value = phoneInp.value.replace(/\D/g, '').slice(0, 9);
    });
    phoneInp.addEventListener('blur', () => {
      const ok = phoneInp.value.trim().length === 9;
      const wrap = phoneInp.closest('.phone-field-wrap');
      const errEl = container.querySelector('.err-phone');
      if (wrap) { wrap.classList.toggle('error', !ok); wrap.classList.toggle('success', ok); }
      if (errEl) errEl.classList.toggle('show', !ok);
    });
  }

  const emailInp = container.querySelector('.f-email');
  if (emailInp) {
    const REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    emailInp.addEventListener('blur', () => {
      REG.test(emailInp.value.trim())
        ? markOk(emailInp, container.querySelector('.err-email'))
        : markErr(emailInp, container.querySelector('.err-email'));
    });
    emailInp.addEventListener('input', () => { if (!emailInp.value.trim()) clearMark(emailInp); });
  }
}

initPersonValidation(document.getElementById('buyer-fields'));

function validateBlock1() {
  let ok = true;

  if (!cal.start || !cal.end) {
    document.getElementById('err-dates').textContent = 'Укажите даты начала и окончания';
    document.getElementById('err-dates').classList.add('show');
    document.getElementById('dates-input').classList.add('error');
    ok = false;
  } else if (cal.end <= cal.start) {
    document.getElementById('err-dates').textContent = 'Дата окончания поездки должна быть позже начала';
    document.getElementById('err-dates').classList.add('show');
    ok = false;
  }

  if (selectedCountries.length === 0) {
    document.getElementById('err-country').classList.add('show');
    document.getElementById('country-display').classList.add('error');
    ok = false;
  }

  if (!selectedRest) {
    document.getElementById('err-rest').classList.add('show');
    document.getElementById('rest-display').classList.add('error');
    ok = false;
  }

  if (document.getElementById('has-promo').checked) {
    const pval = document.getElementById('promo-input').value.trim().toUpperCase();
    if (pval && !ValidPromo.includes(pval)) {
      document.getElementById('err-promo').classList.add('show');
      ok = false;
    }
  }

  if (!document.getElementById('agree-terms').checked) {
    document.getElementById('err-agree').classList.add('show');
    ok = false;
  } else {
    document.getElementById('err-agree').classList.remove('show');
  }

  return ok;
}

function syncTariffBlock2() {
  const btns = document.querySelectorAll('#block2 .tariff-btn');
  btns.forEach(b => b.classList.remove('active'));
  const map = { start: 0, standart: 1, max: 2 };
  if (btns[map[currentTariff]]) btns[map[currentTariff]].classList.add('active');
}

function addTourist() {
  touristCount++;
  const section = document.getElementById('tourists-section');
  const list = document.getElementById('tourists-list');
  section.style.display = 'block';

  const card = document.createElement('div');
  card.className = 'tourist-card';
  card.dataset.n = touristCount;
  card.innerHTML = `
    <div class="tourist-card-title">Турист №${touristCount}</div>
    <span class="tourist-remove" title="Удалить">×</span>
    <div class="tourist-grid-container">
      <div class="field-group">
        <div class="field-label">Имя</div>
        <div class="input-wrap">
          <input type="text" class="field-input f-name" placeholder="Введите имя">
          <span class="input-icon status-icon"></span>
        </div>
        <span class="field-error err-name">Только латинские буквы (Например: IVAN)</span>
      </div>
      <div class="field-group">
        <div class="field-label">Фамилия</div>
        <div class="input-wrap">
          <input type="text" class="field-input f-surname" placeholder="Введите фамилию">
          <span class="input-icon status-icon"></span>
        </div>
        <span class="field-error err-surname">Только латинские буквы (Например: IVANOV)</span>
      </div>
      <div class="field-group">
        <div class="field-label">Дата рождения</div>
        <div class="input-wrap">
          <input type="text" class="field-input f-dob" placeholder="Введите дату рождения" maxlength="10">
          <span class="input-icon status-icon"></span>
        </div>
        <span class="field-error err-dob">Поле заполнено некорректно</span>
      </div>
      <div class="field-group">
        <div class="field-label">Паспорт</div>
        <div class="input-wrap">
          <input type="text" class="field-input f-passport" placeholder="Введите № паспорта">
          <span class="input-icon status-icon"></span>
        </div>
        <span class="field-error err-passport">Поле заполнено некорректно</span>
      </div>
    </div>
  `;

  card.querySelector('.tourist-remove').addEventListener('click', () => {
    card.remove();
    touristCount--;
    document.querySelectorAll('.tourist-card').forEach((c, i) => {
      c.querySelector('.tourist-card-title').textContent = 'Турист №' + (i + 1);
    });
    if (!document.querySelector('.tourist-card')) section.style.display = 'none';
  });

  initPersonValidation(card);
  list.appendChild(card);
}

document.getElementById('btn-add-tourist').addEventListener('click', addTourist);

document.getElementById('btn-to-block2').addEventListener('click', function() {
  if (!validateBlock1()) return;
  switchBlock('block1', 'block2');
  stepBar.update(2);
  syncTariffBlock2();
});

document.getElementById('btn-to-block1').addEventListener('click', function() {
  switchBlock('block2', 'block1');
  stepBar.update(1);
});

document.getElementById('btn-submit-block2').addEventListener('click', function() {
  let ok = validatePerson(document.getElementById('buyer-fields'));
  document.querySelectorAll('.tourist-card').forEach(card => {
    if (!validatePerson(card)) ok = false;
  });
  if (!ok) return;

  switchBlock('block2', 'block2x');
  document.getElementById('b2x-price').textContent = document.getElementById('b1-price').textContent;
  fillBlock2x();
  stepBar.update(2);
});

document.getElementById('btn-back-to-2x').addEventListener('click', function() {
  switchBlock('block2x', 'block2');
  stepBar.update(2);
});

document.getElementById('btn-to-block3').addEventListener('click', function() {
  switchBlock('block2x', 'block3');
  stepBar.update(3);

  document.getElementById('res-tariff').textContent = currentTariff.toUpperCase();
  document.getElementById('res-countries').textContent = selectedCountries.join(', ') || '—';
  if (cal.start && cal.end) {
    document.getElementById('res-dates').textContent = 'с ' + formatDate(cal.start) + ' до ' + formatDate(cal.end);
  }

  const bf = document.getElementById('buyer-fields');
  document.getElementById('res-name').textContent = bf.querySelector('.f-name').value || '—';
  document.getElementById('res-surname').textContent = bf.querySelector('.f-surname').value || '—';
  document.getElementById('res-dob').textContent = bf.querySelector('.f-dob').value || '—';
  document.getElementById('res-passport').textContent = bf.querySelector('.f-passport').value || '—';
  document.getElementById('res-email').textContent = bf.querySelector('.f-email').value || '—';
  document.getElementById('res-phone').textContent = '+380' + (bf.querySelector('.f-phone').value || '—');

const cards = document.querySelectorAll('.tourist-card');
const tbody = document.getElementById('res-tourists-body');
const section = document.getElementById('res-tourists-section');
tbody.innerHTML = '';

section.style.display = 'block';

const buyerRow = document.createElement('tr');
buyerRow.innerHTML = `
  <td>1</td>
  <td>${bf.querySelector('.f-name').value} ${bf.querySelector('.f-surname').value}</td>
  <td>${bf.querySelector('.f-passport').value}</td>
  <td>${bf.querySelector('.f-dob').value}</td>
`;
tbody.appendChild(buyerRow);

cards.forEach((card, i) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${i + 2}</td>
    <td>${card.querySelector('.f-name').value} ${card.querySelector('.f-surname').value}</td>
    <td>${card.querySelector('.f-passport').value}</td>
    <td>${card.querySelector('.f-dob').value}</td>
  `;
  tbody.appendChild(tr);
});

  document.getElementById('b3-price').textContent = document.getElementById('b1-price').textContent;
  document.getElementById('b3-duration').textContent = document.getElementById('b1-duration').textContent;
});

document.getElementById('btn-back-to-2').addEventListener('click', function() {
  switchBlock('block3', 'block2x');
  stepBar.update(2);
});

document.getElementById('btn-to-4').addEventListener('click', function() {
  switchBlock('block3', 'block4');
  stepBar.update(4);
});


document.querySelectorAll('.extra-check').forEach(cb => {
  cb.addEventListener('change', updateExtraPrice);
});

function updateExtraPrice() {
  const basePrice = parseInt(document.getElementById('b1-price').textContent) || 0;
  let extra = 0;
  document.querySelectorAll('.extra-check:checked').forEach(cb => {
    extra += parseInt(cb.dataset.price) || 0;
  });
  document.getElementById('b2x-price').textContent = (basePrice + extra) + ' UAH';
}

function fillBlock2x() {
  document.getElementById('b2x-countries').textContent = selectedCountries.join(', ') || '—';
  if (cal.start && cal.end) {
    document.getElementById('b2x-dates').textContent = formatDate(cal.start) + ' – ' + formatDate(cal.end);
  }
  const coverageMap = {
    start: '30 000 USD (Франшиза 25%)',
    standart: '50 000 USD (Без франшизы)',
    max: '50 000 USD (Без франшизы)'
  };
  document.getElementById('b2x-coverage').textContent = coverageMap[currentTariff] || '—';
  document.getElementById('b2x-rest').textContent = selectedRest || '—';
  updateExtraPrice();
}
updatePrice();

function switchPstTab(tabName, btnElement) {
    const nav = btnElement.parentElement;
      nav.querySelectorAll('.pst-tab-btn').forEach(btn => btn.classList.remove('pst-active'));
      btnElement.classList.add('pst-active');
    const container = nav.parentElement;
      container.querySelectorAll('.pst-tab-content').forEach(content => content.classList.remove('pst-active'));
      document.getElementById('pst-tab-' + tabName).classList.add('pst-active');
}
function initSmartPlaceholders() {
    const cardNum = document.getElementById('pst-card-num');
    const cardExp = document.getElementById('pst-card-exp');
    const cardCvv = document.getElementById('pst-card-cvv');

    if (cardNum) {
        cardNum.addEventListener('focus', function () {
            if (!this.value) this.placeholder = 'XXXX XXXX XXXX XXXX';
        });
        cardNum.addEventListener('blur', function () {
            if (!this.value) this.placeholder = 'Введите номер карты';
            const v = this.value.replace(/\D/g, '');
            if (this.value && v.length < 16) {
                this.classList.add('is-error'); this.classList.remove('is-valid');
            }
        });
        cardNum.addEventListener('input', function () {
            let v = this.value.replace(/\D/g, '').slice(0, 16);
            let masked = '';
            for (let i = 0; i < 16; i++) {
                if (i > 0 && i % 4 === 0) masked += ' ';
                masked += i < v.length ? v[i] : '·';
            }

            const digits = v.length;
            this.value = v.replace(/(.{4})/g, '$1 ').trim();
            
            if (v.length === 16) {
                this.classList.add('is-valid'); this.classList.remove('is-error');
            } else {
                this.classList.remove('is-valid', 'is-error');
            }
        });
    }

    if (cardExp) {
        cardExp.addEventListener('focus', function () {
            if (!this.value) this.placeholder = 'ММ/ГГ';
        });
        cardExp.addEventListener('blur', function () {
            if (!this.value) this.placeholder = 'Срок';
            if (this.value && this.value.length < 5) {
                this.classList.add('is-error'); this.classList.remove('is-valid');
            }
        });
        cardExp.addEventListener('input', function () {
            let v = this.value.replace(/\D/g, '');
            if (v.length === 1 && parseInt(v) > 1) v = '0' + v;
            if (v.length >= 2) {
                let month = parseInt(v.substring(0, 2));
                if (month > 12) v = '12' + v.substring(2);
                if (month === 0) v = '01' + v.substring(2);
                v = v.substring(0, 2) + '/' + v.substring(2, 4);
            }
            this.value = v;

            const parts = this.value.split('/');
            if (parts.length === 2 && parts[0].length === 2 && parts[1].length === 2) {
                const month = parseInt(parts[0]);
                const year = parseInt('20' + parts[1]);
                const now = new Date();
                const expDate = new Date(year, month - 1, 1);
                if (expDate >= new Date(now.getFullYear(), now.getMonth(), 1) && month >= 1 && month <= 12) {
                    this.classList.add('is-valid'); this.classList.remove('is-error');
                } else {
                    this.classList.add('is-error'); this.classList.remove('is-valid');
                }
            } else {
                this.classList.remove('is-valid', 'is-error');
            }
        });
        cardExp.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && this.value.length === 3) {
                this.value = this.value.substring(0, 2);
                e.preventDefault();
            }
        });
    }
    if (cardCvv) {
        cardCvv.addEventListener('focus', function () {
            if (!this.value) this.placeholder = 'XXX';
        });
        cardCvv.addEventListener('blur', function () {
            if (!this.value) this.placeholder = 'Код';
            if (this.value && this.value.length < 3) {
                this.classList.add('is-error'); this.classList.remove('is-valid');
            }
        });
        cardCvv.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').slice(0, 3);
            if (this.value.length === 3) {
                this.classList.add('is-valid'); this.classList.remove('is-error');
            } else {
                this.classList.remove('is-valid', 'is-error');
            }
        });
    }
    const submitBtn = document.getElementById('pst-submit-pay');
    if (submitBtn) {
        submitBtn.addEventListener('click', function () {
            const errBox = document.getElementById('pst-errors');
            const errors = [];

            const numVal = cardNum ? cardNum.value.replace(/\D/g, '') : '';
            const expVal = cardExp ? cardExp.value : '';
            const cvvVal = cardCvv ? cardCvv.value : '';

            if (numVal.length !== 16) {
                errors.push('Введите корректный номер карты (16 цифр)');
                if (cardNum) { cardNum.classList.add('is-error'); cardNum.classList.remove('is-valid'); }
            }
            if (expVal.length !== 5) {
                errors.push('Введите корректный срок действия (ММ/ГГ)');
                if (cardExp) { cardExp.classList.add('is-error'); cardExp.classList.remove('is-valid'); }
            }
            if (cvvVal.length !== 3) {
                errors.push('Введите CVV код (3 цифры)');
                if (cardCvv) { cardCvv.classList.add('is-error'); cardCvv.classList.remove('is-valid'); }
            }

            if (errors.length > 0) {
                if (errBox) { errBox.style.display = 'block'; errBox.innerHTML = errors.join('<br>'); }
            } else {
                if (errBox) errBox.style.display = 'none';
                showPaymentSuccess();
            }
        });
    }
}
function showPaymentSuccess() {
    const overlay = document.createElement('div');
    overlay.id = 'payment-success-overlay';
    overlay.innerHTML = `
        <div class="payment-success-modal">
            <div class="success-animation">
                <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                    <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                    <path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                </svg>
            </div>
            <h2 class="success-title">Оплата успешна!</h2>
            <div class="success-policy-number">
                Номер поліса: <strong>EKTA-${Math.floor(Math.random() * 900000) + 100000}</strong>
            </div>
            <button class="success-btn" onclick="document.getElementById('payment-success-overlay').remove()">
                Отлично!
            </button>
        </div>
    `;
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('visible'), 10);
}

document.addEventListener('DOMContentLoaded', initSmartPlaceholders);