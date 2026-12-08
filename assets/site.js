// Smooth scroll function
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({behavior: 'smooth'});
        }

        // The chat is an optional feature. Load its code and styles only when
        // a visitor asks to use it so the landing page stays lightweight.
        function loadAIChat() {
            if (window.__biopackAIReady) return Promise.resolve();
            if (window.__biopackAILoading) return window.__biopackAILoading;

            window.__biopackAILoading = new Promise((resolve, reject) => {
                const style = document.createElement('link');
                style.rel = 'stylesheet';
                style.href = 'assets/ai-chat.css?v=54af586';
                document.head.appendChild(style);

                const script = document.createElement('script');
                script.src = 'assets/ai-chat.js';
                script.async = true;
                script.onload = resolve;
                script.onerror = reject;
                document.body.appendChild(script);
            });

            return window.__biopackAILoading;
        }

        function updateAIChatLanguage() {
            if (typeof window.aiRenderWelcome === 'function') window.aiRenderWelcome();
            if (typeof window.aiRenderSuggestions === 'function') window.aiRenderSuggestions();
        }

        // Translations
        const translations = {
            sq: {
                'site-title': 'BioPackKos | Qese Plastike të Kompostueshme',
                'nav-home': 'Faqja Kryesore',
                'nav-about': 'Rreth Nesh',
                'nav-products': 'Katalogu',
                'nav-catalog': 'Kataloget',
                'nav-services': 'Shërbimet',
                'nav-machines': 'Makineritë Tona',
                'nav-contact': 'Kontakt',
                'hero-title': 'Qese plastike të kompostueshme',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description': 'BioPack KOS prodhon qese kompostueshme me cilësi të lartë, të certifikuara OK compost INDUSTRIAL nga TÜV AUSTRIA, në përputhje me EN 13432.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'I certifikuar nga TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Qese kompostueshme të certifikuara',
                'certification-details': 'Nr. i certifikatës TA10045',
                'hero-button': 'Eksploro Katalogun',
                'stats-title': 'Statistikat Tona',
                'stats-subtitle': 'Rezultatet e punës sonë në shifra',
                'stat-trees': 'Pema të shpëtuara në vit',
                'stat-clients': 'Klientë të kënaqur',
                'stat-production': 'Qese të prodhuara çditë',
                'stat-countries': 'Vende ku eksportojmë',
                'about-title': 'Rreth Kompanisë Sonë',
                'about-subtitle': 'BioPackKos është pionier në prodhimin e qeseve biodegradueshme në Kosovo, me fokus në qëndrueshmërinë dhe mbrojtjen e mjedisit.',
                'why-choose-title': 'Pse të na zgjidhni ne?',
                'why-choose-desc': 'BioPackKos është themeluar me një mision të qartë: të ofrojë zgjidhje paketimi miqësore me mjedisin, duke reduktuar ndikimin negativ në planet. Produktet tona janë:',
                'feature-1': '100% të biodegradueshme',
                'feature-2': 'Cilësi të garantuar europiane',
                'feature-3': 'Të prodhuara me materiale të ripërtyeshme',
                'feature-4': 'Me çmim konkurrues',
                'about-factory': 'Me objektin tonë modern të prodhimit në Kosovë, ne specializojmë në prodhimin e qeseve kompostueshme të tipit T-shirt për supermarketet, dyqanet e shitjes në pakicë dhe distributoret me shumicë. Ne ofrojmë madhësi dhe trashësi të ndryshme të qeseve për të plotësuar nevojat e klientëve tanë.',
                'products-title': 'Produktet Tona',
                'products-subtitle': 'Eksploro gamën tonë të gjerë të qeseve biodegradueshme të dizajnuara për nevoja të ndryshme.',
                'product-1-title': 'Qese për Blerje',
                'product-1-desc': 'Qese të qëndrueshme dhe miqësore me mjedisin për nevojat tuaja të përditshme të blerjeve.',


                'product-4-title': 'Qese të Personalizuara',
                'product-4-desc': 'Qese me logo dhe dizajn të personalizuar për bizneset dhe ngjarjet e veçanta.',
                'product-5-title': 'Qese Komposhtimi',
                'product-5-desc': 'Qese të posaçme për komposhtim, që shpërbëhen së bashku me mbeturinat organike.',
                'product-6-title': 'Qese Industriale',
                'product-6-desc': 'Qese të forta për përdorim industrial, të përshtatshme për mbeturina të rënda.',
                'order-now': 'Porosit Tani',
                'show-more': 'Shfaq Më Shumë Produkte',
                'services-title': 'Shërbimet Tona',
                'services-subtitle': 'Ofrojmë zgjidhje të plota për nevojat tuaja të paketimit miqësor me mjedisin.',
                'service-1-title': 'Prodhim të Personalizuar',
                'service-1-desc': 'Prodhojmë qese sipas specifikimeve tuaja, duke përfshirë madhësi, ngjyra dhe logo të personalizuara.',
                'service-2-title': 'Shpërndarje e Shpejtë',
                'service-2-desc': 'Ofrojmë shpërndarje të shpejtë dhe të sigurt në të gjithë Kosoven dhe vendet e rajonit.',
                'service-3-title': 'Certifikim Cilësie',
                'service-3-desc': 'Të gjitha produktet tona janë certifikuara sipas standardeve europiane të cilësisë dhe sigurisë.',
                'service-4-title': 'Mbështetje 24/7',
                'service-4-desc': 'Ekipi ynë është i disponueshëm 24/7 për të përgjigjet në pyetjet dhe kërkesat tuaja.',
                'certifications-title': 'Certifikime',
                'certifications-intro': 'Produktet tona janë të certifikuara nga organizata të njohura ndërkombëtarisht, duke garantuar standardet më të larta të cilësisë dhe përgjegjësisë mjedisore.',
                'certification-service-title': 'OK compost INDUSTRIAL nga TÜV AUSTRIA',
                'certification-service-description': 'Qeset e kompostueshme BioPack KOS janë të certifikuara OK compost INDUSTRIAL nga TÜV AUSTRIA, në përputhje me EN 13432.',
                'certification-certificate-label': 'Nr. i certifikatës',
                'certification-standard-label': 'Standardi',
                'certification-standard-value': 'EN 13432',
                'certification-download': 'Shkarko certifikatën (PDF)',
                'contact-title': 'Na Kontaktoni',
                'contact-subtitle': 'Jeni të interesuar për produktet tona? Na kontaktoni tani për një porosi ose për më shumë informacion.',
                'contact-info-title': 'Informacionet e Kontaktit',
                'address-label': 'Adresa:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Telefoni:',
                'email-label': 'Email:',
                'hours-label': 'Oraret e Punës:',
                'hours': 'E Hënë - E Premte: 08:00 - 16:30',
                'contact-form-title': 'Dërgo një Mesazh',
                'name-label': 'Emri i Plotë',
                'name-placeholder': 'Shkruaj emrin tënd',
                'email-form-label': 'Email Adresa',
                'email-placeholder': 'Shkruaj emailin tënd',
                'phone-form-label': 'Numri i Telefonit',
                'phone-placeholder': 'Numri juaj i telefonit',
                'subject-label': 'Subjekti',
                'select-subject': 'Zgjidhni subjektin',
                'quote-option': 'Kërkoj një ofertë',
                'info-option': 'Informacion për produktet',
                'partnership-option': 'Partneritet',
                'other-option': 'Të tjera',
                'message-label': 'Mesazhi',
                'message-placeholder': 'Shkruaj mesazhin tënd këtu...',
                'send-message': 'Dërgo Mesazhin',
                'form-success': 'Të dhënat u dërguan me sukses!',
                'form-error': 'Ndodhi një gabim. Ju lutem provoni përsëri.',
                'form-close': 'Mbyll',
                'form-sending': 'Duke dërguar...',
                'footer-desc': 'Kompania lider në Kosovo për prodhimin e qeseve biodegradueshme, me fokus në teknologjinë e avancuar dhe mbrojtjen e mjedisit.',
                'quick-links': 'Lidhje të Shpejta',
                'products-footer': 'Produktet',
                'follow-us': 'Na ndiqni',
                'copyright': '© 6 BioPackKos. Të gjitha të drejtat e rezervuara.',
                'eco-friendly': '🌱 Krijuar me dashuri për planetin',
                'machines-title': 'Makinerat Tona',
                'machines-subtitle': 'Teknologjia e avancuar për prodhimin e qeseve biodegradueshme me cilësi të lartë.',
                'machines-features-title': 'Përparësitë e Makinerave Tona',
                'machine-feature-1': 'Teknologji e avancuar',
                'machine-feature-2': 'Prodhim i shpejtë',
                'machine-feature-3': 'Cilësi e garantuar',
                'machine-feature-4': 'Efikasitet i lartë',
                'machines-description': 'Makinerat tona të modernizuara përdorin teknologjinë më të fundit për të prodhuar qese biodegradueshme me saktësi dhe efikasitet maksimal. Çdo makinë është e pajisur me sisteme kontrolli të avancuar që garantojnë cilësinë e produktit final.',
                'stats-title': 'Statistikat Tona',
                'stats-subtitle': 'Rezultatet e punës sonë në shifra',
                'stat-trees': 'Pema të shpëtuara në vit',
                'stat-clients': 'Klientë të kënaqur',
                'stat-production': 'Qese të prodhuara çditë',
                'stat-countries': 'Vende ku eksportojmë',
                'catalog-title': 'Katalogu jonë',
                'catalog-subtitle': 'Eksploro koleksionin e plotë të produkteve tona biodegradueshme',
                'catalog-1-title': 'Katalogu 1',
                'catalog-2-title': 'Katalogu 2',
                'catalog-3-title': 'Katalogu 3',
                'catalog-4-title': 'Katalogu 4',
                'catalog-5-title': 'Katalogu 5',
                'catalog-6-title': 'Katalogu 6',
                'catalog-item-desc': 'Mundesh ti dizajnosh vetë',
                'order-now': 'Porosit Tani'
            },
            en: {
                'site-title': 'BioPackKos | Compostable Plastic Bags',
                'nav-home': 'Home',
                'nav-about': 'About Us',
                'nav-products': 'Catalog',
                'nav-catalog': 'Catalogs',
                'nav-services': 'Services',
                'nav-machines': 'Machines',
                'nav-contact': 'Contact',
                'hero-title': 'Compostable Plastic Bags',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description':'BioPack KOS manufactures high-quality compostable bags certified OK compost INDUSTRIAL by TÜV AUSTRIA, in accordance with EN 13432.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'Certified by TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Certified Compostable Bags',
                'certification-details': 'Certificate No. TA10045',
                'hero-button': 'Explore Catalog',
                'stats-title': 'Our Statistics',
                'stats-subtitle': 'Our work results in numbers',
                'stat-trees': 'Trees saved per year',
                'stat-clients': 'Satisfied customers',
                'stat-production': 'Bags produced daily',
                'stat-countries': 'Export countries',
                'about-title': 'About Our Company',
                'about-subtitle': 'BioPackKos is a pioneer in the production of biodegradable bags in Kosovo, focusing on sustainability and environmental protection.',
                'why-choose-title': 'Why choose us?',
                'why-choose-desc': 'BioPackKos was founded with a clear mission: to provide eco-friendly packaging solutions, reducing negative impact on the planet. Our products are:',
                'feature-1': '100% biodegradable',
                'feature-2': 'European guaranteed quality',
                'feature-3': 'Made with recyclable materials',
                'feature-4': 'Competitively priced',
                'about-factory': 'With our modern production facility in Kosovo, we specialize in manufacturing compostable T-shirt carrier bags for supermarkets, retail stores, and wholesale distributors. We offer various bag sizes and thicknesses to meet our customers’ needs.',
                'products-title': 'Our Products',
                'products-subtitle': 'Explore our wide range of biodegradable bags designed for different needs.',
                'product-1-title': 'Shopping Bags',
                'product-1-desc': 'Durable and environmentally friendly bags for your daily shopping needs.',


                'product-4-title': 'Custom Bags',
                'product-4-desc': 'Bags with personalized logo and design for businesses and special events.',
                'product-5-title': 'Compost Bags',
                'product-5-desc': 'Special bags for composting that decompose together with organic waste.',
                'product-6-title': 'Industrial Bags',
                'product-6-desc': 'Strong bags for industrial use, suitable for heavy waste.',
                'order-now': 'Order Now',
                'show-more': 'Show More Products',
                'services-title': 'Our Services',
                'services-subtitle': 'We offer complete solutions for your eco-friendly packaging needs.',
                'service-1-title': 'Custom Production',
                'service-1-desc': 'We produce bags according to your specifications, including custom sizes, colors and logos.',
                'service-2-title': 'Fast Delivery',
                'service-2-desc': 'We offer fast and secure delivery throughout Kosovo and regional countries.',
                'service-3-title': 'Quality Certification',
                'service-3-desc': 'All our products are certified according to European quality and safety standards.',
                'service-4-title': '24/7 Support',
                'service-4-desc': 'Our team is available 24/7 to answer your questions and requests.',
                'certifications-title': 'Certifications',
                'certifications-intro': 'Our products are certified by internationally recognized organizations, ensuring the highest standards of quality and environmental responsibility.',
                'certification-service-title': 'OK compost INDUSTRIAL by TÜV AUSTRIA',
                'certification-service-description': 'BioPack KOS compostable bags are certified OK compost INDUSTRIAL by TÜV AUSTRIA, in accordance with EN 13432.',
                'certification-certificate-label': 'Certificate No.',
                'certification-standard-label': 'Standard',
                'certification-standard-value': 'EN 13432',
                'certification-download': 'Download certificate (PDF)',
                'contact-title': 'Contact Us',
                'contact-subtitle': 'Interested in our products? Contact us now for an order or for more information.',
                'contact-info-title': 'Contact Information',
                'address-label': 'Address:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Phone:',
                'email-label': 'Email:',
                'hours-label': 'Working Hours:',
                'hours': 'Monday - Friday: 08:00 - 16:30',
                'contact-form-title': 'Send a Message',
                'name-label': 'Full Name',
                'name-placeholder': 'Enter your name',
                'email-form-label': 'Email Address',
                'email-placeholder': 'Enter your email',
                'phone-form-label': 'Phone Number',
                'phone-placeholder': 'Your phone number',
                'subject-label': 'Subject',
                'select-subject': 'Select subject',
                'quote-option': 'Request a quote',
                'info-option': 'Product information',
                'partnership-option': 'Partnership',
                'other-option': 'Other',
                'message-label': 'Message',
                'message-placeholder': 'Write your message here...',
                'send-message': 'Send Message',
                'form-success': 'Your data has been sent successfully!',
                'form-error': 'Something went wrong. Please try again.',
                'form-close': 'Close',
                'form-sending': 'Sending...',
                'footer-desc': 'The leading company in Kosovo for the production of biodegradable bags, focusing on advanced technology and environmental protection.',
                'quick-links': 'Quick Links',
                'products-footer': 'Products',
                'follow-us': 'Follow Us',
                'copyright': '© 2026 BioPackKos. All rights reserved.',
                'eco-friendly': '🌱 Made with love for the planet',
                'machines-title': 'Our Machines',
                'machines-subtitle': 'Advanced technology for producing high-quality biodegradable bags.',
                'machines-features-title': 'Advantages of Our Machines',
                'machine-feature-1': 'Advanced technology',
                'machine-feature-2': 'Fast production',
                'machine-feature-3': 'Guaranteed quality',
                'machine-feature-4': 'High efficiency',
                'machines-description': 'Our modernized machines use the latest technology to produce biodegradable bags with maximum precision and efficiency. Each machine is equipped with advanced control systems that guarantee the quality of the final product.',
                'catalog-title': ' Catalog',
                'catalog-subtitle': 'Explore our complete collection of biodegradable products',
                'catalog-1-title': 'Catalog 1',
                'catalog-2-title': 'Catalog 2',
                'catalog-3-title': 'Catalog 3',
                'catalog-4-title': 'Catalog 4',
                'catalog-5-title': 'Catalog 5',
                'catalog-6-title': 'Catalog 6',
                'catalog-item-desc': 'You can design it yourself',
                'order-now': 'Order Now'
            },
            de: {
                'site-title': 'BioPackKos | Kompostierbare Plastiktüten',
                'nav-home': 'Startseite',
                'nav-about': 'Über uns',
                'nav-products': 'Katalog',
                'nav-catalog': 'Katalog',
                'nav-services': 'Dienstleistungen',
                'nav-machines': 'Maschinen',
                'nav-contact': 'Kontakt',
                'hero-title': 'Biologisch abbaubare Kunststofftaschen',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description': 'BioPack KOS stellt hochwertige kompostierbare Beutel her, die von TÜV AUSTRIA gemäß EN 13432 mit OK compost INDUSTRIAL zertifiziert sind.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'Zertifiziert von TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Zertifizierte kompostierbare Beutel',
                'certification-details': 'Zertifikatsnummer TA10045',
                'hero-button': 'Durchstöbere den Katalog',
                'stats-title': 'Unsere Statistiken',
                'stats-subtitle': 'Unsere Arbeitsergebnisse in Zahlen',
                'stat-trees': 'Bäume pro Jahr gerettet',
                'stat-clients': 'Zufriedene Kunden',
                'stat-production': 'Taschen täglich produziert',
                'stat-countries': 'Exportländer',
                'about-title': 'Über unser Unternehmen',
                'about-subtitle': 'BioPackKos ist Pionier in der Herstellung biologisch abbaubarer Taschen im Kosovo und konzentriert sich auf Nachhaltigkeit und Umweltschutz.',
                'why-choose-title': 'Warum uns wählen?',
                'why-choose-desc': 'BioPackKos wurde mit einer klaren Mission gegründet: umweltfreundliche Verpackungslösungen anzubieten und die negativen Auswirkungen auf den Planeten zu reduzieren. Unsere Produkte sind:',
                'feature-1': '100% biologisch abbaubar',
                'feature-2': 'Europäische Qualitätsgarantie',
                'feature-3': 'Aus recycelbaren Materialien hergestellt',
                'feature-4': 'Wettbewerbsfähig bepreist',
                'about-factory': 'Mit unserer modernen Produktionsstätte im Kosovo sind wir auf die Herstellung von kompostierbaren T-Shirt-Tragetaschen für Supermärkte, Einzelhandelsgeschäfte und Großhändler spezialisiert. Wir bieten verschiedene Taschengrößen und -stärken an, um den Bedürfnissen unserer Kunden gerecht zu werden.',
                'products-title': 'Unsere Produkte',
                'products-subtitle': 'Erkunden Sie unsere breite Palette von biologisch abbaubaren Taschen für verschiedene Anforderungen.',
                'product-1-title': 'Einkaufstaschen',
                'product-1-desc': 'Robuste und umweltfreundliche Taschen für Ihre täglichen Einkaufsbedarf.',


                'product-4-title': 'Individualisierte Taschen',
                'product-4-desc': 'Taschen mit individuellem Logo und Design für Unternehmen und Veranstaltungen.',
                'product-5-title': 'Kompostierungstaschen',
                'product-5-desc': 'Spezielle Taschen zur Kompostierung, die sich zusammen mit organischen Abfällen zersetzen.',
                'product-6-title': 'Industrietaschen',
                'product-6-desc': 'Stabile Taschen zur industriellen Verwendung, geeignet für schwere Abfälle.',
                'order-now': 'Jetzt bestellen',
                'show-more': 'Weitere Produkte anzeigen',
                'services-title': 'Unsere Dienstleistungen',
                'services-subtitle': 'Wir bieten umfassende Lösungen für Ihre umweltfreundlichen Verpackungsbedürfnisse.',
                'service-1-title': 'Individuelle Produktion',
                'service-1-desc': 'Wir stellen Taschen nach Ihren Spezifikationen her, einschließlich individueller Größen, Farben und Logos.',
                'service-2-title': 'Schnelle Lieferung',
                'service-2-desc': 'Wir bieten schnelle und sichere Lieferung im gesamten Kosovo und in Ländern der Region.',
                'service-3-title': 'Qualitätszertifizierung',
                'service-3-desc': 'Alle unsere Produkte sind nach europäischen Qualitäts- und Sicherheitsstandards zertifiziert.',
                'service-4-title': '24/7 Unterstützung',
                'service-4-desc': 'Unser Team ist rund um die Uhr erreichbar, um Ihre Fragen und Anfragen zu beantworten.',
                'certifications-title': 'Zertifizierungen',
                'certifications-intro': 'Unsere Produkte sind von international anerkannten Organisationen zertifiziert und gewährleisten höchste Standards in Qualität und Umweltverantwortung.',
                'certification-service-title': 'OK compost INDUSTRIAL von TÜV AUSTRIA',
                'certification-service-description': 'Die kompostierbaren Beutel von BioPack KOS sind gemäß EN 13432 von TÜV AUSTRIA mit OK compost INDUSTRIAL zertifiziert.',
                'certification-certificate-label': 'Zertifikatsnummer',
                'certification-standard-label': 'Norm',
                'certification-standard-value': 'EN 13432',
                'certification-download': 'Zertifikat herunterladen (PDF)',
                'contact-title': 'Kontaktieren Sie uns',
                'contact-subtitle': 'Interessiert an unseren Produkten? Kontaktieren Sie uns jetzt für eine Bestellung oder weitere Informationen.',
                'contact-info-title': 'Kontaktinformationen',
                'address-label': 'Adresse:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Telefon:',
                'email-label': 'Email:',
                'hours-label': 'Öffnungszeiten:',
                'hours': 'Montag - Freitag: 08:00 - 16:30',
                'contact-form-title': 'Eine Nachricht senden',
                'name-label': 'Vollständiger Name',
                'name-placeholder': 'Geben Sie Ihren Namen ein',
                'email-form-label': 'E-Mail-Adresse',
                'email-placeholder': 'Geben Sie Ihre E-Mail ein',
                'phone-form-label': 'Telefonnummer',
                'phone-placeholder': 'Ihre Telefonnummer',
                'subject-label': 'Betreff',
                'select-subject': 'Betreff auswählen',
                'quote-option': 'Ein Angebot anfordern',
                'info-option': 'Produktinformationen',
                'partnership-option': 'Partnerschaft',
                'other-option': 'Sonstiges',
                'message-label': 'Nachricht',
                'message-placeholder': 'Schreiben Sie Ihre Nachricht hier...',
                'send-message': 'Nachricht senden',
                'form-success': 'Ihre Daten wurden erfolgreich gesendet!',
                'form-error': 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
                'form-close': 'Schließen',
                'form-sending': 'Wird gesendet...',
                'footer-desc': 'Das führende Unternehmen im Kosovo bei der Herstellung biologisch abbaubarer Taschen mit Fokus auf fortschrittliche Technologie und Umweltschutz.',
                'quick-links': 'Schnelllinks',
                'products-footer': 'Produkte',
                'follow-us': 'Folgen Sie uns',
                'copyright': '© 2026 BioPackKos. Alle Rechte vorbehalten.',
                'eco-friendly': '🌱 Mit Liebe zum Planeten gemacht',
                'machines-title': 'Unsere Maschinen',
                'machines-subtitle': 'Fortschrittliche Technologie für die Herstellung hochwertiger biologisch abbaubarer Taschen.',
                'machines-features-title': 'Vorteile unserer Maschinen',
                'machine-feature-1': 'Fortgeschrittene Technologie',
                'machine-feature-2': 'Schnelle Produktion',
                'machine-feature-3': 'Garantierte Qualität',
                'machine-feature-4': 'Hohe Effizienz',
                'machines-description': 'Unsere modernen Maschinen verwenden die neueste Technologie zur Herstellung biologisch abbaubarer Taschen mit maximaler Präzision und Effizienz. Jede Maschine ist mit fortgeschrittenen Kontrollsystemen ausgestattet, die die Qualität des Endprodukts garantieren.',
                'catalog-title': ' Katalog',
                'catalog-subtitle': 'Erkunden Sie unsere komplette Kollektion biologisch abbaubarer Produkte',
                'catalog-1-title': 'Katalog 1',
                'catalog-2-title': 'Katalog 2',
                'catalog-3-title': 'Katalog 3',
                'catalog-4-title': 'Katalog 4',
                'catalog-5-title': 'Katalog 5',
                'catalog-6-title': 'Katalog 6',
                'catalog-item-desc': 'Sie können es selbst gestalten',
                'order-now': 'Jetzt bestellen'
            },


            fr: {
                'site-title': 'BioPackKos | Sacs en plastique compostables',
                'nav-home': 'Accueil',
                'nav-about': 'À propos de nous',
                'nav-products': 'Catalogue',
                'nav-catalog': 'Catalogue',
                'nav-services': 'Services',
                'nav-machines': 'Machines',
                'nav-contact': 'Contact',
                'hero-title': 'Sacs en plastique compostables',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description': 'BioPack KOS fabrique des sacs compostables de haute qualité, certifiés OK compost INDUSTRIAL par TÜV AUSTRIA, conformément à la norme EN 13432.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'Certifié par TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Sacs compostables certifiés',
                'certification-details': 'N° de certificat TA10045',
                'hero-button': 'Explorer le catalogue',
                'stats-title': 'Nos statistiques',
                'stats-subtitle': 'Nos résultats de travail en chiffres',
                'stat-trees': 'Arbres sauvés par an',
                'stat-clients': 'Clients satisfaits',
                'stat-production': 'Sacs produits par jour',
                'stat-countries': 'Pays d\'export',
                'about-title': 'À propos de notre entreprise',
                'about-subtitle': 'BioPackKos est un pionnier dans la production de sacs biodégradables au Kosovo, en se concentrant sur la durabilité et la protection de l\'environnement.',
                'why-choose-title': 'Pourquoi nous choisir?',
                'why-choose-desc': 'BioPackKos a été fondée avec une mission claire : fournir des solutions d\'emballage respectueuses de l\'environnement, en réduisant l\'impact négatif sur la planète. Nos produits sont:',
                'feature-1': '100% biodégradables',
                'feature-2': 'Qualité garantie européenne',
                'feature-3': 'Fabriqués à partir de matériaux recyclables',
                'feature-4': 'Prix compétitifs',
                'about-factory': 'Grâce à notre installation de production moderne au Kosovo, nous nous spécialisons dans la fabrication de sacs plastiques compostables de type T-shirt pour les supermarchés, les magasins de détail et les distributeurs en gros. Nous proposons diverses tailles et épaisseurs de sacs pour répondre aux besoins de nos clients.',
                'products-title': 'Nos produits',
                'products-subtitle': 'Explorez notre large gamme de sacs biodégradables conçus pour différents besoins.',
                'product-1-title': 'Sacs à provisions',
                'product-1-desc': 'Sacs durables et respectueux de l\'environnement pour vos besoins quotidiens en matière d\'achats.',


                'product-4-title': 'Sacs personnalisés',
                'product-4-desc': 'Sacs avec logo et design personnalisés pour les entreprises et les événements spéciaux.',
                'product-5-title': 'Sacs de compostage',
                'product-5-desc': 'Sacs spéciaux pour le compostage qui se décomposent avec les déchets organiques.',
                'product-6-title': 'Sacs industriels',
                'product-6-desc': 'Sacs solides pour un usage industriel, adaptés aux déchets lourds.',
                'order-now': 'Commander maintenant',
                'show-more': 'Afficher plus de produits',
                'services-title': 'Nos services',
                'services-subtitle': 'Nous offrons des solutions complètes pour vos besoins en emballage respectueux de l\'environnement.',
                'service-1-title': 'Production personnalisée',
                'service-1-desc': 'Nous produisons des sacs selon vos spécifications, y compris les tailles, couleurs et logos personnalisés.',
                'service-2-title': 'Livraison rapide',
                'service-2-desc': 'Nous offrons une livraison rapide et sécurisée dans tout le Kosovo et les pays de la région.',
                'service-3-title': 'Certification de qualité',
                'service-3-desc': 'Tous nos produits sont certifiés selon les normes européennes de qualité et de sécurité.',
                'service-4-title': 'Support 24/7',
                'service-4-desc': 'Notre équipe est disponible 24h/24 pour répondre à vos questions et demandes.',
                'certifications-title': 'Certifications',
                'certifications-intro': 'Nos produits sont certifiés par des organismes reconnus internationalement, garantissant les plus hauts standards de qualité et de responsabilité environnementale.',
                'certification-service-title': 'OK compost INDUSTRIAL par TÜV AUSTRIA',
                'certification-service-description': 'Les sacs compostables BioPack KOS sont certifiés OK compost INDUSTRIAL par TÜV AUSTRIA, conformément à la norme EN 13432.',
                'certification-certificate-label': 'N° de certificat',
                'certification-standard-label': 'Norme',
                'certification-standard-value': 'EN 13432',
                'certification-download': 'Télécharger le certificat (PDF)',
                'contact-title': 'Nous contacter',
                'contact-subtitle': 'Intéressé par nos produits? Contactez-nous maintenant pour une commande ou plus d\'informations.',
                'contact-info-title': 'Coordonnées',
                'address-label': 'Adresse:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Téléhone:',
                'email-label': 'Email:',
                'hours-label': 'Heures d\'ouverture:',
                'hours': 'Lundi - Vendredi: 08:00 - 16:30',
                'contact-form-title': 'Envoyer un message',
                'name-label': 'Nom complet',
                'name-placeholder': 'Entrez votre nom',
                'email-form-label': 'Adresse e-mail',
                'email-placeholder': 'Entrez votre email',
                'phone-form-label': 'Numéro de téléphone',
                'phone-placeholder': 'Votre numéro de téléphone',
                'subject-label': 'Sujet',
                'select-subject': 'Sélectionnez le sujet',
                'quote-option': 'Demander un devis',
                'info-option': 'Informations sur les produits',
                'partnership-option': 'Partenariat',
                'other-option': 'Autre',
                'message-label': 'Message',
                'message-placeholder': 'Écrivez votre message ici...',
                'send-message': 'Envoyer le message',
                'form-success': 'Vos données ont été envoyées avec succès !',
                'form-error': 'Une erreur s\'est produite. Veuillez réessayer.',
                'form-close': 'Fermer',
                'form-sending': 'Envoi en cours...',
                'footer-desc': 'L\'entreprise leader au Kosovo pour la production de sacs biodégradables, en se concentrant sur la technologie avancée et la protection de l\'environnement.',
                'quick-links': 'Liens rapides',
                'products-footer': 'Produits',
                'follow-us': 'Nous suivre',
                'copyright': '© 2026 BioPackKos. Tous droits réservés.',
                'eco-friendly': '🌱 Créé avec amour pour la planète',
                'machines-title': 'Nos machines',
                'machines-subtitle': 'Technologie avancée pour la production de sacs biodégradables de haute qualité.',
                'machines-features-title': 'Avantages de nos machines',
                'machine-feature-1': 'Technologie avancée',
                'machine-feature-2': 'Production rapide',
                'machine-feature-3': 'Qualité garantie',
                'machine-feature-4': 'Haute efficacité',
                'machines-description': 'Nos machines modernisées utilisent la technologie la plus récente pour produire des sacs biodégradables avec une précision et une efficacité maximales. Chaque machine est équipée de systèmes de contrôle avancés qui garantissent la qualité du produit final.',
                'catalog-title': 'Catalogue',
                'catalog-subtitle': 'Explorez notre collection complète de produits biodégradables',
                'catalog-1-title': 'Catalogue 1',
                'catalog-2-title': 'Catalogue 2',
                'catalog-3-title': 'Catalogue 3',
                'catalog-4-title': 'Catalogue 4',
                'catalog-5-title': 'Catalogue 5',
                'catalog-6-title': 'Catalogue 6',
                'catalog-item-desc': 'Vous pouvez le concevoir vous-même',
                'order-now': 'Commander maintenant'
            },
            it: {
                'site-title': 'BioPackKos | Sacchetti di plastica compostabili',
                'nav-home': 'Home',
                'nav-about': 'Chi siamo',
                'nav-products': 'Catalogare',
                'nav-catalog': 'Cataloghi',
                'nav-services': 'Servizi',
                'nav-machines': 'Macchine',
                'nav-contact': 'Contatti',
                'hero-title': 'Sacchetti in plastica compostabile',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description': 'BioPack KOS produce sacchetti compostabili di alta qualità, certificati OK compost INDUSTRIAL da TÜV AUSTRIA, in conformità alla norma EN 13432.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'Certificato da TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Sacchetti compostabili certificati',
                'certification-details': 'N. certificato TA10045',
                'hero-button': 'Esplora il catalogo',
                'stats-title': 'Le Nostre Statistiche',
                'stats-subtitle': 'I nostri risultati di lavoro in cifre',
                'stat-trees': 'Alberi salvati all\'anno',
                'stat-clients': 'Clienti soddisfatti',
                'stat-production': 'Sacchetti prodotti al giorno',
                'stat-countries': 'Paesi di esportazione',
                'about-title': 'Sulla nostra azienda',
                'about-subtitle': 'BioPackKos è un pioniere nella produzione di sacchetti biodegradabili in Kosovo, concentrandosi sulla sostenibilità e sulla protezione ambientale.',
                'why-choose-title': 'Perché scegliere noi?',
                'why-choose-desc': 'BioPackKos è stata fondata con una chiara missione: fornire soluzioni di imballaggio ecologiche, riducendo l\'impatto negativo sul pianeta. I nostri prodotti sono:',
                'feature-1': '100% biodegradabili',
                'feature-2': 'Qualità garantita europea',
                'feature-3': 'Realizzati con materiali riciclabili',
                'feature-4': 'Prezzi competitivi',
                'about-factory': 'Grazie al nostro moderno stabilimento di produzione in Kosovo, siamo specializzati nella produzione di sacchetti compostabili di tipo T-shirt per supermercati, negozi al dettaglio e distributori all\'ingrosso. Offriamo diverse dimensioni e spessori di sacchetti per soddisfare le esigenze dei nostri clienti.',
                'products-title': 'I nostri prodotti',
                'products-subtitle': 'Esplora la nostra ampia gamma di sacchetti biodegradabili progettati per esigenze diverse.',
                'product-1-title': 'Sacchetti per la spesa',
                'product-1-desc': 'Sacchetti robusti e ecologici per le tue esigenze quotidiane di shopping.',


                'product-4-title': 'Sacchetti personalizzati',
                'product-4-desc': 'Sacchetti con logo e design personalizzati per aziende e eventi speciali.',
                'product-5-title': 'Sacchetti per il compostaggio',
                'product-5-desc': 'Sacchetti speciali per il compostaggio che si decompongono insieme ai rifiuti organici.',
                'product-6-title': 'Sacchetti industriali',
                'product-6-desc': 'Sacchetti resistenti per uso industriale, adatti ai rifiuti pesanti.',
                'order-now': 'Ordina ora',
                'show-more': 'Mostra altri prodotti',
                'services-title': 'I nostri servizi',
                'services-subtitle': 'Offriamo soluzioni complete per le tue esigenze di imballaggio ecologico.',
                'service-1-title': 'Produzione personalizzata',
                'service-1-desc': 'Produciamo sacchetti secondo le tue specifiche, inclusi dimensioni, colori e loghi personalizzati.',
                'service-2-title': 'Consegna veloce',
                'service-2-desc': 'Offriamo consegna veloce e sicura in tutto il Kosovo e nei paesi della regione.',
                'service-3-title': 'Certificazione di qualità',
                'service-3-desc': 'Tutti i nostri prodotti sono certificati secondo gli standard europei di qualità e sicurezza.',
                'service-4-title': 'Supporto 24/7',
                'service-4-desc': 'Il nostro team è disponibile 24 ore su 24 per rispondere alle tue domande e richieste.',
                'certifications-title': 'Certificazioni',
                'certifications-intro': 'I nostri prodotti sono certificati da organizzazioni riconosciute a livello internazionale, a garanzia dei più elevati standard di qualità e responsabilità ambientale.',
                'certification-service-title': 'OK compost INDUSTRIAL di TÜV AUSTRIA',
                'certification-service-description': 'I sacchetti compostabili BioPack KOS sono certificati OK compost INDUSTRIAL da TÜV AUSTRIA, in conformità alla norma EN 13432.',
                'certification-certificate-label': 'N. certificato',
                'certification-standard-label': 'Norma',
                'certification-standard-value': 'EN 13432',
                'certification-download': 'Scarica il certificato (PDF)',
                'contact-title': 'Contattaci',
                'contact-subtitle': 'Interessato ai nostri prodotti? Contattaci ora per un ordine o per ulteriori informazioni.',
                'contact-info-title': 'Informazioni di contatto',
                'address-label': 'Indirizzo:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Telefono:',
                'email-label': 'Email:',
                'hours-label': 'Orari di apertura:',
                'hours': 'Lunedì - Venerdì: 08:00 - 16:30',
                'contact-form-title': 'Invia un messaggio',
                'name-label': 'Nome completo',
                'name-placeholder': 'Inserisci il tuo nome',
                'email-form-label': 'Indirizzo e-mail',
                'email-placeholder': 'Inserisci il tuo email',
                'phone-form-label': 'Numero di telefono',
                'phone-placeholder': 'Il tuo numero di telefono',
                'subject-label': 'Oggetto',
                'select-subject': 'Seleziona l\'oggetto',
                'quote-option': 'Richiedi un preventivo',
                'info-option': 'Informazioni sui prodotti',
                'partnership-option': 'Partnership',
                'other-option': 'Altro',
                'message-label': 'Messaggio',
                'message-placeholder': 'Scrivi il tuo messaggio qui...',
                'send-message': 'Invia messaggio',
                'form-success': 'I tuoi dati sono stati inviati con successo!',
                'form-error': 'Si è verificato un errore. Riprova.',
                'form-close': 'Chiudi',
                'form-sending': 'Invio in corso...',
                'footer-desc': 'L\'azienda leader nel Kosovo per la produzione di sacchetti biodegradabili, concentrandosi sulla tecnologia avanzata e sulla protezione ambientale.',
                'quick-links': 'Link veloci',
                'products-footer': 'Prodotti',
                'follow-us': 'Seguici',
                'copyright': '© 2026 BioPackKos. Tutti i diritti riservati.',
                'eco-friendly': '🌱 Creato con amore per il pianeta',
                'machines-title': 'Le nostre macchine',
                'machines-subtitle': 'Tecnologia avanzata per la produzione di sacchetti biodegradabili di alta qualità.',
                'machines-features-title': 'Vantaggi delle nostre macchine',
                'machine-feature-1': 'Tecnologia avanzata',
                'machine-feature-2': 'Produzione veloce',
                'machine-feature-3': 'Qualità garantita',
                'machine-feature-4': 'Alta efficienza',
                'machines-description': 'Le nostre macchine modernizzate utilizzano la tecnologia più recente per produrre sacchetti biodegradabili con la massima precisione e efficienza. Ogni macchina è dotata di sistemi di controllo avanzati che garantiscono la qualità del prodotto finale.',
                'catalog-title': 'Catalogare',
                'catalog-subtitle': 'Esplora la nostra collezione completa di prodotti biodegradabili',
                'catalog-1-title': 'Catalogo 1',
                'catalog-2-title': 'Catalogo 2',
                'catalog-3-title': 'Catalogo 3',
                'catalog-4-title': 'Catalogo 4',
                'catalog-5-title': 'Catalogo 5',
                'catalog-6-title': 'Catalogo 6',
                'catalog-item-desc': 'Puoi progettarlo tu stesso',
                'order-now': 'Ordina ora'
            },
            sq_al: {
                'site-title': 'BioPackKos | Qese Plastike të Kompostueshme',
                'nav-home': 'Faqja Kryesore',
                'nav-about': 'Rreth Nesh',
                'nav-products': 'Produktet',
                'nav-catalog': 'Kataloget',
                'nav-services': 'Shërbimet',
                'nav-machines': 'Makineritë Tona',
                'nav-contact': 'Kontakt',
                'hero-title': 'Qese plastike të kompostueshme',

                'hero-quote': '"Green Packaging, Clean Future"',
                'hero-description': 'BioPackKoS prodhon qese plastike kompostueshme me cilësi të lartë, në përputhje me EN 13432, duke ofruar një alternativë miqësore me mjedisin për shitësit me pakicë dhe shumicë në tregun evropian.',
                'certification-logo-alt': 'OK compost INDUSTRIAL – TÜV AUSTRIA',
                'certification-ok-title': 'OK compost INDUSTRIAL',
                'certification-ok-subtitle': 'I certifikuar nga TÜV AUSTRIA',
                'certification-en-title': 'EN 13432',
                'certification-en-subtitle': 'Qese kompostueshme të certifikuara',
                'certification-details': 'Certifikata Nr. TA10045',
                'hero-button': 'Eksploro Produktet',
                'stat-trees': 'Pema të shpëtuara në vit',
                'stat-clients': 'Klientë të kënaqur',
                'stat-production': 'Qese të prodhuara çditë',
                'stat-countries': 'Vende ku eksportojmë',
                'about-title': 'Rreth Kompanisë Sonë',
                'about-subtitle': 'BioPackKos është pionier në prodhimin e qeseve biodegradueshme në Kosovo, me fokus në qëndrueshmërinë dhe mbrojtjen e mjedisit.',
                'why-choose-title': 'Pse të na zgjidhni ne?',
                'why-choose-desc': 'BioPackKos është themeluar me një mision të qartë: të ofrojë zgjidhje paketimi miqësore me mjedisin, duke reduktuar ndikimin negativ në planet. Produktet tona janë:',
                'feature-1': '100% të biodegradueshme',
                'feature-2': 'Cilësi të garantuar europiane',
                'feature-3': 'Të prodhuara me materiale të ripërtyeshme',
                'feature-4': 'Me çmim konkurrues',
                'about-factory': 'Me objektin tonë modern të prodhimit në Kosovë, ne specializojmë në prodhimin e qeseve kompostueshme të tipit T-shirt për supermarketet, dyqanet e shitjes në pakicë dhe distributoret me shumicë. Ne ofrojmë madhësi dhe trashësi të ndryshme të qeseve për të plotësuar nevojat e klientëve tanë.',
                'products-title': 'Produktet Tona',
                'products-subtitle': 'Eksploro gamën tonë të gjerë të qeseve biodegradueshme të dizajnuara për nevoja të ndryshme.',
                'product-1-title': 'Qese për Blerje',
                'product-1-desc': 'Qese të qëndrueshme dhe miqësore me mjedisin për nevojat tuaja të përditshme të blerjeve.',
                'product-2-title': 'Qese për Mbeturina',
                'product-2-desc': 'Qese biodegraduese për mbledhjen e mbeturinave, ideale për përdorim në shtëpi dhe zyra.',
                'product-3-title': 'Qese Ushqimore',
                'product-3-desc': 'Qese speciale të dizajnuara për industrinë ushqimore, të sigurta dhe të testuara për kontakt me ushqim.',
                'product-4-title': 'Qese të Personalizuara',
                'product-4-desc': 'Qese me logo dhe dizajn të personalizuar për bizneset dhe ngjarjet e veçanta.',
                'product-5-title': 'Qese Komposhtimi',
                'product-5-desc': 'Qese të posaçme për komposhtim, që shpërbëhen së bashku me mbeturinat organike.',
                'product-6-title': 'Qese Industriale',
                'product-6-desc': 'Qese të forta për përdorim industrial, të përshtatshme për mbeturina të rënda.',
                'order-now': 'Porosit Tani',
                'show-more': 'Shfaq Më Shumë Produkte',
                'services-title': 'Shërbimet Tona',
                'services-subtitle': 'Ofrojmë zgjidhje të plota për nevojat tuaja të paketimit miqësor me mjedisin.',
                'service-1-title': 'Prodhim të Personalizuar',
                'service-1-desc': 'Prodhojmë qese sipas specifikimeve tuaja, duke përfshirë madhësi, ngjyra dhe logo të personalizuara.',
                'service-2-title': 'Shpërndarje e Shpejtë',
                'service-2-desc': 'Ofrojmë shpërndarje të shpejtë dhe të sigurt në të gjithë Kosoven dhe vendet e rajonit.',
                'service-3-title': 'Certifikim Cilësie',
                'service-3-desc': 'Të gjitha produktet tona janë certifikuara sipas standardeve europiane të cilësisë dhe sigurisë.',
                'service-4-title': 'Mbështetje 24/7',
                'service-4-desc': 'Ekipi ynë është i disponueshëm 24/7 për të përgjigjet në pyetjet dhe kërkesat tuaja.',
                'contact-title': 'Na Kontaktoni',
                'contact-subtitle': 'Jeni të interesuar për produktet tona? Na kontaktoni tani për një porosi ose për më shumë informacion.',
                'contact-info-title': 'Informacionet e Kontaktit',
                'address-label': 'Adresa:',
                'address': 'Pozheran, Viti-Kosovo',
                'phone-label': 'Telefoni:',
                'email-label': 'Email:',
                'hours-label': 'Oraret e Punës:',
                'hours': 'E Hënë - E Premte: 08:00 - 16:30',
                'contact-form-title': 'Dërgo një Mesazh',
                'name-label': 'Emri i Plotë',
                'name-placeholder': 'Shkruaj emrin tënd',
                'email-form-label': 'Email Adresa',
                'email-placeholder': 'Shkruaj emailin tënd',
                'phone-form-label': 'Numri i Telefonit',
                'phone-placeholder': 'Numri juaj i telefonit',
                'subject-label': 'Subjekti',
                'select-subject': 'Zgjidhni subjektin',
                'quote-option': 'Kërkoj një ofertë',
                'info-option': 'Informacion për produktet',
                'partnership-option': 'Partneritet',
                'other-option': 'Të tjera',
                'message-label': 'Mesazhi',
                'message-placeholder': 'Shkruaj mesazhin tënd këtu...',
                'send-message': 'Dërgo Mesazhin',
                'footer-desc': 'Kompania lider në Kosovo për prodhimin e qeseve biodegradueshme, me fokus në teknologjinë e avancuar dhe mbrojtjen e mjedisit.',
                'quick-links': 'Lidhje të Shpejta',
                'products-footer': 'Produktet',
                'follow-us': 'Na ndiqni',
                'copyright': '© 2026 BioPackKos. Të gjitha të drejtat e rezervuara.',
                'eco-friendly': '🌱 Krijuar me dashuri për planetin',
                'machines-title': 'Makinerat Tona',
                'machines-subtitle': 'Teknologjia e avancuar për prodhimin e qeseve biodegradueshme me cilësi të lartë.',
                'machines-features-title': 'Përparësitë e Makinerave Tona',
                'machine-feature-1': 'Teknologji e avancuar',
                'machine-feature-2': 'Prodhim i shpejtë',
                'machine-feature-3': 'Cilësi e garantuar',
                'machine-feature-4': 'Efikasitet i lartë',
                'machines-description': 'Makinerat tona të modernizuara përdorin teknologjinë më të fundit për të prodhuar qese biodegradueshme me saktësi dhe efikasitet maksimal. Çdo makinë është e pajisur me sisteme kontrolli të avancuar që garantojnë cilësinë e produktit final.'
            }
        };

        // Keep the supported dictionary order consistent everywhere: EN -> DE -> FR -> IT -> SQ.
        const supportedLanguages = ['en', 'de', 'fr', 'it', 'sq'];
        const orderedTranslations = Object.fromEntries(
            supportedLanguages.map((language) => [language, translations[language]])
        );
        Object.keys(translations).forEach((language) => delete translations[language]);
        Object.assign(translations, orderedTranslations);

        // Current language and theme
        let currentLang = (function () {
            try {
                const requested = new URLSearchParams(window.location.search).get('lang');
                if (requested && supportedLanguages.indexOf(requested) !== -1) {
                    return requested;
                }
                const saved = localStorage.getItem('language');
                if (saved && supportedLanguages.indexOf(saved) !== -1) {
                    return saved;
                }
            } catch (_) {}
            return 'en';
        })();
        localStorage.setItem('language', currentLang);
        let countersAnimated = false;

        // Inicializo gjuhën nga localStorage
        const languageLabels = {
            'en': 'EN',
            'de': 'DE',
            'fr': 'FR',
            'it': 'IT',
            'sq': 'SQ'
        };

        localStorage.setItem('language', currentLang);

        document.documentElement.lang = currentLang;
        document.getElementById('lang-toggle').textContent = languageLabels[currentLang];

        // Update translations on load
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[currentLang] && translations[currentLang][key]) {
                element.textContent = translations[currentLang][key];
            }
        });

        document.querySelectorAll('[data-translate-alt]').forEach(element => {
            const key = element.getAttribute('data-translate-alt');
            if (translations[currentLang] && translations[currentLang][key]) {
                element.alt = translations[currentLang][key];
            }
        });

        document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
            const key = element.getAttribute('data-translate-placeholder');
            if (translations[currentLang] && translations[currentLang][key]) {
                element.placeholder = translations[currentLang][key];
            }
        });

        document.title = translations[currentLang]['site-title'];

        // Show more products function
        function showMoreProducts() {
            const hiddenProducts = document.querySelectorAll('.hidden-products');
            const showMoreBtn = document.querySelector('.show-more-products');

            hiddenProducts.forEach((product, index) => {
                setTimeout(() => {
                    product.classList.add('show');
                }, index * 200);
            });

            // Hide button after showing products
            setTimeout(() => {
                if (showMoreBtn) {
                    showMoreBtn.style.display = 'none';
                }
            }, hiddenProducts.length * 200 + 300);
        }

        // Professional scroll animations
        function initScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });
        }

        // Navbar scroll effect
        function initNavbarScroll() {
            const navbar = document.querySelector('.navbar');
            if (!navbar) return;

            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

            }, { passive: true });
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize observers
            initializeObservers();

            // IntersectionObserver handles counters when their section enters view.
            window.addEventListener('scroll', animateCountersIfVisible, { passive: true });
            window.addEventListener('resize', animateCountersIfVisible);

            // Generate animated icons
            generateAnimatedIcons();

            // Add loading effect
            setTimeout(() => {
                const loadingSpinner = document.querySelector('.loading-spinner');
                if (loadingSpinner) loadingSpinner.style.display = 'none';
            }, 1000);

            // Add scroll animations
            initScrollAnimations();

            // Add navbar scroll effect
            initNavbarScroll();

            // Initialize form validation
            initFormValidation();

            // Start the decorative 3D motion after the first paint so it does
            // not compete with the hero image for the initial frame.
            if (window.matchMedia('(min-width: 769px)').matches) {
                window.setTimeout(() => {
                    document.documentElement.classList.add('page-ready');
                }, 3500);
            }
        });

        // Active navigation highlighting for single page
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            const header = document.querySelector('.site-header');
            const offset = (header ? header.offsetHeight : 0) + 24;

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= (sectionTop - offset)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('load', updateActiveNavLink, { once: true });

        // Add scroll event listener for active navigation
        window.addEventListener('scroll', updateActiveNavLink);

        // Mobile menu collapse on nav link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                    document.querySelector('.navbar-toggler')?.setAttribute('aria-expanded', 'false');
                }
            });
        });

        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarToggler && navbarCollapse) {
            navbarToggler.addEventListener('click', function () {
                const isOpen = navbarCollapse.classList.toggle('show');
                navbarToggler.setAttribute('aria-expanded', String(isOpen));
            });
        }

        const aiToggle = document.getElementById('ai-chat-toggle');
        if (aiToggle) {
            aiToggle.addEventListener('click', function () {
                if (window.__biopackAIReady) return;
                loadAIChat().then(() => {
                    if (typeof window.aiOpen === 'function') window.aiOpen(true);
                }).catch(() => {});
            });
        }

        document.querySelectorAll('[data-map-src]').forEach(button => {
            button.addEventListener('click', function () {
                const iframe = document.createElement('iframe');
                iframe.src = this.dataset.mapSrc;
                iframe.width = '600';
                iframe.height = '450';
                iframe.title = 'BioPackKos location map';
                iframe.loading = 'lazy';
                iframe.referrerPolicy = 'no-referrer-when-downgrade';
                iframe.allowFullscreen = true;
                this.replaceWith(iframe);
            }, { once: true });
        });

        // Language toggle
        function toggleLanguage() {
            // Language rotation order: EN -> DE -> FR -> IT -> SQ
            const languages = supportedLanguages;

            // Get current index
            let currentIndex = languages.indexOf(currentLang);

            // Move to next language
            currentIndex = (currentIndex + 1) % languages.length;
            currentLang = languages[currentIndex];

            // Ruaj gjuhën në localStorage për sinkronizim me faqet e tjera
            localStorage.setItem('language', currentLang);

            // Update language display button
            document.getElementById('lang-toggle').textContent = languageLabels[currentLang];
            document.documentElement.lang = currentLang;

            // Update all translatable elements
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                if (translations[currentLang][key]) {
                    element.textContent = translations[currentLang][key];
                }
            });

            document.querySelectorAll('[data-translate-alt]').forEach(element => {
                const key = element.getAttribute('data-translate-alt');
                if (translations[currentLang][key]) {
                    element.alt = translations[currentLang][key];
                }
            });

            // Update placeholders
            document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
                const key = element.getAttribute('data-translate-placeholder');
                if (translations[currentLang][key]) {
                    element.placeholder = translations[currentLang][key];
                }
            });

            // Update title
            document.title = translations[currentLang]['site-title'];

            // Keep any visible form alerts in sync with the selected language.
            updateOpenAlertsLanguage();

            // Update AI chat language content
            updateAIChatLanguage();
            // Refresh the AI chat UI in the new language (welcome + suggestions + placeholder).
            try {
                if (typeof aiRenderWelcome === 'function') {
                    if (!AI_STATE || !AI_STATE.history || AI_STATE.history.length === 0) {
                        aiRenderWelcome();
                    }
                }
                if (typeof aiRenderSuggestions === 'function') aiRenderSuggestions();
                const inputEl = document.getElementById('ai-chat-input');
                if (inputEl) inputEl.placeholder = aiLabels().inputPlaceholder;
            } catch (_) {}
        }

        function generateAnimatedIcons() {
            const iconsContainer = document.querySelector('.icons-container');
            if (!iconsContainer) return;

            const icons = [
                'fas fa-leaf', 'fas fa-tree', 'fas fa-seedling', 'fas fa-recycle',
                'fas fa-globe', 'fas fa-sun', 'fas fa-cloud', 'fas fa-rainbow',
                'fas fa-star', 'fas fa-heart', 'fas fa-bolt', 'fas fa-fire',
                'fas fa-water', 'fas fa-mountain', 'fas fa-umbrella', 'fas fa-snowflake',
                'fas fa-wind', 'fas fa-tint', 'fas fa-fire-extinguisher', 'fas fa-bug',
                'fas fa-butterfly', 'fas fa-bee', 'fas fa-spider', 'fas fa-fish',
                'fas fa-dove', 'fas fa-kiwi-bird', 'fas fa-crow', 'fas fa-feather',
                'fas fa-egg', 'fas fa-seedling', 'fas fa-sprout', 'fas fa-flower',
                'fas fa-rose', 'fas fa-tulip', 'fas fa-daisy', 'fas fa-lotus',
                'fas fa-cactus', 'fas fa-bamboo', 'fas fa-pine-tree', 'fas fa-oak-tree',
                'fas fa-maple-tree', 'fas fa-palm-tree', 'fas fa-cedar-tree', 'fas fa-cypress-tree'
            ];

            for (let i = 0; i < 1000; i++) {
                const icon = document.createElement('i');
                const randomIcon = icons[Math.floor(Math.random() * icons.length)];
                icon.className = `animated-icon ${randomIcon}`;
                icon.style.animationDelay = `${Math.random() * 2}s`;
                icon.style.animationDuration = `${2 + Math.random() * 3}s`;
                icon.style.left = `${Math.random() * 100}%`;
                icon.style.top = `${Math.random() * 100}%`;
                icon.style.position = 'absolute';
                icon.style.zIndex = Math.floor(Math.random() * 10);

                iconsContainer.appendChild(icon);
            }
        }

        // Counter animation - stops at the target limit
        function animateCounter(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const suffix = element.getAttribute('data-suffix') || '';
            let current = 0;
            const duration = 2000; // Total animation duration in ms
            const startTime = performance.now();

            const updateCounter = (now) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease-out cubic for smooth deceleration
                const eased = 1 - Math.pow(1 - progress, 3);
                current = target * eased;

                if (progress >= 1) {
                    current = target;
                    element.textContent = Math.floor(current).toLocaleString() + suffix;
                    return; // Stop animation at the limit
                }

                element.textContent = Math.floor(current).toLocaleString() + suffix;
                requestAnimationFrame(updateCounter);
            };

            requestAnimationFrame(updateCounter);
        }

        // Intersection Observer for animations and counters
        function initializeObservers() {
            const revealElements = document.querySelectorAll('.fade-in');

            if (!('IntersectionObserver' in window)) {
                revealElements.forEach(el => el.classList.add('visible'));
                animateCountersIfVisible();
                return;
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');

                        // Handle counter animation
                        if (entry.target.id === 'stats-section' && !countersAnimated) {
                            countersAnimated = true;
                            setTimeout(() => {
                                document.querySelectorAll('.counter').forEach(counter => {
                                    animateCounter(counter);
                                });
                            }, 300);
                        }
                    }
                });
            }, {
                threshold: 0.3,
                rootMargin: '0px 0px -50px 0px'
            });

            // Observe all elements with fade-in class
            revealElements.forEach(el => {
                observer.observe(el);
            });

            // Keep content visible if a browser delays or skips the initial observer callback.
            setTimeout(() => {
                revealElements.forEach(el => el.classList.add('visible'));
            }, 1500);

            // Observe stats section for counter animation
            const statsSection = document.getElementById('stats-section');
            if (statsSection) {
                observer.observe(statsSection);
            }
        }

        // Fallback: if the stats section is already in view when observers are
        // initialized, animate the counters right away. The IntersectionObserver
        // can miss the initial intersection event on some browsers / scroll
        // positions, which would otherwise leave the counters stuck at "0".
        function animateCountersIfVisible() {
            if (countersAnimated) return;
            const statsSection = document.getElementById('stats-section');
            if (!statsSection) return;
            const rect = statsSection.getBoundingClientRect();
            const inView = rect.top < window.innerHeight && rect.bottom > 0;
            if (inView) {
                countersAnimated = true;
                document.querySelectorAll('.counter').forEach(function (counter) {
                    animateCounter(counter);
                });
            }
        }

        // Add smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add loading states to buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                // Don't add ripple to form submit buttons
                if (this.type === 'submit') return;

                // Add ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.height, rect.width);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;

                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Professional form validation
        function initFormValidation() {
            const contactForm = document.getElementById('contactForm');
            const inputs = contactForm.querySelectorAll('input, textarea, select');

            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });

                input.addEventListener('input', function() {
                    if (this.classList.contains('is-invalid')) {
                        validateField(this);
                    }
                });
            });

            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();

                let isValid = true;
                inputs.forEach(input => {
                    if (!validateField(input)) {
                        isValid = false;
                    }
                });

                if (isValid) {
                    submitForm(this);
                } else {
                    const firstInvalid = contactForm.querySelector('.is-invalid');
                    if (firstInvalid) {
                        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        firstInvalid.focus();
                    }
                }
            });
        }

        function validateField(field) {
            const value = field.value.trim();
            let isValid = true;
            let errorMessage = '';

            // Remove previous validation classes
            field.classList.remove('is-valid', 'is-invalid');

            // Check if required
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'Kjo fushë është e detyrueshme';
            }

            // Email validation
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Email jo valid';
                }
            }

            // Phone validation
            if (field.type === 'tel' && value) {
                const phoneRegex = /^[\d\s\+\-\(\)]+$/;
                if (!phoneRegex.test(value) || value.length < 8) {
                    isValid = false;
                    errorMessage = 'Numri i telefonit nuk është valid';
                }
            }

            // Add validation classes
            if (isValid && value) {
                field.classList.add('is-valid');
            } else if (!isValid) {
                field.classList.add('is-invalid');
            }

            // Show/hide error message
            let errorDiv = field.parentElement.querySelector('.invalid-feedback');
            if (!isValid && errorMessage) {
                if (!errorDiv) {
                    errorDiv = document.createElement('div');
                    errorDiv.className = 'invalid-feedback';
                    field.parentElement.appendChild(errorDiv);
                }
                errorDiv.textContent = errorMessage;
            } else if (errorDiv) {
                errorDiv.remove();
            }

            return isValid;
        }

        function getTranslation(key) {
            const language = translations[currentLang] || translations.en;
            return language[key] || translations.en[key] || key;
        }

        function dismissAlert(alertElement) {
            if (!alertElement || alertElement.classList.contains('is-dismissing')) return;

            alertElement.classList.add('is-dismissing');
            window.setTimeout(() => alertElement.remove(), 250);
        }

        function updateOpenAlertsLanguage() {
            document.querySelectorAll('#formAlertContainer .form-alert').forEach(alertElement => {
                const translationKey = alertElement.getAttribute('data-translation-key');
                const messageElement = alertElement.querySelector('.form-alert-message');
                const closeButton = alertElement.querySelector('.form-alert-close');

                if (translationKey && messageElement) {
                    messageElement.textContent = getTranslation(translationKey);
                }
                if (closeButton) {
                    closeButton.setAttribute('aria-label', getTranslation('form-close'));
                }
            });
        }

        function showAlert(type, translationKey) {
            const container = document.getElementById('formAlertContainer');
            if (!container) return;

            const isSuccess = type === 'success';
            const alertElement = document.createElement('div');
            const iconElement = document.createElement('span');
            const messageElement = document.createElement('span');
            const closeButton = document.createElement('button');

            alertElement.className = `form-alert ${isSuccess ? 'form-alert-success' : 'form-alert-error'}`;
            alertElement.setAttribute('role', 'alert');
            alertElement.setAttribute('aria-live', 'polite');
            alertElement.setAttribute('data-translation-key', translationKey);

            iconElement.className = 'form-alert-icon';
            iconElement.setAttribute('aria-hidden', 'true');
            iconElement.textContent = isSuccess ? '✓' : '✕';

            messageElement.className = 'form-alert-message';
            messageElement.textContent = getTranslation(translationKey);

            closeButton.type = 'button';
            closeButton.className = 'form-alert-close';
            closeButton.setAttribute('aria-label', getTranslation('form-close'));
            closeButton.innerHTML = '&times;';
            closeButton.addEventListener('click', () => dismissAlert(alertElement));

            alertElement.append(iconElement, messageElement, closeButton);
            container.appendChild(alertElement);

            window.setTimeout(() => dismissAlert(alertElement), 4500);
        }

        function submitForm(form) {
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>' +
                getTranslation('form-sending');
            submitBtn.disabled = true;

            // Create form data
            const formData = new FormData(form);

            // Submit to Formspree
            fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    form.reset();
                    form.querySelectorAll('.is-valid').forEach(field => {
                        field.classList.remove('is-valid');
                    });
                    showAlert('success', 'form-success');
                } else {
                    showAlert('error', 'form-error');
                }
            })
            .catch(error => {
                showAlert('error', 'form-error');
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
        }
