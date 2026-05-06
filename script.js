// Lab Equipment Data
const equipmentData = [
    {
        id: 'beaker',
        name: 'Gelas Kimia (Beaker)',
        icon: 'fa-solid fa-prescription-bottle',
        function: 'Wadah penampung yang digunakan untuk mengaduk, mencampur, dan memanaskan cairan yang biasanya digunakan dalam laboratorium.',
        usage: [
            'Pastikan gelas kimia dalam keadaan bersih dan kering.',
            'Tuangkan cairan yang akan diukur atau dipanaskan ke dalam gelas kimia.',
            'Gunakan batang pengaduk kaca jika perlu mencampur bahan.',
            'Jika dipanaskan, gunakan kawat kasa sebagai alas agar panas merata.'
        ]
    },
    {
        id: 'erlenmeyer',
        name: 'Labu Erlenmeyer',
        icon: 'fa-solid fa-flask',
        function: 'Digunakan untuk mencampur, mengukur, dan menyimpan cairan. Bentuk lehernya yang sempit mencegah cairan tumpah saat dikocok.',
        usage: [
            'Masukkan cairan atau sampel padat ke dalam labu.',
            'Pegang bagian leher labu.',
            'Goyangkan labu dengan gerakan memutar secara perlahan untuk mencampur larutan.',
            'Dapat ditutup dengan sumbat karet jika perlu menyimpan larutan.'
        ]
    },
    {
        id: 'pipette',
        name: 'Pipet Tetes',
        icon: 'fa-solid fa-eye-dropper',
        function: 'Digunakan untuk memindahkan cairan dalam volume sangat kecil, biasanya berupa tetesan.',
        usage: [
            'Pencet pentil karet di bagian atas pipet.',
            'Masukkan ujung pipet ke dalam cairan.',
            'Lepaskan tekanan pada pentil perlahan untuk menyedot cairan.',
            'Pindahkan pipet ke wadah tujuan.',
            'Pencet kembali pentil perlahan untuk mengeluarkan cairan tetes demi tetes.'
        ]
    },
    {
        id: 'burner',
        name: 'Pembakar Bunsen',
        icon: 'fa-solid fa-fire-burner',
        function: 'Alat pemanas yang menghasilkan nyala api gas tunggal terbuka, digunakan untuk pemanasan, sterilisasi, dan pembakaran.',
        usage: [
            'Hubungkan selang Bunsen ke sumber gas.',
            'Tutup lubang udara (kerah) pada bagian bawah Bunsen.',
            'Nyalakan korek api dan letakkan di atas mulut Bunsen.',
            'Buka keran gas perlahan hingga api menyala (api kuning).',
            'Buka lubang udara perlahan untuk mendapatkan api biru yang lebih panas.'
        ]
    },
    {
        id: 'microscope',
        name: 'Mikroskop',
        icon: 'fa-solid fa-microscope',
        function: 'Alat optik yang digunakan untuk melihat benda-benda yang sangat kecil (mikroskopis) yang tidak dapat dilihat dengan mata telanjang.',
        usage: [
            'Letakkan mikroskop di permukaan datar dan terang.',
            'Nyalakan lampu mikroskop.',
            'Letakkan preparat (kaca objek) di atas meja preparat dan jepit.',
            'Gunakan lensa objektif perbesaran terkecil terlebih dahulu.',
            'Putar makrometer untuk menemukan fokus, lalu gunakan mikrometer untuk memperjelas.'
        ]
    },
    {
        id: 'cylinder',
        name: 'Gelas Ukur',
        icon: 'fa-solid fa-vial',
        function: 'Digunakan untuk mengukur volume cairan dengan akurasi sedang.',
        usage: [
            'Letakkan gelas ukur di permukaan yang datar.',
            'Tuangkan cairan yang akan diukur perlahan-lahan.',
            'Posisikan mata sejajar dengan permukaan cairan (meniskus).',
            'Untuk cairan bening, baca skala pada bagian bawah meniskus cekung.'
        ]
    },
    {
        id: 'micropipette',
        name: 'Mikropipet',
        icon: 'fa-solid fa-eye-dropper', // Reusing dropper icon as font-awesome free doesn't have specific micropipette
        function: 'Alat presisi yang digunakan di lab molekular untuk mengukur dan memindahkan cairan dalam volume sangat kecil (mikroliter).',
        usage: [
            'Atur volume yang diinginkan pada piringan pengaturan.',
            'Pasang tip baru yang sesuai pada ujung mikropipet.',
            'Tekan tombol *plunger* hingga batas pertama (first stop).',
            'Masukkan tip ke dalam cairan dan lepaskan *plunger* perlahan untuk mengambil cairan.',
            'Pindahkan ke wadah tujuan, lalu tekan *plunger* hingga batas kedua (second stop) untuk mengeluarkan cairan sepenuhnya.',
            'Buang tip menggunakan tombol ejektor.'
        ]
    },
    {
        id: 'centrifuge',
        name: 'Mesin Sentrifuse',
        icon: 'fa-solid fa-fan',
        function: 'Digunakan untuk memisahkan partikel padat dan cair dalam campuran dengan memanfaatkan gaya sentrifugal dari putaran kecepatan tinggi.',
        usage: [
            'Pastikan tabung sampel terisi dengan volume yang sama dan seimbang.',
            'Tempatkan tabung secara berseberangan (simetris) di dalam rotor mesin sentrifuse.',
            'Tutup rapat mesin sentrifuse.',
            'Atur kecepatan (RPM) dan waktu putaran yang dibutuhkan.',
            'Nyalakan mesin. Jangan buka penutup hingga putaran benar-benar berhenti.'
        ]
    },
    {
        id: 'thermal-cycler',
        name: 'Mesin PCR (Thermal Cycler)',
        icon: 'fa-solid fa-microchip',
        function: 'Digunakan untuk mengamplifikasi (memperbanyak) segmen DNA melalui metode *Polymerase Chain Reaction* (PCR) dengan siklus perubahan suhu otomatis.',
        usage: [
            'Siapkan campuran reaksi PCR di dalam tabung PCR kecil (0.2 ml).',
            'Letakkan tabung-tabung tersebut ke dalam blok pemanas mesin PCR.',
            'Tutup mesin dan kunci dengan rapat.',
            'Program mesin dengan siklus suhu yang sesuai (Denaturasi, *Annealing*, Ekstensi).',
            'Mulai program dan tunggu hingga siklus selesai.'
        ]
    },
    {
        id: 'electrophoresis',
        name: 'Alat Elektroforesis',
        icon: 'fa-solid fa-layer-group',
        function: 'Digunakan untuk memisahkan makromolekul (seperti DNA, RNA, atau protein) berdasarkan ukuran dan muatannya menggunakan medan listrik.',
        usage: [
            'Buat gel agarosa atau poliakrilamida dan letakkan di dalam tangki elektroforesis.',
            'Tuangkan larutan penyangga (buffer) hingga menutupi gel sepenuhnya.',
            'Suntikkan sampel DNA/RNA yang telah dicampur dengan pewarna (loading dye) ke dalam sumur-sumur gel.',
            'Hubungkan tangki ke sumber arus listrik (kutub negatif di dekat sumur, positif di seberangnya).',
            'Nyalakan arus listrik dan biarkan sampel bermigrasi.',
            'Setelah selesai, matikan listrik dan visualisasikan gel di bawah sinar UV.'
        ]
    },
    // --- Mikrobiologi ---
    {
        id: 'petri-dish',
        name: 'Cawan Petri',
        icon: 'fa-solid fa-compact-disc', // closest generic icon
        function: 'Wadah bundar dangkal yang digunakan untuk membiakkan sel, seperti bakteri, ragi, atau lumut, pada media padat.',
        usage: [
            'Sterilkan cawan petri sebelum digunakan.',
            'Tuangkan media pertumbuhan (seperti agar) yang masih cair ke dalamnya, biarkan hingga memadat.',
            'Inokulasikan mikroorganisme ke permukaan media menggunakan jarum ose.',
            'Tutup cawan dan inkubasi dalam posisi terbalik (untuk mencegah embun menetes ke koloni).'
        ]
    },
    {
        id: 'inoculating-loop',
        name: 'Jarum Ose (Inokulasi)',
        icon: 'fa-solid fa-magic', 
        function: 'Alat berbentuk kawat dengan ujung melingkar untuk mengambil dan memindahkan (menginokulasi) sampel mikroorganisme.',
        usage: [
            'Pijarkan jarum ose di atas api Bunsen hingga kawat berwarna merah menyala untuk sterilisasi.',
            'Biarkan kawat mendingin sejenak di dekat api (jangan ditiup).',
            'Sentuhkan ujung kawat pada koloni bakteri yang akan dipindahkan.',
            'Goreskan secara perlahan ke atas media baru (misal di cawan petri) tanpa merobek permukaannya.',
            'Pijarkan kembali jarum ose setelah selesai digunakan.'
        ]
    },
    {
        id: 'autoclave',
        name: 'Autoklaf',
        icon: 'fa-solid fa-temperature-arrow-up',
        function: 'Alat pemanas tertutup yang digunakan untuk mensterilisasi peralatan dan media menggunakan uap air panas bertekanan tinggi.',
        usage: [
            'Isi air ke dalam tangki autoklaf hingga batas yang ditentukan.',
            'Masukkan alat/bahan yang akan disterilkan (pastikan bungkus memiliki rongga uap).',
            'Tutup dan kunci rapat pintu autoklaf.',
            'Nyalakan alat dan atur suhu (umumnya 121°C) serta tekanan (1 atm) selama 15-20 menit.',
            'Setelah selesai, tunggu tekanan turun hingga 0 sebelum membuka pintu perlahan.'
        ]
    },
    {
        id: 'incubator',
        name: 'Inkubator',
        icon: 'fa-solid fa-box-archive',
        function: 'Alat untuk menumbuhkan dan memelihara mikrobiologi atau kultur sel dengan menjaga suhu, kelembaban, dan kondisi optimal.',
        usage: [
            'Nyalakan inkubator dan atur suhu sesuai jenis mikroorganisme (misal 37°C untuk bakteri patogen manusia).',
            'Tunggu hingga suhu di dalam ruang inkubator stabil.',
            'Masukkan cawan petri atau tabung kultur ke dalam rak inkubator.',
            'Tutup pintu dengan rapat dan biarkan selama waktu inkubasi yang ditentukan (misal 24-48 jam).'
        ]
    },
    {
        id: 'bsc',
        name: 'Biosafety Cabinet (BSC)',
        icon: 'fa-solid fa-shield-virus',
        function: 'Area kerja tertutup yang berventilasi untuk bekerja secara aman dengan bahan yang terkontaminasi patogen (mikroba berbahaya).',
        usage: [
            'Nyalakan lampu UV selama 15 menit sebelum bekerja untuk sterilisasi, lalu matikan.',
            'Nyalakan blower (aliran udara) dan lampu kerja.',
            'Seka permukaan area kerja dengan alkohol 70%.',
            'Masukkan alat dan bahan yang diperlukan perlahan.',
            'Bekerjalah di dalam kabinet dengan meminimalkan pergerakan lengan agar aliran udara tidak terganggu.',
            'Setelah selesai, bersihkan kembali dengan alkohol dan nyalakan UV.'
        ]
    },
    // --- Biokimia ---
    {
        id: 'spectrophotometer',
        name: 'Spektrofotometer',
        icon: 'fa-solid fa-wave-square',
        function: 'Alat yang digunakan untuk mengukur absorbansi (penyerapan cahaya) suatu sampel pada panjang gelombang tertentu untuk menentukan konsentrasi.',
        usage: [
            'Nyalakan alat dan biarkan memanas (warm up) selama minimal 15 menit.',
            'Atur panjang gelombang yang diinginkan sesuai senyawa target.',
            'Masukkan larutan blanko (pelarut tanpa zat warna) ke dalam kuvet, lalu letakkan di tempat sampel.',
            'Tekan tombol kalibrasi/Zero (0 Absorbance).',
            'Keluarkan blanko, masukkan kuvet berisi larutan sampel, dan catat nilai absorbansi yang muncul.'
        ]
    },
    {
        id: 'water-bath',
        name: 'Penangas Air (Water Bath)',
        icon: 'fa-solid fa-water',
        function: 'Peralatan berisi air panas yang suhu airnya dapat diatur dan dipertahankan secara konstan untuk menginkubasi sampel dalam cairan.',
        usage: [
            'Isi bak dengan air suling hingga batas yang ditentukan (jangan melebihi batas).',
            'Nyalakan alat dan atur suhu target.',
            'Tunggu hingga termometer digital menunjukkan bahwa suhu air telah stabil.',
            'Letakkan rak tabung reaksi atau labu yang berisi sampel ke dalam air.',
            'Pastikan level air berada di atas level sampel dalam tabung.'
        ]
    },
    {
        id: 'vortex',
        name: 'Vorteks (Vortex Mixer)',
        icon: 'fa-solid fa-hurricane',
        function: 'Alat yang digunakan untuk mencampur (menghomogenkan) cairan dalam wadah kecil seperti tabung reaksi atau tabung mikrosentrifuse secara cepat.',
        usage: [
            'Sambungkan alat ke sumber listrik dan nyalakan tombol power.',
            'Atur kecepatan putaran yang diinginkan menggunakan knop pemutar.',
            'Pegang bagian atas tabung reaksi dengan kuat.',
            'Tekan perlahan dasar tabung reaksi ke atas bantalan karet vorteks.',
            'Angkat tabung jika sudah tercampur rata (sekitar 3-5 detik).'
        ]
    },
    {
        id: 'ph-meter',
        name: 'pH Meter',
        icon: 'fa-solid fa-battery-half',
        function: 'Instrumen elektronik yang digunakan untuk mengukur derajat keasaman atau kebasaan (pH) dari suatu larutan cair.',
        usage: [
            'Kalibrasi alat menggunakan larutan buffer standar (umumnya pH 4.0, 7.0, dan 10.0).',
            'Bilas elektroda pH meter menggunakan akuades, lalu keringkan perlahan dengan tisu secara menepuk (jangan digosok).',
            'Celupkan elektroda ke dalam sampel larutan yang akan diukur.',
            'Tunggu hingga pembacaan angka pada layar stabil.',
            'Catat nilai pH, lalu bilas kembali elektroda dengan akuades sebelum disimpan dalam larutan penyimpan (KCL).'
        ]
    }
];

// --- Navigation Logic ---
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update buttons
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update sections
        const targetId = btn.getAttribute('data-target');
        if (targetId) {
            document.querySelectorAll('main > section').forEach(sec => sec.classList.remove('active-section'));
            document.getElementById(targetId).classList.add('active-section');
        }
    });
});

// --- Gallery & Modal Logic ---
const grid = document.getElementById('equipment-grid');
const modal = document.getElementById('equipment-modal');
const closeModal = document.querySelector('.close-modal');

// Populate Gallery
equipmentData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'equipment-card';
    card.innerHTML = `
        <i class="${item.icon} card-icon"></i>
        <h3>${item.name}</h3>
    `;
    card.addEventListener('click', () => openModal(item));
    grid.appendChild(card);
});

function openModal(item) {
    document.getElementById('modal-icon').className = `modal-icon ${item.icon}`;
    document.getElementById('modal-title').textContent = item.name;
    document.getElementById('modal-function').textContent = item.function;
    
    const usageList = document.getElementById('modal-usage');
    usageList.innerHTML = '';
    item.usage.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        usageList.appendChild(li);
    });

    modal.classList.add('active');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// --- Simulation Logic ---
let currentStep = 1;

// Elements
const simPipette = document.getElementById('sim-pipette');
const simBeaker = document.getElementById('sim-beaker');
const simErlenmeyer = document.getElementById('sim-erlenmeyer');
const simBunsen = document.getElementById('sim-bunsen');
const flaskLiquid = document.getElementById('flask-liquid');
const burnerFlame = document.getElementById('burner-flame');
const stepsUI = document.querySelectorAll('#sim-steps li');
const resetBtn = document.getElementById('reset-sim');
const zoneFlask = document.getElementById('zone-flask');
const zoneBurner = document.getElementById('zone-burner');

function updateStepsUI() {
    stepsUI.forEach((li, index) => {
        li.classList.remove('active-step', 'completed-step');
        if (index + 1 < currentStep) {
            li.classList.add('completed-step');
        } else if (index + 1 === currentStep) {
            li.classList.add('active-step');
        }
    });
}

// Step 1: Click Pipette to "draw liquid"
simPipette.addEventListener('click', () => {
    if (currentStep === 1) {
        simPipette.classList.add('selected');
        // Simulate drawing liquid
        setTimeout(() => {
            currentStep = 2;
            updateStepsUI();
            zoneFlask.classList.add('highlight');
        }, 500);
    }
});

// Step 2: Click Erlenmeyer to "dispense liquid"
simErlenmeyer.addEventListener('click', () => {
    if (currentStep === 2) {
        simPipette.classList.remove('selected');
        zoneFlask.classList.remove('highlight');
        
        // Fill liquid
        flaskLiquid.style.height = '30%';
        
        setTimeout(() => {
            currentStep = 3;
            updateStepsUI();
            zoneFlask.classList.add('highlight'); // highlight flask again to move it
        }, 1000);
    } 
    // Step 3: Move Erlenmeyer to Burner
    else if (currentStep === 3) {
        zoneFlask.classList.remove('highlight');
        // Visual hack: absolute position isn't used here, we just use transform
        const flaskRect = simErlenmeyer.getBoundingClientRect();
        const burnerRect = simBunsen.getBoundingClientRect();
        
        // Simple translation animation
        simErlenmeyer.style.position = 'absolute';
        simErlenmeyer.style.left = '50%'; // Reset to middle of burner zone
        simErlenmeyer.style.bottom = '80px'; // Sit right on top of the burner
        simErlenmeyer.style.transform = 'translateX(-50%)'; // Center precisely
        
        // Append it to burner zone for easier relative positioning
        zoneBurner.appendChild(simErlenmeyer);
        
        setTimeout(() => {
            currentStep = 4;
            updateStepsUI();
            zoneBurner.classList.add('highlight'); // Highlight burner to click
        }, 500);
    }
});

// Step 4: Click Bunsen Burner to turn on
simBunsen.addEventListener('click', () => {
    if (currentStep === 4) {
        zoneBurner.classList.remove('highlight');
        burnerFlame.classList.add('active');
        
        // Step 5: Wait for reaction
        setTimeout(() => {
            // Liquid changes color to indicate reaction (e.g. heating copper sulfate or benedicts)
            flaskLiquid.style.backgroundColor = '#f59e0b'; // Amber/Orange
            flaskLiquid.style.boxShadow = '0 0 15px #f59e0b';
            
            currentStep = 5;
            updateStepsUI();
            resetBtn.style.display = 'block';
        }, 2000);
    }
});

// Reset Simulation
resetBtn.addEventListener('click', () => {
    currentStep = 1;
    updateStepsUI();
    resetBtn.style.display = 'none';
    
    simPipette.classList.remove('selected');
    flaskLiquid.style.height = '0%';
    flaskLiquid.style.backgroundColor = '#3b82f6';
    flaskLiquid.style.boxShadow = 'none';
    burnerFlame.classList.remove('active');
    
    // Move flask back to original zone
    simErlenmeyer.style.position = 'relative';
    simErlenmeyer.style.left = 'auto';
    simErlenmeyer.style.bottom = 'auto';
    simErlenmeyer.style.transform = 'none';
    zoneFlask.appendChild(simErlenmeyer);
    
    zoneFlask.classList.remove('highlight');
    zoneBurner.classList.remove('highlight');
});

// --- QR Code Logic ---
const qrBtn = document.getElementById('show-qr-btn');
const qrModal = document.getElementById('qr-modal');
const closeQrModal = document.getElementById('close-qr-modal');
const qrContainer = document.getElementById('qrcode-container');
const qrUrlText = document.getElementById('qr-url-text');
let qrCodeInstance = null;

qrBtn.addEventListener('click', () => {
    const currentUrl = window.location.href;
    qrUrlText.textContent = currentUrl;
    
    // Clear previous QR code if exists
    qrContainer.innerHTML = '';
    
    // Generate new QR Code
    qrCodeInstance = new QRCode(qrContainer, {
        text: currentUrl,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
    
    qrModal.classList.add('active');
});

closeQrModal.addEventListener('click', () => {
    qrModal.classList.remove('active');
});

qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) {
        qrModal.classList.remove('active');
    }
});
