// Global Değişkenler
let map;
let zoomControl;
let currentDistrict = null;
let currentCategory = null;
let markers = [];
let markerClusterGroup;
let isLoading = false;
let currentPlace = null; // Detayları gösterilen mekan

let categoryListenersBound = false;
let galleryRenderToken = 0;

function navigateWithLoading(url, pageName = null) {
    const loadingEl = document.getElementById('loading');
    const loadingText = loadingEl ? loadingEl.querySelector('p') : null;

    // Sayfa adına göre yükleme metnini belirle
    if (pageName && loadingText) {
        loadingText.textContent = `${pageName} yükleniyor...`;
    } else if (loadingText) {
        // Varsayılan metinler
        if (url.includes('home.html')) {
            loadingText.textContent = 'Anasayfa yükleniyor...';
        } else if (url.includes('hakkimizda.html')) {
            loadingText.textContent = 'Hakkında yükleniyor...';
        } else if (url.includes('index.html')) {
            loadingText.textContent = 'Harita yükleniyor...';
        } else {
            loadingText.textContent = 'Yükleniyor...';
        }
    }

    if (loadingEl) {
        loadingEl.classList.remove('hide');
    }

    setTimeout(() => {
        window.location.href = url;
    }, 200);
}

// Navigasyon Fonksiyonları
function goHome() {
    showMap();
    showNotification('Anasayfaya dönüldü!', 'success');
}

function showAbout() {
    showNotification('Antalya Harita v1.0 - Keşfetmek için tasarlandı!', 'info');
}

function showContact() {
    showNotification('İletişim: info@antalyaharita.com', 'info');
}

function showPrivacy() {
    showNotification('Gizlilik politikası sayfası yakında eklenecek!', 'info');
}

// Sayfa Yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.getElementById('loading').classList.add('hide');
        initializeMap();
        setupEventListeners();
        preloadCriticalAssets();
    }, 500); // Daha hızlı yükleme
});

// Bildirim göster
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // 3 saniye sonra kaldır
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Harita Başlatma
function initializeMap() {
    // Antalya sınırları - genişletilmiş alan
    const antalyaBounds = [
        [35.5, 29.0], // Güneybatı (Akdeniz'e doğru genişlet)
        [37.5, 33.0]  // Kuzeydoğu (Toros dağlarına doğru genişlet)
    ];

    // Leaflet haritasını oluştur - genişletilmiş gezinme alanı
    map = L.map('map', {
        center: [36.8841, 30.6854],
        zoom: 8,
        minZoom: 6, // Minimum zoom seviyesi - daha geniş alan görünsün
        maxZoom: 15, // Maximum zoom seviyesi - fazla büyümeyi engelle
        zoomControl: false, // Başlangıçta gizle
        attributionControl: false, // Başlangıçta gizle
        maxBounds: antalyaBounds, // Harita sınırları
        maxBoundsViscosity: 0.8 // Sınırları daha esnek yap
    });
    
    // Daha hızlı tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 15, // Harita maxZoom ile aynı olmalı
        updateWhenIdle: false, // Daha hızlı güncelleme
        updateWhenZooming: false,
        keepBuffer: 2,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Kontrolleri ekle
    zoomControl = L.control.zoom({ position: 'bottomright' }).addTo(map);
    
    // Marker cluster grubu oluştur
    markerClusterGroup = L.markerClusterGroup({
        chunkedLoading: true, // Daha hızlı yükleme
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: true,
        zoomToBoundsOnClick: true,
        maxClusterRadius: 50,
        iconCreateFunction: function(cluster) {
            return L.divIcon({
                html: `<div class="cluster-marker">${cluster.getChildCount()}</div>`,
                className: 'custom-cluster-icon',
                iconSize: [40, 40]
            });
        }
    });
    
    map.addLayer(markerClusterGroup);
    
    // Antalya ilçelerini haritaya ekle
    addDistrictMarkers();
    
    // Harita stilini özelleştir
    customizeMapStyle();
}

// Önerileri Yükleme
async function loadSuggestions(districtKey, districtName) {
    const suggestionContainer = document.getElementById(`suggestions-${districtKey}`);
    if (!suggestionContainer) return;
    
    // Doğrudan fallback öneriler göster
    const suggestions = [
        `${districtName} için popüler plajlar: Lara, Konyaaltı, Merkez`,
        `Tarihi yerler: Kaleiçi, Yivli Minare, Hadrian Kapısı`,
        `Doğa aktiviteleri: Düden Şelalesi, Köprülü Kanyon`,
        `Yeme içme mekanlar: Kaleiçi, Atatürk Caddesi`,
        `Alışveriş: MarkAntalya, Deepo Outlet`
    ];
    
    displaySuggestions(suggestionContainer, suggestions);
}

// Önerileri göster
function displaySuggestions(container, suggestions) {
    container.innerHTML = `
        <div class="suggestions-list">
            <div class="suggestions-header">
                <i class="fas fa-sparkles"></i>
                <span>Öneriler</span>
            </div>
            ${suggestions.map((suggestion, index) => `
                <div class="suggestion-item" style="animation-delay: ${index * 80}ms">
                    <span class="suggestion-number">${index + 1}</span>
                    <div class="suggestion-content">
                        <span class="suggestion-title">${suggestion.title}</span>
                        <span class="suggestion-desc">${suggestion.description}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Fallback öneriler
function getFallbackSuggestions(districtName) {
    const fallbackMap = {
        'Muratpaşa': [
            { title: '🏛️ Tarihi Kaleiçi', description: 'Antik dönemden kalma sokaklar' },
            { title: '🌊 Mermerli Plaj', description: 'Sakin ve huzurlu deniz' },
            { title: '🍊 Portakal Bahçeleri', description: 'Taze meyve ve doğa' },
            { title: '🏛️ Hadrian Kapısı', description: 'Roma döneminden kalıntı' },
            { title: '🍽 Yivli Minare', description: 'Selçuklu mimari harikası' }
        ],
        'Konyaaltı': [
            { title: '🏖️ Konyaaltı Plaj', description: 'Mavi bayraklı sahiller' },
            { title: '🐠 Antalya Akvaryum', description: 'Tropik deniz canlıları' },
            { title: '🌅 Gün Batımı Manzarası', description: 'Unutulmaz akşam güzelliği' },
            { title: '🎯 Atatürk Evi', description: 'Kurtuluş savaşımızın merkezi' },
            { title: '🌊 Lara Plajları', description: 'Lüks oteller ve plajlar' }
        ],
        'Kepez': [
            { title: '🎯 Düden Şelalesi', description: 'Doğanın gücü ve güzellüğü' },
            { title: '🏞️ Kepez Park', description: 'Aile piknik alanı' },
            { title: '🚡 Teleferik', description: 'Şehrin kuş bakışı' },
            { title: '🌊 Konyaaltı Sahili', description: 'Sahil yürüyüş yolu' },
            { title: '🏛️ Antalya Müzesi', description: 'Bölge tarihi ve kültürü' }
        ],
        'Aksu': [
            { title: '🏺 Perge Antik Kent', description: 'Roma tiyatrosu ve kalıntılar' },
            { title: '🌿 Kurşunlu Şelale', description: 'Doğanın saklı cenneti' },
            { title: '� Side Antik Kent', description: 'Tarihi liman kenti' },
            { title: '🏺 Aspendos Tiyatro', description: 'Dünyanın en iyi korunmuş tiyatrosu' },
            { title: '🌊 Köprülü Kanyon', description: 'Macera ve doğa sporları' }
        ],
        'Döşemealtı': [
            { title: '🏔️ Saklıkent', description: 'Yaz kış turizm merkezi' },
            { title: '🏊 Karst Kaynakları', description: 'Berrak ve soğuk sular' },
            { title: '⛰️ Tahtalı Dağ', description: 'Deniz ve dağ manzarası' },
            { title: '🌿 Zeytin Bahçeleri', description: 'Organik zeytin üretimi' },
            { title: '🏔️ Beydağları', description: 'Doğa yürüyüş parkurları' }
        ],
        'Serik': [
            { title: '🏛️ Aspendos Tiyatro', description: '15.000 kişilik antik tiyatro' },
            { title: '🌊 Köprülü Kanyon', description: 'Macera sporları merkezi' },
            { title: '🏺 Side Antik Kent', description: 'Tarihi liman ve sokaklar' },
            { title: '🌿 Titreyen Göl', description: 'Doğal güzellik alanı' },
            { title: '🏖️ Boğazkent Plaj', description: 'Sakin ve temiz plaj' }
        ],
        'Manavgat': [
            { title: '🌊 Manavgat Şelalesi', description: 'Bölgenin en büyük şelalesi' },
            { title: '🏺 Side Limanı', description: 'Tarihi liman ve tekne turları' },
            { title: '🌿 Titreyen Göl', description: 'Kano ve doğa aktiviteleri' },
            { title: '🏖️ Sorgun Plaj', description: 'Sakin ve doğal plaj' },
            { title: '🍊 Portakal Bahçeleri', description: 'Taze meyve ve reçeller' }
        ],
        'Alanya': [
            { title: '🏰 Alanya Kalesi', description: 'Selçuklu döneminden kale' },
            { title: '🏖️ Kleopatra Plaj', description: 'Efsanevi tarihi plaj' },
            { title: '🚡 Damlataş Mağarası', description: 'Damlataşlı mağara sistemi' },
            { title: '🚢 Alanya Limanı', description: 'Tekne turları ve balık restoranları' },
            { title: '🏖️ İncekum Plaj', description: 'Kum ve güneş cenneti' }
        ],
        'Kumluca': [
            { title: '🏺 Olympos Antik Kent', description: 'Mitolojik tarihi kalıntılar' },
            { title: '🔥 Yanartaş', description: 'Doğal ve sonsuz ateş' },
            { title: '🌊 Çıralı Plaj', description: ' caretta caretta yumurtlama alanı' },
            { title: '🏺 Phaselis Antik Kent', description: 'Deniz kenarı tarihi kent' },
            { title: '🌲 Adrasan Koyu', description: 'Saklı koy ve plaj' }
        ],
        'Kemer': [
            { title: '🏔️ Tahtalı Dağ', description: 'Denizden dağa teleferik' },
            { title: '🌊 Phaselis Antik Kent', description: 'Tarihi liman ve amfi tiyatro' },
            { title: '🚡 Olympos Teleferik', description: 'Dağ ve deniz manzarası' },
            { title: '🏖️ Kemer Plaj', description: 'Mavi bayraklı sahiller' },
            { title: '🌿 Göynük Kanyon', description: 'Doğa yürüyüş ve macera' }
        ],
        'Elmalı': [
            { title: '🏔️ Saklıkent Kayak', description: "Türkiye'nin en güneyi kayak merkezi" },
            { title: '🍎 Elmalı Elması', description: 'Meşhur yerel elması çeşitleri' },
            { title: '🌲 Sedir Ormanları', description: 'Bin yıllık sedir ağaçları' },
            { title: '🏔️ Altınbeşik Dağ', description: 'Doğa sporları ve kamp' },
            { title: '🍊 Elmalı Portakalı', description: 'Kaliteli ve aromatik meyveler' }
        ],
        'İbradı': [
            { title: '🏔️ Altınbeşik Dağ', description: 'Bolkar Dağları zirvesi' },
            { title: '🌲 Sedir Ormanları', description: 'Dünyanın en yaşlı sedirleri' },
            { title: '⛰️ Kadıncık Yaylası', description: 'Yayla turizmi ve doğa' },
            { title: '🏔️ Çığlıkara Yaylası', description: 'Geleneksel yayla yaşamı' },
            { title: '🌲 Üçoluk Yaylası', description: 'Yayla festivalleri ve kültür' }
        ],
        'Gündoğmuş': [
            { title: '🏔️ Gündoğmuş Dağ', description: 'Dağcılık ve trekking rotaları' },
            { title: '🌲 Doğa Yürüyüşü', description: 'Farklı zorluk seviyeleri' },
            { title: '🏺 Antik Yerleşim', description: 'Tarihi yerleşim kalıntıları' },
            { title: '🌿 Köyçayırı', description: 'Köy yaşamı ve doğal yaşam' },
            { title: '🏔️ Dipsiz Göl', description: 'Yüksek rakımdaki göl' }
        ],
        'Kaş': [
            { title: '🏺 Antiphellos', description: 'Likya uygarlığından kalıntılar' },
            { title: '🌊 Kaş Plajları', description: 'Berrak sular ve saklı koylar' },
            { title: '🚢 Meis Adası', description: 'Yunan adası manzarası' },
            { title: '🏺 Patara Antik Kent', description: 'Likya birliği başkenti' },
            { title: '🌊 Kaputaş Plaj', description: 'Sakin ve doğal güzellik' }
        ],
        'Demre': [
            { title: '🏺 Myra Antik Kent', description: 'Likya kaya mezarları' },
            { title: '🎅 Noel Baba Kilisesi', description: "Aziz Nicholas'ın doğum yeri" },
            { title: '🏛️ St. Nicholas Müzesi', description: 'Noel Baba tarihi ve eserleri' },
            { title: '🏺 Andriake Limanı', description: 'Tarihi liman kalıntıları' },
            { title: '🌊 Demre Çayı', description: 'Doğal ve serin sular' }
        ],
        'Kale': [
            { title: '🏺 Simena Antik Kent', description: 'Deniz içinde kale kalıntıları' },
            { title: '🌊 Kale Koyu', description: 'Saklı ve sakin koy' },
            { title: '🚡 Kekova Adası', description: 'Batık şehir ve dalış' },
            { title: '🏺 Theimussa Antik Kent', description: 'Tarihi kale ve yerleşim' },
            { title: '🌊 Üçağız Plaj', description: 'Üç koyun birleştiği yer' }
        ],
        'Finike': [
            { title: '🏺 Arykanda Antik Kent', description: 'Likya döneminden kalıntılar' },
            { title: '🌊 Finike Limanı', description: 'Balıkçı limanı ve taze deniz ürünleri' },
            { title: '🌿 Portakal Bahçeleri', description: 'Organik tarım ve doğal yaşam' },
            { title: '🏺 Gagae Antik Kent', description: 'Tarihi yerleşim alanı' },
            { title: '🌊 Sahil Koyu', description: 'Sakin ve huzurlu deniz' }
        ]
    };
    
    return fallbackMap[districtName] || [
        { title: '🏛️ Tarihi Yerler', description: 'Bölgenin zengin tarihi' },
        { title: '🌊 Doğal Güzellikler', description: 'Saklı koylar ve plajlar' },
        { title: '🍊 Yerel Lezzetler', description: 'Özel yöresel ürünler' },
        { title: '🏞️ Park ve Bahçeler', description: 'Yeşil alanlar ve dinlenme' },
        { title: '🎅 Kültürel Etkinlikler', description: 'Yerel festivaller ve kutlamalar' }
    ];
}

// İlçe İşaretleyicilerini Ekle
function addDistrictMarkers() {
    Object.keys(antalyaDistricts).forEach(key => {
        const district = antalyaDistricts[key];
        
        // Modern ve şık ikon oluştur
        const modernIcon = L.divIcon({
            html: `
                <div class="modern-marker" data-district="${key}">
                    <div class="marker-pulse"></div>
                    <div class="marker-body">
                        <div class="marker-icon">
                            <i class="fas fa-location-dot"></i>
                        </div>
                        <div class="marker-label">${district.name}</div>
                    </div>
                </div>
            `,
            className: 'leaflet-div-icon modern-marker-container',
            iconSize: [120, 60],
            iconAnchor: [60, 60],
            popupAnchor: [0, -60]
        });
        
        // İşaretleyiciyi oluştur
        const marker = L.marker(district.coordinates, { icon: modernIcon });
        
        // Popup içeriği - Yapay zeka önerileri ile
        const popupContent = `
            <div class="modern-popup">
                <div class="popup-header">
                    <h3>${district.name}</h3>
                    <div class="popup-district-info">
                        <i class="fas fa-map-pin"></i>
                        <span>Antalya</span>
                    </div>
                </div>
                <div class="popup-content">
                    <div class="suggestions" id="suggestions-${key}">
                        <div class="suggestion-loading">
                            <i class="fas fa-sparkles fa-spin"></i>
                            <span>Öneriler hazırlanıyor...</span>
                        </div>
                    </div>
                    <button onclick="selectDistrict('${key}')" class="explore-btn">
                        <i class="fas fa-compass"></i>
                        <span>Keşfet</span>
                    </button>
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent, {
            maxWidth: 250,
            className: 'custom-popup'
        });
        
        // Popup açıldığında önerileri yükle
        marker.on('popupopen', async () => {
            await loadSuggestions(key, district.name);
        });
        
        // Tıklandığında ilçeyi seç
        marker.on('click', function(e) { 
            // Popup'ı kapat
            this.closePopup();
            selectDistrict(key);
        });
        
        // Hover efektleri
        marker.on('mouseover', function() {
            const container = this.getElement();
            if (container) {
                container.classList.add('hover');
            }
        });
        
        marker.on('mouseout', function() {
            const container = this.getElement();
            if (container) {
                container.classList.remove('hover');
            }
        });
        
        markers.push(marker);
        markerClusterGroup.addLayer(marker);
    });
}

// Harita Stilini Özelleştir
function customizeMapStyle() {
    // Harita kontrollerini özelleştir
    if (zoomControl && typeof zoomControl.setPosition === 'function') {
        zoomControl.setPosition('bottomright');
    } else if (map && map.zoomControl && typeof map.zoomControl.setPosition === 'function') {
        map.zoomControl.setPosition('bottomright');
    }
    
    // Özel CSS stilleri ekle
    const style = document.createElement('style');
    style.textContent = `
        .custom-marker {
            text-align: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            transition: all 0.3s ease;
        }
        
        .custom-marker.hover {
            transform: scale(1.1);
        }

        .custom-marker .marker-icon {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            width: 30px;
            height: 30px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            margin: 0 auto 5px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        }
        
        .custom-marker .marker-icon i {
            transform: rotate(45deg);
            color: white;
            font-size: 14px;
        }

        .custom-marker .marker-label {
            background: rgba(255, 255, 255, 0.95);
            padding: 4px 8px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
            color: #333;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
            white-space: nowrap;
        }
        
        .popup-content {
            text-align: center;
            padding: 10px;
            min-width: 150px;
        }
        
        .popup-content h3 {
            margin: 0 0 10px 0;
            color: #667eea;
            font-size: 16px;
        }
        
        .popup-content p {
            margin: 0 0 10px 0;
            color: #666;
            font-size: 14px;
        }
        
        .explore-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s ease;
        }
        
        .explore-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 10px rgba(102, 126, 234, 0.4);
        }
        
        .leaflet-popup-content-wrapper {
            border-radius: 15px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        }
        
        .leaflet-popup-content {
            margin: 0;
        }
    `;
    document.head.appendChild(style);
}

// Olay Dinleyicilerini Ayarla
function setupEventListeners() {
    // Kategori kartları için tık olayları (dinamik)
    setupCategoryListeners();
    
    // ESC tuşu ile modal kapatma
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDetailModal();
        }
    });
    
    // Modal dışına tıklayınca kapatma
    document.getElementById('detail-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeDetailModal();
        }
    });
}

// Kategori dinleyicilerini ayarla
function setupCategoryListeners() {
    if (categoryListenersBound) return;

    const grid = document.querySelector('.categories-grid');
    if (!grid) return;

    grid.addEventListener('click', function(e) {
        const card = e.target.closest('.category-card');
        if (!card) return;
        const category = card.dataset.category;
        console.log('Category clicked:', category); // Debug
        selectCategory(category);
    });

    categoryListenersBound = true;
}

// İlçe Seç
function selectDistrict(districtKey) {
    currentDistrict = districtKey;
    const district = antalyaDistricts[districtKey];
    
    // İlçe adını güncelle
    document.getElementById('district-name').textContent = district.name;
    
    // Kategori ekranına geç
    showScreen('category-screen');
    
    // Haritayı ilçeye yakınlaştır
    map.flyTo(district.coordinates, 10, {
        duration: 2
    });
}

// Kategori Seç
function selectCategory(category) {
    currentCategory = category;
    
    console.log('selectCategory called with:', category); // Debug
    console.log('currentDistrict:', currentDistrict); // Debug
    
    if (!currentDistrict) {
        console.error('No district selected'); // Debug
        return;
    }
    
    const district = antalyaDistricts[currentDistrict];
    console.log('District data:', district); // Debug
    console.log('Categories:', district.categories); // Debug
    
    const places = district.categories[category] || [];
    console.log('Places found:', places); // Debug
    
    // Galeri başlığını güncelle
    const categoryNames = {
        'gezilecek-yerler': 'Gezilecek Yerler',
        'tarihi-yerler': 'Tarihi Yerler',
        'mekanlar': 'Mekanlar',
        'kultürel-yerler': 'Kültürel Yerler',
        'meshur-yerler': 'Meşhur Yerler'
    };
    
    document.getElementById('gallery-title').textContent = 
        `${district.name} - ${categoryNames[category]}`;
    
    // Galeriye yerleri yükle
    loadGallery(places);
    
    // Galeri ekranına geç
    showScreen('gallery-screen');
}

// Galeri Yükle
async function loadGallery(places) {
    const myToken = ++galleryRenderToken;
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = '';
    
    if (places.length === 0) {
        galleryGrid.innerHTML = `
            <div class="no-places">
                <i class="fas fa-info-circle"></i>
                <p>Bu kategoride henüz yer bulunmamaktadır.</p>
            </div>
        `;
        return;
    }
    
    // Loading göster
    showLoadingInGallery();

    if (myToken !== galleryRenderToken) {
        return;
    }
    
    // Duplicate kontrolü - ULTRA GÜÇLÜ FİLTRELEME
    const uniquePlaces = [];
    const seenPlaces = new Set();
    const seenNames = new Set();
    const seenCoordinates = new Set(); // Koordinat bazlı kontrol
    
    console.log(`Processing ${places.length} places for ${currentDistrict}/${currentCategory}`);
    
    places.forEach((place, index) => {
        const placeKey = `${currentDistrict}_${currentCategory}_${place.name.toLowerCase().trim()}`;
        const normalizedName = place.name.toLowerCase().trim();
        const coordKey = place.coordinates ? `${place.coordinates[0]},${place.coordinates[1]}` : null;
        
        // ÜÇ KATMANLI KONTROL
        const isDuplicate = seenPlaces.has(placeKey) || 
                           seenNames.has(normalizedName) || 
                           (coordKey && seenCoordinates.has(coordKey));
        
        if (!isDuplicate) {
            seenPlaces.add(placeKey);
            seenNames.add(normalizedName);
            if (coordKey) seenCoordinates.add(coordKey);
            
            uniquePlaces.push({
                ...place,
                uniqueId: `${Date.now()}_${index}`, // Benzersiz ID
                processedAt: new Date().toISOString()
            });
            
            console.log(`✅ Added: ${place.name} (${index})`);
        } else {
            console.log(`🚫 Duplicate filtered: ${place.name} (${index})`);
        }
    });
    
    console.log(`📊 FINAL: Original=${places.length}, Unique=${uniquePlaces.length}`);
    
    // Eğer unique places boşsa veya 1'den azsa, hata mesajı göster ve çık
    if (uniquePlaces.length === 0) {
        galleryGrid.innerHTML = `
            <div class="no-places">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Bu kategoride gösterilecek benzersiz yer bulunamadı.</p>
                <small>Orijinal yer sayısı: ${places.length}</small>
            </div>
        `;
        hideLoadingInGallery();
        return;
    }
    
    const enrichedPlaces = await Promise.all(
        uniquePlaces.map(async (place) => {
            return {
                name: place.name,
                image: place.image,
                coordinates: place.coordinates || null,
                history: `${place.name} hakkında bilgi yükleniyor...`,
                location: `${currentDistrict}, Antalya`,
                hours: 'Her gün 09:00 - 18:00',
                info: 'Detaylı bilgiler yükleniyor...',
                images: [place.image],
                district: currentDistrict,
                category: currentCategory,
                uniqueId: place.uniqueId,
                source: 'fallback'
            };
        })
    );

    if (myToken !== galleryRenderToken) {
        return;
    }
    
    console.log(`📊 GPT Processing complete: ${enrichedPlaces.length} places`);
    
    // Galeriye yerleri yükle
    enrichedPlaces.forEach((place, index) => {
        if (myToken !== galleryRenderToken) {
            return;
        }
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.style.animationDelay = `${index * 0.1}s`;
        
        // İlk resmi kullan
        const imageUrl = place.images && place.images.length > 0 
            ? place.images[0].url 
            : place.image;
        
        galleryItem.innerHTML = `
            <div class="image-container">
                <img src="${imageUrl}" alt="${place.name}" loading="lazy">
                <div class="image-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
            <div class="gallery-item-info">
                <h3>${place.name}</h3>
                <p>${(place.info || '').substring(0, 100)}...</p>
                <div class="place-meta">
                    <span class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        ${place.location || 'Antalya'}
                    </span>
                    <span class="meta-item">
                        <i class="fas fa-clock"></i>
                        ${place.hours || 'Her gün'}
                    </span>
                </div>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => showPlaceDetail(place));
        galleryGrid.appendChild(galleryItem);
    });
    
    if (myToken !== galleryRenderToken) {
        return;
    }
    hideLoadingInGallery();
}

// Galeri için loading göster
function showLoadingInGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = `
        <div class="gallery-loading">
            <div class="loading-spinner">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Yerler yükleniyor...</p>
            </div>
        </div>
    `;
}

// Galeri loading gizle
function hideLoadingInGallery() {
    const loading = document.querySelector('.gallery-loading');
    if (loading) {
        loading.remove();
    }
}

// Yer Detayını Göster
function showPlaceDetail(place) {
    // Global mekan değişkenini ayarla
    currentPlace = place;
    
    console.log(`Showing details for: ${place.name} (source: ${place.source || 'unknown'})`);
    
    const imageUrl = place.images && place.images.length > 0 
        ? place.images[0].url 
        : place.image;
    
    document.getElementById('detail-image').src = imageUrl;
    document.getElementById('detail-title').textContent = place.name;
    document.getElementById('detail-history').textContent = place.history || 'Tarihi bilgiler yükleniyor...';
    document.getElementById('detail-location').textContent = place.location || 'Antalya';
    document.getElementById('detail-hours').textContent = place.hours || 'Her gün 09:00 - 18:00';
    document.getElementById('detail-info').textContent = place.info || 'Detaylı bilgiler yükleniyor...';
    
    // Modal'ı göster
    const modal = document.getElementById('detail-modal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Google Haritalar Yol Tarifi
function getDirections() {
    if (!currentPlace) {
        showNotification('Mekan bilgisi bulunamadı!', 'error');
        return;
    }

    const districtKey = currentPlace.district || currentDistrict;
    const districtName = (districtKey && antalyaDistricts[districtKey]) ? antalyaDistricts[districtKey].name : null;

    let destination = null;
    let debugInfo = `${currentPlace.name}`;

    if (
        Array.isArray(currentPlace.coordinates) &&
        currentPlace.coordinates.length === 2 &&
        Number.isFinite(currentPlace.coordinates[0]) &&
        Number.isFinite(currentPlace.coordinates[1])
    ) {
        destination = `${currentPlace.coordinates[0]},${currentPlace.coordinates[1]}`;
        debugInfo += ` (Koordinat: ${currentPlace.coordinates[0]}, ${currentPlace.coordinates[1]})`;
        console.log('✅ Tarif için koordinat kullanılıyor:', debugInfo);
    } else {
        // Eğer koordinat yoksa metinsel arama kullan
        destination = districtName
            ? `${currentPlace.name}, ${districtName}, Antalya`
            : `${currentPlace.name}, Antalya`;
        destination = encodeURIComponent(destination);
        debugInfo += ` (Metin arama: ${destination})`;
        console.log('⚠️ Koordinat yok, metin arama kullanılıyor:', debugInfo);
    }

    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(directionsUrl, '_blank');
}

// Google Haritalarda Aç
function openInMaps() {
    if (!currentPlace) {
        showNotification('Mekan bilgisi bulunamadı!', 'error');
        return;
    }

    const districtKey = currentPlace.district || currentDistrict;
    const districtName = (districtKey && antalyaDistricts[districtKey]) ? antalyaDistricts[districtKey].name : null;

    let query = null;
    let debugInfo = `${currentPlace.name}`;

    if (
        Array.isArray(currentPlace.coordinates) &&
        currentPlace.coordinates.length === 2 &&
        Number.isFinite(currentPlace.coordinates[0]) &&
        Number.isFinite(currentPlace.coordinates[1])
    ) {
        query = `${currentPlace.coordinates[0]},${currentPlace.coordinates[1]}`;
        debugInfo += ` (Koordinat: ${currentPlace.coordinates[0]}, ${currentPlace.coordinates[1]})`;
        console.log('✅ Harita için koordinat kullanılıyor:', debugInfo);
    } else {
        query = districtName
            ? `${currentPlace.name}, ${districtName}, Antalya`
            : `${currentPlace.name}, Antalya`;
        query = encodeURIComponent(query);
        debugInfo += ` (Metin arama: ${query})`;
        console.log('⚠️ Koordinat yok, metin arama kullanılıyor:', debugInfo);
    }

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(mapsUrl, '_blank');
}

// Kritik varlıkları önceden yükle
function preloadCriticalAssets() {
    // Önemli fontları önceden yükle
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
    
    // Harita tile'larını önceden yükle
    setTimeout(() => {
        if (map) {
            map.invalidateSize();
        }
    }, 100);
}

// Detay Modal'ını Kapat
function closeDetailModal() {
    const modal = document.getElementById('detail-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Ekran Değiştir
function showScreen(screenId) {
    // Tüm ekranları gizle
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // İstenen ekranı göster
    document.getElementById(screenId).classList.add('active');
    
    // Kategori ekranı gösterildiyse listener'ları yeniden ayarla
    if (screenId === 'category-screen') {
        setTimeout(() => {
            setupCategoryListeners();
        }, 100);
    }
}

// Haritaya Dön
function showMap() {
    showScreen('map-container');
    currentDistrict = null;
    currentCategory = null;
    
    // Haritayı Antalya merkezine yakınlaştır
    map.flyTo([36.8841, 30.6854], 8, {
        duration: 1.5
    });
}

// Kategorilere Dön
function showCategories() {
    showScreen('category-screen');
    currentCategory = null;
}

// Touch Destekleri
function addTouchSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Sola kaydırma - sonraki ekran
                if (currentDistrict && !currentCategory) {
                    // Kategori ekranındayken galeriye geç
                    const firstCategory = document.querySelector('.category-card');
                    if (firstCategory) {
                        firstCategory.click();
                    }
                }
            } else {
                // Sağa kaydırma - önceki ekran
                if (currentCategory) {
                    showCategories();
                } else if (currentDistrict) {
                    showMap();
                }
            }
        }
    }
}

// Performans Optimizasyonları
function optimizePerformance() {
    // Resimlerin geç yüklenmesi
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    // Intersection Observer ile resim yükleme
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Hata Yönetimi
function handleErrors() {
    window.addEventListener('error', function(e) {
        // Sadece kritik hataları göster, UI hatalarını sessize al
        if (e.error && e.error.message && 
            !e.error.message.includes('ResizeObserver') && 
            !e.error.message.includes('leaflet') &&
            !e.error.message.includes('marker') &&
            !e.error.message.includes('map')) {
            console.error('Bir hata oluştu:', e.error);
            // Kullanıcıya sadece kritik hataları göster
            showError('Bir sorun oluştu. Lütfen sayfayı yenileyin.');
        }
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        // Promise hatalarını sessize al
        console.error('İşlenmeyen Promise hatası:', e.reason);
    });
}

// Hata Mesajı Göster
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <p>${message}</p>
        <button onclick="this.parentElement.remove()">Kapat</button>
    `;
    
    document.body.appendChild(errorDiv);
    
    // 5 saniye sonra otomatik kapat
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// Başlatma fonksiyonları
document.addEventListener('DOMContentLoaded', function() {
    addTouchSupport();
    optimizePerformance();
    handleErrors();
});

// CSS ekle (hata mesajları ve harita butonları için)
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .error-message {
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4757;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(255, 71, 87, 0.3);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    }
    
    .error-message i {
        margin-right: 10px;
        font-size: 18px;
    }
    
    .error-message p {
        margin: 5px 0;
        font-size: 14px;
    }
    
    .error-message button {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        padding: 5px 10px;
        border-radius: 5px;
        cursor: pointer;
        margin-top: 10px;
        font-size: 12px;
    }
    
    .error-message button:hover {
        background: rgba(255, 255, 255, 0.3);
    }
    
    .map-actions {
        display: flex;
        gap: 10px;
        margin-top: 10px;
        flex-wrap: wrap;
    }
    
    .directions-btn, .maps-btn {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
    }
    
    .directions-btn:hover, .maps-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }
    
    .directions-btn {
        background: linear-gradient(135deg, #00b894 0%, #00cec9 100%);
    }
    
    .maps-btn {
        background: linear-gradient(135deg, #e17055 0%, #fdcb6e 100%);
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .no-places {
        text-align: center;
        padding: 40px;
        color: #666;
        grid-column: 1 / -1;
    }
    
    .no-places i {
        font-size: 48px;
        color: #ddd;
        margin-bottom: 15px;
    }
    
    .no-places p {
        font-size: 16px;
    }
    
    img.loaded {
        animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(errorStyles);
