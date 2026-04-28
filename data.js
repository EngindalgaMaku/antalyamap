// Antalya İlçeleri ve Kategorileri
const antalyaDistricts = {
    'muratpasa': {
        name: 'Muratpaşa',
        coordinates: [36.8841, 30.6854],
        categories: {
            'gezilecek-yerler': [
                { name: 'Karaalioğlu Parkı', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.8853, 30.7080] },
                { name: 'Antalya Saat Kulesi', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.8841, 30.6854] },
                { name: 'Yivli Minare', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.8865, 30.6848] }
            ],
            'tarihi-yerler': [
                { name: 'Hadrian Kapısı', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.8849, 30.6842] },
                { name: 'Antalya Müzesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.8655, 30.6567] },
                { name: 'Kesik Minare', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.8867, 30.6849] }
            ],
            'mekanlar': [
                { name: 'Kaleiçi Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.8848, 30.6847] },
                { name: 'Mermerli Plajı', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.8842, 30.6839] }
            ],
            'kultürel-yerler': [
                { name: 'Antalya Kültür Merkezi', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.8891, 30.6852] }
            ],
            'meshur-yerler': [
                { name: 'Kaleiçi', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.8848, 30.6847] }
            ]
        }
    },
    'konyaalti': {
        name: 'Konyaaltı',
        coordinates: [36.8619, 30.6404],
        categories: {
            'gezilecek-yerler': [
                { name: 'Konyaaltı Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.8634, 30.6401] },
                { name: 'Aktur Park', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.8789, 30.6567] },
                { name: 'Antalya Akuarium', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.8765, 30.6456] }
            ],
            'tarihi-yerler': [
                { name: 'Atatürk Evi Müzesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.8789, 30.6543] }
            ],
            'mekanlar': [
                { name: 'Konyaaltı Sahil', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.8623, 30.6398] },
                { name: '5M Migros', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.8756, 30.6534] }
            ],
            'kultürel-yerler': [
                { name: 'Antalya Fuar Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.9023, 30.6789] }
            ],
            'meshur-yerler': [
                { name: 'Konyaaltı Sahili', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.8623, 30.6398] }
            ]
        }
    },
    'kepez': {
        name: 'Kepez',
        coordinates: [36.9056, 30.6326],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kepez Kent Ormanı', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.9123, 30.6234] },
                { name: 'Düden Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9456, 30.7123] }
            ],
            'tarihi-yerler': [
                { name: 'Kepez Antik Tiyatro', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.9234, 30.6456] }
            ],
            'mekanlar': [
                { name: 'Kepez Park', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.8987, 30.6345] }
            ],
            'kultürel-yerler': [
                { name: 'Kepez Kültür Merkezi', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.9078, 30.6312] }
            ],
            'meshur-yerler': [
                { name: 'Düden Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9456, 30.7123] }
            ]
        }
    },
    'serik': {
        name: 'Serik',
        coordinates: [36.8456, 31.1464],
        categories: {
            'gezilecek-yerler': [
                { name: 'Aspendos Tiyatrosu', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.9895, 31.1678] },
                { name: 'Köprülü Kanyon', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [37.1234, 31.2345] },
                { name: 'Zeytintaşı Mağarası', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9234, 31.1567] }
            ],
            'tarihi-yerler': [
                { name: 'Side Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.7674, 31.3789] },
                { name: 'Selge Antik Kenti', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [37.1234, 31.2345] }
            ],
            'mekanlar': [
                { name: 'Side Sahil', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.7678, 31.3789] }
            ],
            'kultürel-yerler': [
                { name: 'Side Müzesi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.7689, 31.3767] }
            ],
            'meshur-yerler': [
                { name: 'Aspendos', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.9895, 31.1678] }
            ]
        }
    },
    'manavgat': {
        name: 'Manavgat',
        coordinates: [36.7785, 31.4363],
        categories: {
            'gezilecek-yerler': [
                { name: 'Manavgat Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.8345, 31.4567] },
                { name: 'Side Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.7678, 31.3789] },
                { name: 'Titreyengöl', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.7890, 31.4567] }
            ],
            'tarihi-yerler': [
                { name: 'Side Apollon Tapınağı', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.7634, 31.3789] },
                { name: 'Manavgat Antik Tiyatro', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.8234, 31.4567] }
            ],
            'mekanlar': [
                { name: 'Side Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.7678, 31.3789] }
            ],
            'kultürel-yerler': [
                { name: 'Manavgat Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.7890, 31.4456] }
            ],
            'meshur-yerler': [
                { name: 'Manavgat Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.8345, 31.4567] }
            ]
        }
    },
    'alanya': {
        name: 'Alanya',
        coordinates: [36.5444, 31.9973],
        categories: {
            'gezilecek-yerler': [
                { name: 'Alanya Kalesi', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.5456, 31.9876] },
                { name: 'Kleopatra Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.5434, 31.9876] },
                { name: 'Damlataş Mağarası', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.5434, 31.9890] }
            ],
            'tarihi-yerler': [
                { name: 'Alanya Kızıl Kule', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.5456, 31.9876] },
                { name: 'Süleymaniye Camii', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.5456, 31.9876] }
            ],
            'mekanlar': [
                { name: 'Alanya Liman', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.5456, 31.9876] }
            ],
            'kultürel-yerler': [
                { name: 'Alanya Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.5456, 31.9876] }
            ],
            'meshur-yerler': [
                { name: 'Alanya Kalesi', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.5456, 31.9876] }
            ]
        }
    },
    'kumluca': {
        name: 'Kumluca',
        coordinates: [36.3528, 30.2856],
        categories: {
            'gezilecek-yerler': [
                { name: 'Olympos Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.3989, 30.4617] },
                { name: 'Çıralı Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.4234, 30.4567] },
                { name: 'Yanartaş', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.4456, 30.4789] },
                { name: 'Adrasan Plajı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.3123, 30.4234] }
            ],
            'tarihi-yerler': [
                { name: 'Phaselis Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.4678, 30.5234] },
                { name: 'Olympos Tiyatrosu', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.4012, 30.4623] }
            ],
            'mekanlar': [
                { name: 'Adrasan Plajı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.3123, 30.4234] },
                { name: 'Çıralı Köyü', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.4234, 30.4567] },
                { name: 'Olympos Koyu', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.3989, 30.4617] }
            ],
            'kultürel-yerler': [
                { name: 'Kumluca Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Yanartaş', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.4456, 30.4789] },
                { name: 'Çıralı Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.4234, 30.4567] }
            ]
        }
    },
    'finike': {
        name: 'Finike',
        coordinates: [36.3028, 30.1642],
        categories: {
            'gezilecek-yerler': [
                { name: 'Arykanda Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Finike Limanı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'Limyra Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'mekanlar': [
                { name: 'Finike Sahil', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'Finike Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Finike Portakal Bahçeleri', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' }
            ]
        }
    },
    'demre': {
        name: 'Demre',
        coordinates: [36.2478, 29.9892],
        categories: {
            'gezilecek-yerler': [
                { name: 'Myra Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.2567, 29.9876] },
                { name: 'St. Nicholas Kilisesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.2567, 29.9876] },
                { name: 'Andriake Antik Liman', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.2345, 29.9876] }
            ],
            'tarihi-yerler': [
                { name: 'Myra Kaya Mezarları', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.2567, 29.9876] },
                { name: 'Noel Baba Kilisesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.2567, 29.9876] }
            ],
            'mekanlar': [
                { name: 'Demre Sahil', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.2345, 29.9876] }
            ],
            'kultürel-yerler': [
                { name: 'Demre Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.2345, 29.9876] }
            ],
            'meshur-yerler': [
                { name: 'Noel Baba Müzesi', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.2567, 29.9876] }
            ]
        }
    },
    'kaş': {
        name: 'Kaş',
        coordinates: [36.1956, 29.6426],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kaş Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.1956, 29.6426] },
                { name: 'Kaputaş Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.1234, 29.6234] },
                { name: 'Kekova Adası', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.1876, 29.8234] }
            ],
            'tarihi-yerler': [
                { name: 'Antiphellos Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.1956, 29.6426] },
                { name: 'Kaş Tiyatrosu', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.1987, 29.6456] }
            ],
            'mekanlar': [
                { name: 'Kaş Liman', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.1956, 29.6426] }
            ],
            'kultürel-yerler': [
                { name: 'Kaş Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.1956, 29.6426] }
            ],
            'meshur-yerler': [
                { name: 'Kaputaş Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.1234, 29.6234] }
            ]
        }
    },
    'kemer': {
        name: 'Kemer',
        coordinates: [36.6036, 30.5614],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kemer Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.6036, 30.5614] },
                { name: 'Moonlight Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.6234, 30.5678] },
                { name: 'Tahtalı Dağı', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.4567, 30.5234] }
            ],
            'tarihi-yerler': [
                { name: 'Phaselis Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.4678, 30.5234] },
                { name: 'Olympos Yolu', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.4123, 30.4789] }
            ],
            'mekanlar': [
                { name: 'Kemer Marina', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.6036, 30.5614] }
            ],
            'kultürel-yerler': [
                { name: 'Kemer Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.6036, 30.5614] }
            ],
            'meshur-yerler': [
                { name: 'Kemer Sahil', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.6036, 30.5614] }
            ]
        }
    },
    'akseki': {
        name: 'Akseki',
        coordinates: [37.0864, 31.4217],
        categories: {
            'gezilecek-yerler': [
                { name: 'Akseki Evleri', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Eğirdir Gölü', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'Akseki Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'mekanlar': [
                { name: 'Akseki Merkez', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'Akseki Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Akseki Evleri', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' }
            ]
        }
    },
    'gündoğmuş': {
        name: 'Gündoğmuş',
        coordinates: [36.9356, 31.8217],
        categories: {
            'gezilecek-yerler': [
                { name: 'Gündoğmuş Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Alara Kalesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'Alara Han', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' }
            ],
            'mekanlar': [
                { name: 'Gündoğmuş Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'Gündoğmuş Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Alara Kalesi', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' }
            ]
        }
    },
    'ibradı': {
        name: 'İbradı',
        coordinates: [37.0956, 31.6217],
        categories: {
            'gezilecek-yerler': [
                { name: 'İbradı Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Altınbeşik Mağarası', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'İbradı Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'mekanlar': [
                { name: 'İbradı Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'İbradı Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Altınbeşik Mağarası', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800' }
            ]
        }
    },
    'elmalı': {
        name: 'Elmalı',
        coordinates: [36.7456, 29.9217],
        categories: {
            'gezilecek-yerler': [
                { name: 'Elmalı Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Saklıkent', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'Elmalı Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'mekanlar': [
                { name: 'Elmalı Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'Elmalı Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Elmalı Elması', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' }
            ]
        }
    },
    'korkuteli': {
        name: 'Korkuteli',
        coordinates: [37.0756, 30.1817],
        categories: {
            'gezilecek-yerler': [
                { name: 'Korkuteli Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' },
                { name: 'Korkuteli Yaylaları', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800' }
            ],
            'tarihi-yerler': [
                { name: 'Korkuteli Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800' }
            ],
            'mekanlar': [
                { name: 'Korkuteli Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800' }
            ],
            'kultürel-yerler': [
                { name: 'Korkuteli Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' }
            ],
            'meshur-yerler': [
                { name: 'Korkuteli Yaylaları', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800' }
            ]
        }
    },
    'aksu': {
        name: 'Aksu',
        coordinates: [36.9056, 30.7217],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kurşunlu Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9234, 30.6789] },
                { name: 'Aksu Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.9056, 30.7217] },
                { name: 'Düden Şelalesi Yukarı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.9123, 30.6876] }
            ],
            'tarihi-yerler': [
                { name: 'Aksu Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.9087, 30.7198] },
                { name: 'Aksu Han', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.9023, 30.7245] }
            ],
            'mekanlar': [
                { name: 'Aksu Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.9056, 30.7217] },
                { name: 'Aksu Park', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.9123, 30.7156] }
            ],
            'kultürel-yerler': [
                { name: 'Aksu Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.9078, 30.7189] }
            ],
            'meshur-yerler': [
                { name: 'Kurşunlu Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9234, 30.6789] }
            ]
        }
    },
    'dosemealti': {
        name: 'Döşemealtı',
        coordinates: [36.9456, 30.5817],
        categories: {
            'gezilecek-yerler': [
                { name: 'Döşemealtı Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.9456, 30.5817] },
                { name: 'Pınarbaşı Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9567, 30.5923] },
                { name: 'Döşemealtı Ormanı', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.9345, 30.5789] }
            ],
            'tarihi-yerler': [
                { name: 'Döşemealtı Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.9489, 30.5834] },
                { name: 'Selçuklu Köprüsü', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.9512, 30.5876] }
            ],
            'mekanlar': [
                { name: 'Döşemealtı Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.9456, 30.5817] },
                { name: 'Döşemealtı Park', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.9423, 30.5789] }
            ],
            'kultürel-yerler': [
                { name: 'Döşemealtı Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.9478, 30.5823] }
            ],
            'meshur-yerler': [
                { name: 'Pınarbaşı Şelalesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9567, 30.5923] }
            ]
        }
    },
    'gazipasa': {
        name: 'Gazipaşa',
        coordinates: [36.2456, 32.3017],
        categories: {
            'gezilecek-yerler': [
                { name: 'Gazipaşa Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.2456, 32.3017] },
                { name: 'Selinus Plajı', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.2345, 32.3123] },
                { name: 'Gazipaşa Merkez', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.2456, 32.3017] }
            ],
            'tarihi-yerler': [
                { name: 'Selinus Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.2345, 32.3123] },
                { name: 'Gazipaşa Kalesi', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.2389, 32.3067] }
            ],
            'mekanlar': [
                { name: 'Gazipaşa Liman', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.2423, 32.2989] },
                { name: 'Gazipaşa Çarşı', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.2456, 32.3017] }
            ],
            'kultürel-yerler': [
                { name: 'Gazipaşa Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.2478, 32.3034] }
            ],
            'meshur-yerler': [
                { name: 'Selinus Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.2345, 32.3123] }
            ]
        }
    },
    'akseki': {
        name: 'Akseki',
        coordinates: [37.3456, 31.4123],
        categories: {
            'gezilecek-yerler': [
                { name: 'Akseki Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [37.3456, 31.4123] },
                { name: 'Akseki Ormanları', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [37.3567, 31.4234] }
            ],
            'tarihi-yerler': [
                { name: 'Akseki Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [37.3489, 31.4156] }
            ],
            'mekanlar': [
                { name: 'Akseki Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [37.3456, 31.4123] }
            ],
            'kultürel-yerler': [
                { name: 'Akseki Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [37.3478, 31.4134] }
            ],
            'meshur-yerler': [
                { name: 'Akseki Yaylaları', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [37.3567, 31.4234] }
            ]
        }
    },
    'aksu': {
        name: 'Aksu',
        coordinates: [36.9234, 30.7123],
        categories: {
            'gezilecek-yerler': [
                { name: 'Aksu Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.9234, 30.7123] },
                { name: 'Aksu Nehri', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.9345, 30.7234] }
            ],
            'tarihi-yerler': [
                { name: 'Aksu Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.9267, 30.7156] }
            ],
            'mekanlar': [
                { name: 'Aksu Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.9234, 30.7123] }
            ],
            'kultürel-yerler': [
                { name: 'Aksu Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.9256, 30.7134] }
            ],
            'meshur-yerler': [
                { name: 'Aksu Nehri Kenarı', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.9345, 30.7234] }
            ]
        }
    },
    'demre': {
        name: 'Demre',
        coordinates: [36.2345, 29.9876],
        categories: {
            'gezilecek-yerler': [
                { name: 'Myra Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.2345, 29.9876] },
                { name: 'St. Nicholas Kilisesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.2456, 29.9987] },
                { name: 'Andriake Limanı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.2234, 29.9765] }
            ],
            'tarihi-yerler': [
                { name: 'Myra Kaya Mezarları', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.2345, 29.9876] },
                { name: 'St. Nicholas Müzesi', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.2456, 29.9987] }
            ],
            'mekanlar': [
                { name: 'Demre Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.2345, 29.9876] },
                { name: 'Demre Sahil', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.2234, 29.9765] }
            ],
            'kultürel-yerler': [
                { name: 'Demre Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.2367, 29.9898] }
            ],
            'meshur-yerler': [
                { name: 'Noel Baba Kilisesi', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.2456, 29.9987] }
            ]
        }
    },
        'finike': {
        name: 'Finike',
        coordinates: [36.3234, 30.1456],
        categories: {
            'gezilecek-yerler': [
                { name: 'Finike Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.3234, 30.1456] },
                { name: 'Finike Limanı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.3345, 30.1567] },
                { name: 'Arykanda Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.3123, 30.1345] }
            ],
            'tarihi-yerler': [
                { name: 'Finike Antik Tiyatro', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.3267, 30.1489] }
            ],
            'mekanlar': [
                { name: 'Finike Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.3234, 30.1456] },
                { name: 'Finike Sahil', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.3345, 30.1567] }
            ],
            'kultürel-yerler': [
                { name: 'Finike Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.3256, 30.1478] }
            ],
            'meshur-yerler': [
                { name: 'Finike Portakal Bahçeleri', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.3345, 30.1567] }
            ]
        }
    },
                'kemer': {
        name: 'Kemer',
        coordinates: [36.6012, 30.5634],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kemer Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.6012, 30.5634] },
                { name: 'Kemer Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.6123, 30.5745] },
                { name: 'Olimpos Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.5901, 30.5523] }
            ],
            'tarihi-yerler': [
                { name: 'Phaselis Antik Kenti', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.6045, 30.5667] },
                { name: 'Kemer Tiyatrosu', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [36.6034, 30.5656] }
            ],
            'mekanlar': [
                { name: 'Kemer Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.6012, 30.5634] },
                { name: 'Kemer Liman', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.6123, 30.5745] }
            ],
            'kultürel-yerler': [
                { name: 'Kemer Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.6034, 30.5656] }
            ],
            'meshur-yerler': [
                { name: 'Olimpos Çıralı Plajı', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.5901, 30.5523] }
            ]
        }
    },
    'korkuteli': {
        name: 'Korkuteli',
        coordinates: [37.0789, 30.1987],
        categories: {
            'gezilecek-yerler': [
                { name: 'Korkuteli Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [37.0789, 30.1987] },
                { name: 'Korkuteli Gölleri', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', coordinates: [37.0890, 30.2098] }
            ],
            'tarihi-yerler': [
                { name: 'Korkuteli Camii', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [37.0812, 30.2019] }
            ],
            'mekanlar': [
                { name: 'Korkuteli Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [37.0789, 30.1987] }
            ],
            'kultürel-yerler': [
                { name: 'Korkuteli Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [37.0801, 30.2008] }
            ],
            'meshur-yerler': [
                { name: 'Korkuteli Yaylaları', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [37.0890, 30.2098] }
            ]
        }
    },
    'kumluca': {
        name: 'Kumluca',
        coordinates: [36.4123, 30.0345],
        categories: {
            'gezilecek-yerler': [
                { name: 'Kumluca Merkez', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800', coordinates: [36.4123, 30.0345] },
                { name: 'Kumluca Plajı', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.4234, 30.0456] },
                { name: 'Rhodiapolis Antik Kenti', image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=800', coordinates: [36.4012, 30.0234] }
            ],
            'tarihi-yerler': [
                { name: 'Kumluca Antik Tiyatro', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', coordinates: [36.4156, 30.0378] }
            ],
            'mekanlar': [
                { name: 'Kumluca Çarşı', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', coordinates: [36.4123, 30.0345] },
                { name: 'Kumluca Sahil', image: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800', coordinates: [36.4234, 30.0456] }
            ],
            'kultürel-yerler': [
                { name: 'Kumluca Kültür Merkezi', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', coordinates: [36.4145, 30.0367] }
            ],
            'meshur-yerler': [
                { name: 'Kumluca Çam Ormanları', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800', coordinates: [36.4234, 30.0456] }
            ]
        }
    }
};
