(function () {
  "use strict";

  const STORAGE_KEY = "lari_ahp_wagebill_state_v1";
  const ARCHIVE_KEY = "lari_ahp_wagebill_archive_v1";

  const SECTION_ORDER = [
    "CASUALS",
    "UNSKILLED LABOUR",
    "SEMI SKILLED LABOUR",
    "SKILLED LABOUR",
    "BACKHOLE OPERATORS",
    "BATCHING PLANT",
    "OFFICE TEAM",
    "MANAGEMENT",
    "SUPERVISORS",
    "SAFETY/FIRST AIDER",
    "STORE-KEEPERS",
    "SECURITY TEAM",
    "COOK",
    "SPECIAL ARRANGEMENTS"
  ];

  // Exact WB-009 Baseline Dataset (Total = 402,501.25 KES)
  const INITIAL_WORKERS = [
    // CASUALS
    { section: "CASUALS", category: "Casuals", name: "Mary Chepkemboi", idNo: "32010496", phone: "0111773348", days: 6, rate: 700, otPay: 0 },
    { section: "CASUALS", category: "Casuals", name: "Caroline Wangui", idNo: "40123878", phone: "0745623569", days: 6, rate: 700, otPay: 0 },

    // UNSKILLED LABOUR
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Joy Simba", idNo: "822577377", phone: "790789263", days: 0, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Peter Maina", idNo: "41605706", phone: "0794591723", days: 6, rate: 600, otPay: 200.25 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Lewis Ngugi", idNo: "305372838", phone: "0142930315", days: 6, rate: 700, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Peter Nene", idNo: "0", phone: "0790040892", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Caroline Gakii", idNo: "42058674", phone: "0768827451", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Hellen Wawira", idNo: "27477558", phone: "0727213654", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Grace Waceke", idNo: "40757342", phone: "0741480723", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Benjamin Mwangi", idNo: "35966452", phone: "0141067736", days: 1, rate: 600, otPay: 200.25 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Joel Macharia", idNo: "42821545", phone: "0718285531", days: 7, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Wilberforce Koech", idNo: "41053748", phone: "0799576774", days: 6, rate: 600, otPay: 200.25 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Ephraim Mungai", idNo: "39411488", phone: "0769986552", days: 5, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "William Gikaba", idNo: "926763816", phone: "0748397532", days: 5, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Lennox Maroro", idNo: "27099611", phone: "0724288868", days: 6, rate: 600, otPay: 200.25 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Patric Njongu", idNo: "29091103", phone: "0728528476", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Labour Unskilled", name: "Abdimajid Rashid Abdisitar", idNo: "30206159", phone: "0740572101", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Gilbert Langat", idNo: "39669816", phone: "0712784080", days: 6, rate: 600, otPay: 200.25 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Winrose Wambugu", idNo: "42339488", phone: "0716243029", days: 6, rate: 600, otPay: 0 },
    { section: "UNSKILLED LABOUR", category: "Unskilled Labour", name: "Joshua Ngugi", idNo: "762793344", phone: "0720541330", days: 5, rate: 600, otPay: 0 },

    // SEMI SKILLED LABOUR
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Charity Muturi", idNo: "35600872", phone: "0-798261992", days: 6, rate: 800, otPay: 0 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Muriuki Nkatha", idNo: "37828287", phone: "0759682167", days: 7, rate: 1000, otPay: 0 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Bonface Kahihu", idNo: "41819402", phone: "0114096720", days: 6, rate: 900, otPay: 200 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Kelvin Njoroge", idNo: "615255326", phone: "0116282746", days: 7, rate: 700, otPay: 0 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Joy hope", idNo: "41409381", phone: "0-703325990", days: 6, rate: 700, otPay: 200 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Peter Mbungua Ndungu", idNo: "0", phone: "0722439638", days: 6, rate: 500, otPay: 0 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Anthony Mungai", idNo: "32798515", phone: "0758864816", days: 0, rate: 700, otPay: 0 },
    { section: "SEMI SKILLED LABOUR", category: "Semi Skilled Labour", name: "Lawrence Amakobe", idNo: "25906833", phone: "0721161395", days: 6, rate: 800, otPay: 0 },

    // SKILLED LABOUR
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Joseph njenga", idNo: "37828287", phone: "0114087997", days: 6, rate: 1000, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Jacob Wafula", idNo: "40572162", phone: "0769036675", days: 1, rate: 1200, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Michael Kimani kuria", idNo: "42586625", phone: "113298196", days: 5, rate: 1300, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Fred Wanjala", idNo: "27303055", phone: "0725210108", days: 6, rate: 1300, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Stephen Kanyiri", idNo: "639141848", phone: "0791728485", days: 6, rate: 1500, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Stanley Ndegwa", idNo: "25150864", phone: "0723680549", days: 5, rate: 2000, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Titus chiira", idNo: "33295478", phone: "0721509252", days: 0, rate: 1500, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "John Muhia", idNo: "23790030", phone: "0729299315", days: 4, rate: 2000, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Collins Juma", idNo: "22898027", phone: "0740869410", days: 4, rate: 2000, otPay: 0 },
    { section: "SKILLED LABOUR", category: "Skilled Labour", name: "Denish Oliech", idNo: "25150864", phone: "0723680549", days: 7, rate: 2000, otPay: 0 },

    // BACKHOLE OPERATORS
    { section: "BACKHOLE OPERATORS", category: "Backhole operators", name: "Pualine Mungai", idNo: "485655342", phone: "0725088376", days: 6, rate: 1700, otPay: 200 },
    { section: "BACKHOLE OPERATORS", category: "Backhole operators", name: "John Gitau", idNo: "793895214", phone: "0705977880", days: 0, rate: 1200, otPay: 0 },

    // BATCHING PLANT
    { section: "BATCHING PLANT", category: "Batching plant", name: "Sailus Kipkirui maritim", idNo: "39486156", phone: "0707054384", days: 6, rate: 1200, otPay: 200 },
    { section: "BATCHING PLANT", category: "Batching plant", name: "Titus Nyamai", idNo: "26993612", phone: "0713084697", days: 0, rate: 1500, otPay: 0 },
    { section: "BATCHING PLANT", category: "Batching plant", name: "Emmanuel Okongo", idNo: "774338057", phone: "0143222391", days: 5, rate: 1200, otPay: 200 },

    // OFFICE TEAM
    { section: "OFFICE TEAM", category: "Office", name: "Miselemani Abdi", idNo: "0", phone: "0797530534", days: 6, rate: 1500, otPay: 0 },
    { section: "OFFICE TEAM", category: "Office", name: "Swabrina Abduli", idNo: "0", phone: "0742992688", days: 6, rate: 1700, otPay: 0 },
    { section: "OFFICE TEAM", category: "Office", name: "Erick George Chege", idNo: "0", phone: "0757499170", days: 6, rate: 1500, otPay: 0 },

    // MANAGEMENT
    { section: "MANAGEMENT", category: "MANAGEMENT", name: "Simon Gachoki", idNo: "30407175", phone: "0-710896044", days: 0, rate: 2900, otPay: 0 },
    { section: "MANAGEMENT", category: "MANAGEMENT", name: "Alex Karigu", idNo: "32345053", phone: "0-720679819", days: 0, rate: 3700, otPay: 0 },

    // SUPERVISORS
    { section: "SUPERVISORS", category: "Supervision", name: "Stephen Kinyanjui Gitau", idNo: "13221096", phone: "0722899507", days: 6, rate: 2500, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Jane Wangechi", idNo: "39861611", phone: "0792841374", days: 6, rate: 1800, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Daniel Ndolo", idNo: "37518669", phone: "0793888246", days: 6, rate: 2000, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Kelvin Ngigi", idNo: "36670418", phone: "0724428803", days: 7, rate: 1700, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Eliud Mwangi", idNo: "0", phone: "0711938692", days: 6, rate: 1700, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Martin Njiriri", idNo: "25139905", phone: "0720809634", days: 6, rate: 1800, otPay: 0 },
    { section: "SUPERVISORS", category: "Supervision", name: "Justine Murimi", idNo: "28323303", phone: "0715239755", days: 6, rate: 2500, otPay: 0 },

    // SAFETY/FIRST AIDER
    { section: "SAFETY/FIRST AIDER", category: "Safety/First Aider", name: "Judy Wairimu", idNo: "34381520", phone: "0-796033702", days: 6, rate: 2000, otPay: 0 },
    { section: "SAFETY/FIRST AIDER", category: "Safety/First Aider", name: "Austine Kiarie", idNo: "0", phone: "0702370531", days: 6, rate: 1000, otPay: 0 },
    { section: "SAFETY/FIRST AIDER", category: "Safety/First Aider", name: "Alice Njiru", idNo: "0", phone: "0700741988", days: 6, rate: 1000, otPay: 0 },

    // STORE-KEEPERS
    { section: "STORE-KEEPERS", category: "Store-keeper", name: "John Muiruri", idNo: "741365488", phone: "0-117284118", days: 6, rate: 800, otPay: 0 },
    { section: "STORE-KEEPERS", category: "Store-keeper", name: "Daniel Njuguna", idNo: "0", phone: "0-725992264", days: 7, rate: 1500, otPay: 0 },
    { section: "STORE-KEEPERS", category: "Store-keeper", name: "Cynthia Mumbi", idNo: "0", phone: "0769032279", days: 6, rate: 1500, otPay: 0 },

    // SECURITY TEAM
    { section: "SECURITY TEAM", category: "School security Night", name: "Jacob Kashu Sayialel", idNo: "28903078", phone: "0-721472072", days: 7, rate: 700, otPay: 0 },
    { section: "SECURITY TEAM", category: "School security Night", name: "Koole Kirrinkor", idNo: "41706760", phone: "0-795074573", days: 7, rate: 700, otPay: 0 },
    { section: "SECURITY TEAM", category: "School security Day", name: "Paul Kimani Kabatha", idNo: "32853886", phone: "0-796725810", days: 7, rate: 500, otPay: 0 },
    { section: "SECURITY TEAM", category: "School security Day", name: "Gideon Twarari Touwua", idNo: "38237701", phone: "0-729855675", days: 7, rate: 500, otPay: 0 },

    // COOK
    { section: "COOK", category: "COOK", name: "Ann Wanjiru", idNo: "1993768", phone: "0119074222", days: 6, rate: 500, otPay: 0 },

    // SPECIAL ARRANGEMENTS
    { section: "SPECIAL ARRANGEMENTS", category: "Special Arrangements", name: "Transport", idNo: "0", phone: "0", days: 1, rate: 3500, otPay: 0 },
    { section: "SPECIAL ARRANGEMENTS", category: "Special Arrangements", name: "AP Fuel", idNo: "0", phone: "0", days: 1, rate: 3450, otPay: 0 },
    { section: "SPECIAL ARRANGEMENTS", category: "Special Arrangements", name: "cleaning soap", idNo: "0", phone: "0", days: 1, rate: 550, otPay: 0 },
    { section: "SPECIAL ARRANGEMENTS", category: "Special Arrangements", name: "Office", idNo: "0", phone: "0", days: 0, rate: 0, otPay: 0 },
    { section: "SPECIAL ARRANGEMENTS", category: "Special Arrangements", name: "BachholeAccelerator cable &", idNo: "0", phone: "0", days: 1, rate: 17000, otPay: 0 }
  ];

  function buildAttendanceFromDays(days) {
    const d = Math.min(7, Math.max(0, Math.round(Number(days) || 0)));
    if (d === 7) return [true, true, true, true, true, true, true];
    const arr = [false, false, false, false, false, false, false];
    for (let i = 1; i <= d && i < 7; i++) arr[i] = true;
    return arr;
  }

  function hydrateWorker(w, idx) {
    return {
      id: w.id || "wrk_" + (idx + 1) + "_" + Math.random().toString(36).slice(2, 6),
      section: w.section || "UNSKILLED LABOUR",
      category: w.category || "Unskilled Labour",
      name: w.name || "",
      idNo: String(w.idNo ?? "0"),
      phone: String(w.phone ?? "0"),
      days: Number(w.days) || 0,
      rate: Number(w.rate) || 0,
      customHourlyRate: w.customHourlyRate != null && w.customHourlyRate !== "" ? Number(w.customHourlyRate) : null,
      otHours: Number(w.otHours) || 0,
      otPay: Number(w.otPay) || 0,
      attendance: Array.isArray(w.attendance) && w.attendance.length === 7 ? w.attendance : buildAttendanceFromDays(w.days),
      paid: Boolean(w.paid),
      paymentRef: w.paymentRef || "",
      paidDate: w.paidDate || ""
    };
  }

  let state = loadState();
  let archives = loadArchives();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.workers) && parsed.workers.length) {
          parsed.workers = parsed.workers.map(hydrateWorker);
          return parsed;
        }
      }
    } catch (e) {
      console.warn("State reset:", e);
    }
    return {
      meta: {
        project: "PROPOSED LARI AFFORDABLE HOUSING PROJECT",
        wbNo: "WB-009",
        weekStart: "29/11/2026",
        weekEnd: "05/12/2026",
        stdHours: 8
      },
      operator: {
        username: "daniel.ndolo",
        name: "Daniel Ndolo",
        role: "Admin"
      },
      workers: INITIAL_WORKERS.map(hydrateWorker)
    };
  }

  function loadArchives() {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) return arr;
      }
    } catch (e) {}
    const initialSnapshot = {
      id: "arch_WB-009",
      savedAt: "2026-12-05 17:30",
      meta: {
        project: "PROPOSED LARI AFFORDABLE HOUSING PROJECT",
        wbNo: "WB-009",
        weekStart: "29/11/2026",
        weekEnd: "05/12/2026",
        stdHours: 8
      },
      workers: INITIAL_WORKERS.map(hydrateWorker)
    };
    return [initialSnapshot];
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function saveArchives() {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archives));
  }

  function fmt(num) {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function calcWorker(w) {
    const stdHrs = Number(state.meta.stdHours) || 8;
    const hourlyRate = w.customHourlyRate != null ? Number(w.customHourlyRate) : (Number(w.rate) || 0) / stdHrs;
    const grossPay = (Number(w.days) || 0) * (Number(w.rate) || 0);
    const overtimePay = Number(w.otPay) || 0;
    const totalPay = grossPay + overtimePay;
    return { hourlyRate, grossPay, overtimePay, totalPay };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  const elProject = document.getElementById("meta-project");
  const elWbNo = document.getElementById("meta-wb-no");
  const elWeekStart = document.getElementById("meta-week-start");
  const elWeekEnd = document.getElementById("meta-week-end");
  const elStdHours = document.getElementById("meta-std-hours");
  const elFilterCat = document.getElementById("filter-category");
  const elSearchWorker = document.getElementById("search-worker");

  function syncMetaInputs() {
    elProject.value = state.meta.project;
    elWbNo.value = state.meta.wbNo;
    elWeekStart.value = state.meta.weekStart;
    elWeekEnd.value = state.meta.weekEnd;
    elStdHours.value = state.meta.stdHours;

    document.getElementById("banner-project-title").textContent = state.meta.project;
    document.getElementById("banner-week-start").textContent = state.meta.weekStart;
    document.getElementById("banner-week-end").textContent = state.meta.weekEnd;
    document.getElementById("banner-wb-no").textContent = state.meta.wbNo;
    document.getElementById("current-operator-label").textContent =
      `${state.operator.name} (${state.operator.role})`;
  }

  function populateCategoryFilter() {
    const current = elFilterCat.value || "ALL";
    elFilterCat.innerHTML = `<option value="ALL">All Categories (${SECTION_ORDER.length})</option>`;
    SECTION_ORDER.forEach((sec) => {
      const opt = document.createElement("option");
      opt.value = sec;
      opt.textContent = sec;
      elFilterCat.appendChild(opt);
    });
    elFilterCat.value = current;
  }

  function getFilteredWorkers() {
    const secFilter = elFilterCat.value;
    const q = elSearchWorker.value.trim().toLowerCase();
    return state.workers.filter((w) => {
      if (secFilter !== "ALL" && w.section !== secFilter) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.section.toLowerCase().includes(q) ||
        w.idNo.toLowerCase().includes(q) ||
        w.phone.toLowerCase().includes(q)
      );
    });
  }

  function updateKPIs() {
    let activeCount = 0;
    let totalGross = 0;
    let totalOt = 0;
    let grandTotal = 0;
    let paidTotal = 0;
    let unpaidTotal = 0;

    state.workers.forEach((w) => {
      const { grossPay, overtimePay, totalPay } = calcWorker(w);
      if (w.days > 0 || totalPay > 0) activeCount++;
      totalGross += grossPay;
      totalOt += overtimePay;
      grandTotal += totalPay;
      if (w.paid) paidTotal += totalPay;
      else unpaidTotal += totalPay;
    });

    document.getElementById("kpi-workers").textContent = `${activeCount} / ${state.workers.length}`;
    document.getElementById("kpi-gross").textContent = fmt(totalGross);
    document.getElementById("kpi-overtime").textContent = fmt(totalOt);
    document.getElementById("kpi-total").textContent = fmt(grandTotal);
    document.getElementById("kpi-paid").textContent = fmt(paidTotal);
    document.getElementById("kpi-unpaid").textContent = fmt(unpaidTotal);

    document.getElementById("foot-gross").textContent = fmt(totalGross);
    document.getElementById("foot-ot").textContent = fmt(totalOt);
    document.getElementById("foot-total").textContent = fmt(grandTotal);
  }

  function renderWagebillTable() {
    const tbody = document.getElementById("wagebill-tbody");
    tbody.innerHTML = "";
    const filtered = getFilteredWorkers();

    SECTION_ORDER.forEach((sec) => {
      const items = filtered.filter((w) => w.section === sec);
      if (!items.length) return;

      const secRow = document.createElement("tr");
      secRow.className = "section-header-row";
      secRow.innerHTML = `<td colspan="13">${sec}</td>`;
      tbody.appendChild(secRow);

      let secGross = 0;
      let secOt = 0;
      let secTotal = 0;

      items.forEach((w) => {
        const { hourlyRate, grossPay, overtimePay, totalPay } = calcWorker(w);
        secGross += grossPay;
        secOt += overtimePay;
        secTotal += totalPay;

        const tr = document.createElement("tr");
        if (w.paid) tr.classList.add("row-paid");

        tr.innerHTML = `
          <td>${escapeHtml(w.category)}</td>
          <td><strong>${escapeHtml(w.name)}</strong></td>
          <td>${escapeHtml(w.idNo)}</td>
          <td>${escapeHtml(w.phone)}</td>
          <td class="num">
            <input type="number" class="cell-input js-days" data-id="${w.id}" min="0" max="7" step="0.5" value="${w.days}" />
          </td>
          <td class="num">
            <input type="number" class="cell-input js-rate" data-id="${w.id}" min="0" step="1" value="${w.rate}" />
          </td>
          <td class="num">${fmt(hourlyRate)}</td>
          <td class="num">${fmt(grossPay)}</td>
          <td class="num">
            <input type="number" class="cell-input js-othrs" data-id="${w.id}" min="0" step="0.25" value="${w.otHours}" />
          </td>
          <td class="num">
            <input type="number" class="cell-input js-otpay" data-id="${w.id}" min="0" step="0.01" value="${w.otPay}" />
          </td>
          <td class="num"><strong>${fmt(totalPay)}</strong></td>
          <td class="center">
            <button type="button" class="${w.paid ? "badge-paid" : "badge-unpaid"} js-toggle-paid" data-id="${w.id}">
              ${w.paid ? "PAID" : "UNPAID"}
            </button>
          </td>
          <td class="center no-print">
            <button type="button" class="icon-btn js-edit" data-id="${w.id}" title="Edit">Edit</button>
            <button type="button" class="icon-btn del js-del" data-id="${w.id}" title="Delete">&times;</button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      const subRow = document.createElement("tr");
      subRow.className = "section-subtotal-row";
      subRow.innerHTML = `
        <td colspan="7">${sec} SUBTOTAL</td>
        <td class="num">${fmt(secGross)}</td>
        <td></td>
        <td class="num">${fmt(secOt)}</td>
        <td class="num">${fmt(secTotal)}</td>
        <td colspan="2"></td>
      `;
      tbody.appendChild(subRow);
    });
  }

  function renderAttendanceTable() {
    const tbody = document.getElementById("attendance-tbody");
    tbody.innerHTML = "";
    const filtered = getFilteredWorkers();

    SECTION_ORDER.forEach((sec) => {
      const items = filtered.filter((w) => w.section === sec);
      if (!items.length) return;

      const secRow = document.createElement("tr");
      secRow.className = "section-header-row";
      secRow.innerHTML = `<td colspan="13">${sec}</td>`;
      tbody.appendChild(secRow);

      items.forEach((w) => {
        const { totalPay } = calcWorker(w);
        const tr = document.createElement("tr");
        if (w.paid) tr.classList.add("row-paid");

        const dayBoxes = w.attendance
          .map(
            (checked, idx) =>
              `<td class="center"><input type="checkbox" class="att-check js-att-day" data-id="${w.id}" data-day="${idx}" ${
                checked ? "checked" : ""
              } /></td>`
          )
          .join("");

        tr.innerHTML = `
          <td>${escapeHtml(w.category)}</td>
          <td><strong>${escapeHtml(w.name)}</strong></td>
          ${dayBoxes}
          <td class="num"><strong>${w.days}</strong></td>
          <td class="num">
            <input type="number" class="cell-input js-othrs" data-id="${w.id}" min="0" step="0.25" value="${w.otHours}" />
          </td>
          <td class="num">${fmt(w.rate)}</td>
          <td class="num"><strong>${fmt(totalPay)}</strong></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }

  function renderPaymentTable() {
    const tbody = document.getElementById("payment-tbody");
    tbody.innerHTML = "";
    const statusFilter = document.getElementById("filter-payment-status").value;
    const filtered = getFilteredWorkers().filter((w) => {
      if (statusFilter === "PAID") return w.paid;
      if (statusFilter === "UNPAID") return !w.paid;
      return true;
    });

    filtered.forEach((w) => {
      const { totalPay } = calcWorker(w);
      const tr = document.createElement("tr");
      if (w.paid) tr.classList.add("row-paid");

      tr.innerHTML = `
        <td class="center">
          <button type="button" class="${w.paid ? "badge-paid" : "badge-unpaid"} js-toggle-paid" data-id="${w.id}">
            ${w.paid ? "HIGHLIGHTED PAID" : "MARK PAID"}
          </button>
        </td>
        <td>${escapeHtml(w.category)}</td>
        <td><strong>${escapeHtml(w.name)}</strong></td>
        <td>${escapeHtml(w.idNo)}</td>
        <td>${escapeHtml(w.phone)}</td>
        <td class="num">${w.days}</td>
        <td class="num"><strong>${fmt(totalPay)}</strong></td>
        <td>
          <input type="text" class="js-pay-ref" data-id="${w.id}" value="${escapeHtml(w.paymentRef)}" placeholder="e.g. M-Pesa Ref / Cash" style="width:100%" />
        </td>
        <td>
          <input type="text" class="js-pay-date" data-id="${w.id}" value="${escapeHtml(w.paidDate)}" placeholder="DD/MM/YYYY" style="width:110px" />
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderArchiveList() {
    const container = document.getElementById("archive-list");
    const q = document.getElementById("archive-search-input").value.trim().toLowerCase();
    container.innerHTML = "";

    const matches = archives.filter((arch) => {
      if (!q) return true;
      const inMeta =
        arch.meta.wbNo.toLowerCase().includes(q) ||
        arch.meta.weekStart.toLowerCase().includes(q) ||
        arch.meta.weekEnd.toLowerCase().includes(q) ||
        arch.meta.project.toLowerCase().includes(q);
      const inWorkers = arch.workers.some((w) => w.name.toLowerCase().includes(q));
      return inMeta || inWorkers;
    });

    if (!matches.length) {
      container.innerHTML = `<p style="color:#5a6554">No archived wagebill matched your search.</p>`;
      return;
    }

    matches.forEach((arch) => {
      const total = arch.workers.reduce((sum, w) => sum + (Number(w.days) || 0) * (Number(w.rate) || 0) + (Number(w.otPay) || 0), 0);
      const paidCount = arch.workers.filter((w) => w.paid).length;
      const card = document.createElement("div");
      card.className = "archive-card";
      card.innerHTML = `
        <div class="archive-card-head">
          <span>${escapeHtml(arch.meta.wbNo)}</span>
          <span>KES ${fmt(total)}</span>
        </div>
        <div><strong>Period:</strong> ${escapeHtml(arch.meta.weekStart)} &ndash; ${escapeHtml(arch.meta.weekEnd)}</div>
        <div><strong>Crew Size:</strong> ${arch.workers.length} entries (${paidCount} highlighted paid)</div>
        <div style="font-size:11px;color:#5a6554">Saved: ${escapeHtml(arch.savedAt)}</div>
        <div class="archive-card-actions">
          <button type="button" class="btn btn-primary js-load-archive" data-id="${arch.id}">Load Week</button>
          <button type="button" class="btn btn-secondary js-delete-archive" data-id="${arch.id}">Delete</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function renderAll() {
    syncMetaInputs();
    updateKPIs();
    renderWagebillTable();
    renderAttendanceTable();
    renderPaymentTable();
    renderArchiveList();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("change", (e) => {
    const t = e.target;
    const id = t.dataset.id;
    if (!id) return;
    const w = state.workers.find((item) => item.id === id);
    if (!w) return;

    if (t.classList.contains("js-days")) {
      w.days = Math.max(0, Number(t.value) || 0);
      w.attendance = buildAttendanceFromDays(w.days);
    } else if (t.classList.contains("js-rate")) {
      w.rate = Math.max(0, Number(t.value) || 0);
    } else if (t.classList.contains("js-othrs")) {
      const hrs = Math.max(0, Number(t.value) || 0);
      w.otHours = hrs;
      const { hourlyRate } = calcWorker(w);
      w.otPay = Number((hrs * hourlyRate).toFixed(2));
    } else if (t.classList.contains("js-otpay")) {
      w.otPay = Math.max(0, Number(t.value) || 0);
    } else if (t.classList.contains("js-att-day")) {
      const dayIdx = Number(t.dataset.day);
      w.attendance[dayIdx] = t.checked;
      w.days = w.attendance.filter(Boolean).length;
    } else if (t.classList.contains("js-pay-ref")) {
      w.paymentRef = t.value;
    } else if (t.classList.contains("js-pay-date")) {
      w.paidDate = t.value;
    }

    saveState();
    renderAll();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = btn.dataset.id;

    if (btn.classList.contains("js-toggle-paid") && id) {
      const w = state.workers.find((item) => item.id === id);
      if (w) {
        w.paid = !w.paid;
        if (w.paid && !w.paidDate) {
          w.paidDate = state.meta.weekEnd;
        }
        saveState();
        renderAll();
        showToast(`${w.name} marked as ${w.paid ? "PAID (Highlighted)" : "UNPAID"}`);
      }
    } else if (btn.classList.contains("js-edit") && id) {
      openWorkerModal(id);
    } else if (btn.classList.contains("js-del") && id) {
      const w = state.workers.find((item) => item.id === id);
      if (w && confirm(`Remove ${w.name} from ${state.meta.wbNo}?`)) {
        state.workers = state.workers.filter((item) => item.id !== id);
        saveState();
        renderAll();
        showToast("Entry removed.");
      }
    } else if (btn.classList.contains("js-load-archive") && id) {
      const arch = archives.find((a) => a.id === id);
      if (arch) {
        state.meta = { ...arch.meta };
        state.workers = arch.workers.map(hydrateWorker);
        saveState();
        renderAll();
        showToast(`Loaded ${arch.meta.wbNo} (${arch.meta.weekStart} - ${arch.meta.weekEnd})`);
      }
    } else if (btn.classList.contains("js-delete-archive") && id) {
      if (confirm("Delete this archived wagebill snapshot?")) {
        archives = archives.filter((a) => a.id !== id);
        saveArchives();
        renderArchiveList();
        showToast("Archived snapshot deleted.");
      }
    }
  });

  [elProject, elWbNo, elWeekStart, elWeekEnd, elStdHours].forEach((inp) => {
    inp.addEventListener("input", () => {
      state.meta.project = elProject.value;
      state.meta.wbNo = elWbNo.value;
      state.meta.weekStart = elWeekStart.value;
      state.meta.weekEnd = elWeekEnd.value;
      state.meta.stdHours = Number(elStdHours.value) || 8;
      saveState();
      syncMetaInputs();
      updateKPIs();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
    });
  });

  elFilterCat.addEventListener("change", renderAll);
  elSearchWorker.addEventListener("input", renderAll);
  document.getElementById("filter-payment-status").addEventListener("change", renderPaymentTable);
  document.getElementById("archive-search-input").addEventListener("input", renderArchiveList);

  document.getElementById("btn-mark-filtered-paid").addEventListener("click", () => {
    const filtered = getFilteredWorkers();
    filtered.forEach((w) => {
      const { totalPay } = calcWorker(w);
      if (totalPay > 0) {
        w.paid = true;
        if (!w.paidDate) w.paidDate = state.meta.weekEnd;
      }
    });
    saveState();
    renderAll();
    showToast("Filtered payable workers highlighted as PAID.");
  });

  document.getElementById("btn-clear-all-paid").addEventListener("click", () => {
    state.workers.forEach((w) => {
      w.paid = false;
    });
    saveState();
    renderAll();
    showToast("Cleared all payment highlights.");
  });

  document.getElementById("btn-mark-all-6").addEventListener("click", () => {
    state.workers.forEach((w) => {
      if (w.days > 0) {
        w.days = 6;
        w.attendance = buildAttendanceFromDays(6);
      }
    });
    saveState();
    renderAll();
    showToast("Active crew set to 6 days.");
  });

  document.getElementById("btn-save-archive").addEventListener("click", () => {
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    const snapshot = {
      id: "arch_" + state.meta.wbNo + "_" + Date.now(),
      savedAt: nowStr,
      meta: { ...state.meta },
      workers: JSON.parse(JSON.stringify(state.workers))
    };
    const existingIdx = archives.findIndex((a) => a.meta.wbNo === state.meta.wbNo);
    if (existingIdx >= 0) {
      archives[existingIdx] = snapshot;
    } else {
      archives.unshift(snapshot);
    }
    saveArchives();
    renderArchiveList();
    showToast(`Saved ${state.meta.wbNo} to Weekly Archive.`);
  });

  document.getElementById("btn-new-week-sheet").addEventListener("click", () => {
    const numMatch = state.meta.wbNo.match(/(\d+)/);
    const nextNum = numMatch ? String(Number(numMatch[1]) + 1).padStart(3, "0") : "010";
    state.meta.wbNo = "WB-" + nextNum;
    state.workers.forEach((w) => {
      w.days = 0;
      w.otHours = 0;
      w.otPay = 0;
      w.attendance = [false, false, false, false, false, false, false];
      w.paid = false;
      w.paymentRef = "";
      w.paidDate = "";
    });
    saveState();
    renderAll();
    showToast(`Started ${state.meta.wbNo} with reset attendance and payment highlights.`);
  });

  const workerModal = document.getElementById("worker-modal");
  function openWorkerModal(workerId) {
    const form = document.getElementById("worker-form");
    form.reset();
    document.getElementById("edit-worker-id").value = workerId || "";
    if (workerId) {
      const w = state.workers.find((item) => item.id === workerId);
      if (!w) return;
      document.getElementById("worker-modal-title").textContent = "Edit Worker / Entry";
      document.getElementById("w-section").value = w.section;
      document.getElementById("w-category").value = w.category;
      document.getElementById("w-name").value = w.name;
      document.getElementById("w-idno").value = w.idNo;
      document.getElementById("w-phone").value = w.phone;
      document.getElementById("w-days").value = w.days;
      document.getElementById("w-rate").value = w.rate;
      document.getElementById("w-hourly-rate").value = w.customHourlyRate ?? "";
      document.getElementById("w-ot-hours").value = w.otHours;
      document.getElementById("w-ot-pay").value = w.otPay;
    } else {
      document.getElementById("worker-modal-title").textContent = "Add Worker / Line Item";
      document.getElementById("w-category").value = "Unskilled Labour";
    }
    workerModal.classList.remove("hidden");
  }

  document.getElementById("btn-open-add-worker").addEventListener("click", () => openWorkerModal(null));
  document.getElementById("btn-close-worker-modal").addEventListener("click", () => workerModal.classList.add("hidden"));
  document.getElementById("btn-cancel-worker-modal").addEventListener("click", () => workerModal.classList.add("hidden"));

  document.getElementById("worker-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("edit-worker-id").value;
    const days = Number(document.getElementById("w-days").value) || 0;
    const rate = Number(document.getElementById("w-rate").value) || 0;
    const customHrRaw = document.getElementById("w-hourly-rate").value;
    const customHourlyRate = customHrRaw !== "" ? Number(customHrRaw) : null;
    const otHours = Number(document.getElementById("w-ot-hours").value) || 0;
    let otPay = Number(document.getElementById("w-ot-pay").value) || 0;
    if (otPay === 0 && otHours > 0) {
      const hr = customHourlyRate != null ? customHourlyRate : rate / (Number(state.meta.stdHours) || 8);
      otPay = Number((otHours * hr).toFixed(2));
    }

    const payload = {
      section: document.getElementById("w-section").value,
      category: document.getElementById("w-category").value.trim(),
      name: document.getElementById("w-name").value.trim(),
      idNo: document.getElementById("w-idno").value.trim() || "0",
      phone: document.getElementById("w-phone").value.trim() || "0",
      days,
      rate,
      customHourlyRate,
      otHours,
      otPay,
      attendance: buildAttendanceFromDays(days)
    };

    if (editId) {
      const idx = state.workers.findIndex((w) => w.id === editId);
      if (idx >= 0) {
        state.workers[idx] = { ...state.workers[idx], ...payload };
      }
    } else {
      state.workers.push(hydrateWorker(payload, state.workers.length));
    }

    saveState();
    workerModal.classList.add("hidden");
    renderAll();
    showToast(editId ? "Entry updated." : "Worker added to wagebill.");
  });

  const loginModal = document.getElementById("login-modal");
  document.getElementById("btn-user-profile").addEventListener("click", () => loginModal.classList.remove("hidden"));
  document.getElementById("btn-close-login-modal").addEventListener("click", () => loginModal.classList.add("hidden"));
  document.getElementById("btn-cancel-login-modal").addEventListener("click", () => loginModal.classList.add("hidden"));

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("login-username").value.trim() || "Operator";
    const role = document.getElementById("login-role").value;
    state.operator = {
      username: user,
      name: user === "daniel.ndolo" ? "Daniel Ndolo" : user,
      role
    };
    saveState();
    syncMetaInputs();
    loginModal.classList.add("hidden");
    showToast(`Signed in as ${state.operator.name} (${role})`);
  });

  document.getElementById("btn-print-sheet").addEventListener("click", () => {
    window.print();
  });

  // Export Styled Excel (.xlsx) matching attached Weekly Wagebill layout + Paid Highlights
  document.getElementById("btn-export-excel").addEventListener("click", () => {
    if (typeof XLSX === "undefined") {
      showToast("Excel library still loading. Please try again.");
      return;
    }

    const wb = XLSX.utils.book_new();
    const aoa = [];
    const rowStyles = [];

    const borderThin = {
      top: { style: "thin", color: { rgb: "444444" } },
      bottom: { style: "thin", color: { rgb: "444444" } },
      left: { style: "thin", color: { rgb: "444444" } },
      right: { style: "thin", color: { rgb: "444444" } }
    };

    const styleTitle = {
      font: { bold: true, sz: 13, color: { rgb: "111111" } },
      fill: { fgColor: { rgb: "A3B17A" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: borderThin
    };

    const styleSubTitle = {
      font: { bold: true, sz: 11, color: { rgb: "111111" } },
      fill: { fgColor: { rgb: "DCE3C8" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: borderThin
    };

    const styleMeta = {
      font: { bold: true, sz: 10, color: { rgb: "111111" } },
      fill: { fgColor: { rgb: "C5D0A6" } },
      alignment: { horizontal: "left", vertical: "center" },
      border: borderThin
    };

    const styleHeader = {
      font: { bold: true, sz: 10, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "74834B" } },
      alignment: { horizontal: "center", vertical: "center", wrapText: true },
      border: borderThin
    };

    const styleSection = {
      font: { bold: true, sz: 10, color: { rgb: "8B1E1E" } },
      fill: { fgColor: { rgb: "E9EEDB" } },
      alignment: { horizontal: "left", vertical: "center" },
      border: borderThin
    };

    const stylePaidRow = {
      font: { sz: 10, color: { rgb: "14532D" } },
      fill: { fgColor: { rgb: "DCFCE7" } },
      border: borderThin
    };

    const styleNormalRow = {
      font: { sz: 10, color: { rgb: "111111" } },
      fill: { fgColor: { rgb: "FFFFFF" } },
      border: borderThin
    };

    const styleTotal = {
      font: { bold: true, sz: 11, color: { rgb: "111111" } },
      fill: { fgColor: { rgb: "A3B17A" } },
      border: borderThin
    };

    aoa.push([state.meta.project, "", "", "", "", "", "", "", "", ""]);
    rowStyles.push(styleTitle);

    aoa.push(["WEEKLY WAGEBILL", "", "", "", "", "", "", "", "", ""]);
    rowStyles.push(styleSubTitle);

    aoa.push([
      "Week Starting",
      state.meta.weekStart,
      "",
      "Week Ending",
      state.meta.weekEnd,
      "",
      "Wagebill No.",
      state.meta.wbNo,
      "",
      ""
    ]);
    rowStyles.push(styleMeta);

    aoa.push([
      "CATEGORY",
      "NAME",
      "ID NO.",
      "PHONE NO.",
      "DAYS",
      "RATE/KES",
      "GROSS PAY/KES",
      "OVERTIME PAY/KES",
      "TOTAL PAY/KES",
      "PAYMENT STATUS"
    ]);
    rowStyles.push(styleHeader);

    let grandTotal = 0;

    SECTION_ORDER.forEach((sec) => {
      const items = state.workers.filter((w) => w.section === sec);
      if (!items.length) return;

      aoa.push(["", sec, "", "", "", "", "", "", "", ""]);
      rowStyles.push(styleSection);

      items.forEach((w) => {
        const { grossPay, overtimePay, totalPay } = calcWorker(w);
        grandTotal += totalPay;
        aoa.push([
          w.category,
          w.name,
          w.idNo,
          w.phone,
          w.days,
          w.rate,
          grossPay,
          overtimePay,
          totalPay,
          w.paid ? "PAID" : "UNPAID"
        ]);
        rowStyles.push(w.paid ? stylePaidRow : styleNormalRow);
      });
    });

    aoa.push(["TOTAL", "", "", "", "", "", "", "", grandTotal, ""]);
    rowStyles.push(styleTotal);

    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 9 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 9 } }
    ];

    ws["!cols"] = [
      { wch: 22 },
      { wch: 28 },
      { wch: 13 },
      { wch: 15 },
      { wch: 8 },
      { wch: 12 },
      { wch: 15 },
      { wch: 16 },
      { wch: 16 },
      { wch: 16 }
    ];

    for (let r = 0; r < aoa.length; r++) {
      for (let c = 0; c < 10; c++) {
        const cellRef = XLSX.utils.encode_cell({ r, c });
        if (!ws[cellRef]) ws[cellRef] = { t: "s", v: "" };
        const baseStyle = rowStyles[r];
        const cellStyle = JSON.parse(JSON.stringify(baseStyle));
        if (r >= 4 && c >= 4 && c <= 8 && typeof ws[cellRef].v === "number") {
          cellStyle.alignment = { horizontal: "right", vertical: "center" };
          if (c >= 5) ws[cellRef].z = "#,##0.00";
        }
        ws[cellRef].s = cellStyle;
      }
    }

    XLSX.utils.book_append_sheet(wb, ws, "Weekly Wagebill");

    const attRows = [
      ["CATEGORY", "NAME", "ID NO.", "SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT", "DAYS", "OT HRS", "DAY RATE", "TOTAL PAY"]
    ];
    state.workers.forEach((w) => {
      const { totalPay } = calcWorker(w);
      attRows.push([
        w.category,
        w.name,
        w.idNo,
        ...w.attendance.map((a) => (a ? "P" : "-")),
        w.days,
        w.otHours,
        w.rate,
        totalPay
      ]);
    });
    const wsAtt = XLSX.utils.aoa_to_sheet(attRows);
    XLSX.utils.book_append_sheet(wb, wsAtt, "Daily Attendance");

    XLSX.writeFile(wb, `${state.meta.wbNo}_Weekly_Wagebill_${state.meta.weekEnd.replace(/\//g, "-")}.xlsx`);
    showToast("Excel (.xlsx) downloaded with attached format & paid highlights.");
  });

  // Export PDF (.pdf) matching attached Weekly Wagebill layout
  document.getElementById("btn-export-pdf").addEventListener("click", () => {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast("PDF generator still loading. Please try again.");
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const bodyRows = [];
    let grandTotal = 0;

    SECTION_ORDER.forEach((sec) => {
      const items = state.workers.filter((w) => w.section === sec);
      if (!items.length) return;

      bodyRows.push([
        {
          content: sec,
          colSpan: 9,
          styles: {
            fillColor: [233, 238, 219],
            textColor: [139, 30, 30],
            fontStyle: "bold",
            halign: "left"
          }
        }
      ]);

      items.forEach((w) => {
        const { grossPay, overtimePay, totalPay } = calcWorker(w);
        grandTotal += totalPay;
        const rowFill = w.paid ? [220, 252, 231] : [255, 255, 255];
        bodyRows.push([
          { content: w.category, styles: { fillColor: rowFill } },
          { content: w.paid ? `${w.name} [PAID]` : w.name, styles: { fillColor: rowFill, fontStyle: w.paid ? "bold" : "normal" } },
          { content: w.idNo, styles: { fillColor: rowFill, halign: "center" } },
          { content: w.phone, styles: { fillColor: rowFill, halign: "center" } },
          { content: String(w.days), styles: { fillColor: rowFill, halign: "center" } },
          { content: fmt(w.rate), styles: { fillColor: rowFill, halign: "right" } },
          { content: fmt(grossPay), styles: { fillColor: rowFill, halign: "right" } },
          { content: fmt(overtimePay), styles: { fillColor: rowFill, halign: "right", textColor: [29, 78, 216] } },
          { content: fmt(totalPay), styles: { fillColor: rowFill, halign: "right", fontStyle: "bold" } }
        ]);
      });
    });

    bodyRows.push([
      {
        content: "TOTAL",
        colSpan: 8,
        styles: { fillColor: [163, 177, 122], textColor: [17, 17, 17], fontStyle: "bold", halign: "left" }
      },
      {
        content: fmt(grandTotal),
        styles: { fillColor: [163, 177, 122], textColor: [17, 17, 17], fontStyle: "bold", halign: "right" }
      }
    ]);

    doc.autoTable({
      startY: 28,
      margin: { top: 28, left: 8, right: 8, bottom: 12 },
      head: [[
        "CATEGORY",
        "NAME",
        "ID NO.",
        "PHONE NO.",
        "DAYS",
        "RATE/KES",
        "GROSS PAY/KES",
        "OVERTIME PAY/KES",
        "TOTAL PAY/KES"
      ]],
      body: bodyRows,
      theme: "grid",
      styles: {
        fontSize: 7,
        cellPadding: 1.4,
        lineColor: [80, 80, 80],
        lineWidth: 0.15,
        textColor: [20, 20, 20]
      },
      headStyles: {
        fillColor: [116, 131, 75],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center"
      },
      didDrawPage: function (data) {
        doc.setFillColor(163, 177, 122);
        doc.rect(8, 6, 194, 6.5, "F");
        doc.setDrawColor(60, 60, 60);
        doc.rect(8, 6, 194, 6.5, "S");
        doc.setFontSize(9.5);
        doc.setFont(undefined, "bold");
        doc.setTextColor(17, 17, 17);
        doc.text(state.meta.project, 105, 10.5, { align: "center" });

        doc.setFillColor(220, 227, 200);
        doc.rect(8, 12.5, 194, 5, "F");
        doc.rect(8, 12.5, 194, 5, "S");
        doc.setFontSize(8);
        doc.text("WEEKLY WAGEBILL", 105, 16, { align: "center" });

        doc.setFillColor(197, 208, 166);
        doc.rect(8, 17.5, 194, 6, "F");
        doc.rect(8, 17.5, 194, 6, "S");
        doc.setFontSize(7.5);
        doc.text(`Week Starting: ${state.meta.weekStart}`, 11, 21.5);
        doc.text(`Week Ending: ${state.meta.weekEnd}`, 85, 21.5);
        doc.text(`Wagebill No.: ${state.meta.wbNo}`, 160, 21.5);

        doc.setFontSize(7);
        doc.setFont(undefined, "normal");
        doc.text(`Weekly Wagebill — Page ${data.pageNumber}`, 105, 291, { align: "center" });
      }
    });

    doc.save(`${state.meta.wbNo}_Weekly_Wagebill_${state.meta.weekEnd.replace(/\//g, "-")}.pdf`);
    showToast("PDF (.pdf) downloaded in attached Weekly Wagebill format.");
  });

  // Import Excel (.xlsx / .csv)
  document.getElementById("input-import-excel").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file || typeof XLSX === "undefined") return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const wb = XLSX.read(evt.target.result, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { defval: "" });
      const imported = [];
      rows.forEach((r, i) => {
        const name = r["NAME"] || r["Name"] || r["__EMPTY_1"];
        const cat = r["CATEGORY"] || r["Category"] || r["__EMPTY"];
        if (!name || String(name).toUpperCase() === "TOTAL") return;
        const matchedSec =
          SECTION_ORDER.find((s) => s.toLowerCase().includes(String(cat).toLowerCase())) || "UNSKILLED LABOUR";
        imported.push(
          hydrateWorker(
            {
              section: matchedSec,
              category: String(cat || matchedSec),
              name: String(name),
              idNo: String(r["ID NO."] ?? r["ID"] ?? "0"),
              phone: String(r["PHONE NO."] ?? r["PHONE"] ?? "0"),
              days: Number(r["DAYS"] ?? 0) || 0,
              rate: Number(r["RATE/KES"] ?? r["RATE"] ?? 0) || 0,
              otPay: Number(r["OVERTIME PAY/KES"] ?? r["OVERTIME"] ?? 0) || 0,
              paid: String(r["PAYMENT STATUS"] || "").toUpperCase() === "PAID"
            },
            i
          )
        );
      });
      if (imported.length) {
        state.workers = imported;
        saveState();
        renderAll();
        showToast(`Imported ${imported.length} rows from ${file.name}`);
      } else {
        showToast("No valid worker rows found in spreadsheet.");
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  });

  // Export & Restore Full JSON Backup
  document.getElementById("btn-export-backup-json").addEventListener("click", () => {
    const backup = { exportedAt: new Date().toISOString(), currentState: state, archives };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Lari_AHP_Wagebill_Backup_${state.meta.wbNo}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Full JSON backup downloaded.");
  });

  document.getElementById("input-import-json").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        if (data.currentState) {
          state = data.currentState;
          state.workers = state.workers.map(hydrateWorker);
          saveState();
        }
        if (Array.isArray(data.archives)) {
          archives = data.archives;
          saveArchives();
        }
        renderAll();
        showToast("Backup restored successfully.");
      } catch (err) {
        showToast("Invalid backup JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  populateCategoryFilter();
  renderAll();
})();