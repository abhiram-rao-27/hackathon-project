// 🎨 COMPLETE ARTISANAI WITH ALL FEATURES + TRENDING + QUOTES
console.log('🚀 ArtisanAI Platform Loading - All Features Edition...');

// ✅ GLOBAL VARIABLES
let currentView = 'home';
let currentArtistFilter = null;
let sampleArtists = [];
let sampleArtworks = [];
let currentLanguage = localStorage.getItem('preferred-language') || 'en';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = null;
let currentQuoteIndex = 0;
let trendingIndex = 0;

// ✅ ENHANCED SAMPLE DATA WITH MORE ARTWORKS
const SAMPLE_DATA = {
    artists: [
        {
            id: 1, name: "Bhuri Bai", location: "Pitol, Madhya Pradesh", region: "Central India",
            specialty: "Pithora & Bhil Art", story: "Padma Shri recipient bringing Bhil art to international recognition.",
            artworks_count: 156, years_experience: 35, awards: 12, rating: 4.9,
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&q=80",
            art_forms: ["Pithora", "Bhil Traditional", "Tribal Art"], verified: true,
            bio: "Master artist preserving 1000-year-old Bhil traditions through contemporary canvas art."
        },
        {
            id: 2, name: "Jivya Soma Mashe", location: "Thane, Maharashtra", region: "West India",
            specialty: "Warli Painting", story: "Legendary father of modern Warli painting transforming ancient tribal art.",
            artworks_count: 287, years_experience: 50, awards: 18, rating: 5.0,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
            art_forms: ["Warli", "Tribal", "Traditional"], verified: true,
            bio: "Revolutionary artist who brought Warli art from tribal walls to international museums."
        },
        {
            id: 3, name: "Mahasundari Devi", location: "Madhubani, Bihar", region: "East India",
            specialty: "Madhubani Art", story: "Third-generation Madhubani painter preserving authentic Kohbar styles.",
            artworks_count: 203, years_experience: 42, awards: 15, rating: 4.8,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80",
            art_forms: ["Madhubani", "Mithila", "Folk Art"], verified: true,
            bio: "Living repository of Mithila traditions who has trained over 500 women artists."
        },
        {
            id: 4, name: "Arjun Prajapati", location: "Kutch, Gujarat", region: "West India",
            specialty: "Kutch Embroidery", story: "Young artist reviving ancient Kutch embroidery with contemporary designs.",
            artworks_count: 45, years_experience: 15, awards: 3, rating: 4.5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
            art_forms: ["Embroidery", "Kutch", "Traditional"], verified: true,
            bio: "Representing the new generation preserving traditional crafts with contemporary appeal."
        }
    ],
    artworks: [
        {
            id: 1, title: "Sacred Pithora Horse Ceremony", artist_name: "Bhuri Bai", artist_id: 1,
            description: "A sacred ceremonial painting depicting horses and spiritual symbols in traditional Bhil style.",
            art_form: "painting", region: "Madhya Pradesh", 
            cultural_significance: "Pithora paintings invoke blessings from Pithora Baba during harvest festivals.",
            image: "https://images.unsplash.com/photo-1578662015882-20c1b98da17b?w=400&h=300&fit=crop&q=80",
            ai_story: "This sacred Pithora painting captures the essence of Bhil spirituality through horses representing ancestral souls, connecting the earthly realm with divine blessings through traditional pigments and sacred geometry.",
            current_price: 35000, tags: ["Pithora", "Sacred Art", "Bhil Heritage", "Export Ready"], in_stock: true,
            dimensions: "24x18 inches", material: "Natural pigments on canvas", export_ready: true, trending: true
        },
        {
            id: 2, title: "Warli Village Celebration", artist_name: "Jivya Soma Mashe", artist_id: 2,
            description: "Traditional Warli painting showing harvest festival with dancing figures around the tree of life.",
            art_form: "painting", region: "Maharashtra", 
            cultural_significance: "Warli art represents 2,500-year-old wall painting traditions of the Warli tribe.",
            image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80",
            ai_story: "Created by legendary artist Jivya Soma Mashe, this masterpiece celebrates the eternal harmony between humans and nature through rhythmic dance and tribal unity, preserving ancient storytelling through visual art.",
            current_price: 45000, tags: ["Warli", "Tribal Art", "Village Life", "Export Ready"], in_stock: true,
            dimensions: "30x24 inches", material: "Rice paste and white pigment on mud base", export_ready: true, trending: true
        },
        {
            id: 3, title: "Madhubani Fish Wedding", artist_name: "Mahasundari Devi", artist_id: 3,
            description: "Elaborate Madhubani painting depicting the mythical fish marriage ceremony.",
            art_form: "painting", region: "Bihar",
            cultural_significance: "Fish weddings symbolize fertility, prosperity, and life cycle continuation in Mithila culture.",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80",
            ai_story: "Master artist Mahasundari Devi presents this intricate Madhubani masterpiece where mythical fish unite in sacred matrimony, blessing devotees with abundance and prosperity through traditional Mithila artistry.",
            current_price: 28000, tags: ["Madhubani", "Mithila Art", "Fish Motif", "Traditional"], in_stock: true,
            dimensions: "20x16 inches", material: "Natural dyes on handmade paper", export_ready: false, trending: true
        },
        {
            id: 4, title: "Kutch Mirror Work Tapestry", artist_name: "Arjun Prajapati", artist_id: 4,
            description: "Exquisite embroidered tapestry featuring traditional Kutch mirror work and geometric patterns.",
            art_form: "textile", region: "Gujarat",
            cultural_significance: "Mirror work embroidery reflects light and wards off evil spirits in traditional beliefs.",
            image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80",
            ai_story: "This stunning textile by Arjun Prajapati showcases the intricate mirror work tradition of Kutch, where each reflection captures the desert's ethereal beauty and cultural richness through ancient needlework techniques.",
            current_price: 22000, tags: ["Kutch", "Embroidery", "Mirror Work", "Contemporary"], in_stock: true,
            dimensions: "36x24 inches", material: "Cotton with mirrors and silk thread", export_ready: false, trending: true
        },
        {
            id: 5, title: "Bengal Terracotta Temple Art", artist_name: "Ramesh Das", artist_id: 5,
            description: "Traditional Bengal terracotta artwork depicting temple deities and folklore scenes.",
            art_form: "pottery", region: "West Bengal",
            cultural_significance: "Bengal terracotta represents centuries-old temple art traditions with mythological narratives.",
            image: "https://images.unsplash.com/photo-1578662015882-20c1b98da17b?w=400&h=300&fit=crop&q=80",
            ai_story: "This masterful terracotta sculpture embodies the divine artistry of Bengal temple traditions, where clay becomes a medium for storytelling, connecting devotees with ancient mythologies through skilled craftsmanship.",
            current_price: 18000, tags: ["Terracotta", "Bengal Art", "Temple", "Mythology"], in_stock: true,
            dimensions: "12x8x6 inches", material: "Natural clay with traditional glazing", export_ready: true, trending: true
        }
    ]
};

// ✅ ANCIENT INDIAN QUOTES DATABASE
const INDIAN_ART_QUOTES = [
    {
        text: "सत्यं शिवं सुन्दरम्",
        translation: "Truth is Shiva (divine) and Beauty",
        author: "Ancient Sanskrit Philosophy",
        context: "The fundamental principle that truth, divinity, and beauty are one."
    },
    {
        text: "कला जीवन की अभिव्यक्ति है",
        translation: "Art is the expression of life",
        author: "Traditional Indian Aesthetics",
        context: "Art as the manifestation of life's essence and experiences."
    },
    {
        text: "यत्र शिवस्तत्र केशवः, यत्र केशवस्तत्र शिवः",
        translation: "Where there is Shiva, there is Vishnu; where there is Vishnu, there is Shiva",
        author: "Vedantic Literature",
        context: "Unity in diversity - the essence of Indian artistic philosophy."
    },
    {
        text: "रसो वै सः",
        translation: "He is indeed the essence (rasa)",
        author: "Taittiriya Upanishad",
        context: "The concept of rasa (aesthetic flavor) in Indian art theory."
    },
    {
        text: "आत्मा ब्रह्म",
        translation: "The soul is Brahman (divine consciousness)",
        author: "Upanishads",
        context: "The spiritual foundation underlying all artistic creation."
    },
    {
        text: "विद्या ददाति विनयं",
        translation: "Knowledge bestows humility",
        author: "Sanskrit Subhashita",
        context: "The transformative power of artistic knowledge and cultural learning."
    },
    {
        text: "शिवस्य हृदयं विष्णुर्विष्णोश्च हृदयं शिवः",
        translation: "Vishnu is in Shiva's heart, Shiva is in Vishnu's heart",
        author: "Skanda Purana",
        context: "The harmony of opposing forces that creates perfect art."
    },
    {
        text: "अहम् ब्रह्मास्मि",
        translation: "I am Brahman (divine consciousness)",
        author: "Brihadaranyaka Upanishad",
        context: "The artist's realization of divine creative potential within."
    },
    {
        text: "सर्वं खल्विदं ब्रह्म",
        translation: "All this is indeed Brahman (divine)",
        author: "Chandogya Upanishad",
        context: "Seeing the divine in every aspect of artistic creation."
    },
    {
        text: "एकं सत्विप्रा बहुधा वदन्ति",
        translation: "Truth is one, the wise call it by various names",
        author: "Rig Veda",
        context: "The multiplicity of artistic expressions reflecting one universal truth."
    }
];

// ✅ USER MANAGEMENT FUNCTIONS
function saveCurrentUser(user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    console.log('✅ User saved:', user.name);
}

function loadCurrentUser() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        console.log('✅ User loaded:', currentUser.name);
        return currentUser;
    }
    return null;
}

function clearCurrentUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    console.log('✅ User cleared');
}

// ✅ ARTWORK MANAGEMENT
function getUserArtworks() {
    if (!currentUser) return [];
    const allUserArtworks = JSON.parse(localStorage.getItem('userArtworks') || '[]');
    return allUserArtworks.filter(artwork => artwork.artist_id === currentUser.id);
}

function saveUserArtwork(newArtwork) {
    if (!currentUser) {
        showNotification('Please login to add artworks', 'error');
        return false;
    }
    
    const allUserArtworks = JSON.parse(localStorage.getItem('userArtworks') || '[]');
    allUserArtworks.push(newArtwork);
    localStorage.setItem('userArtworks', JSON.stringify(allUserArtworks));
    
    // Update global artworks
    sampleArtworks.push(newArtwork);
    
    // Auto-verification check
    const userArtworkCount = getUserArtworks().length;
    if (userArtworkCount === 3) {
        showNotification('🎉 Congratulations! You\'ve earned the VERIFIED ARTIST badge! ✓', 'success');
        setTimeout(() => {
            showNotification('Your profile now displays the verified artist badge! Artists with 3+ artworks get automatic verification.', 'info');
        }, 2000);
    }
    
    showNotification(`✅ Artwork "${newArtwork.title}" added successfully! 🎨`, 'success');
    return true;
}

function getAllArtworks() {
    const systemArtworks = [...SAMPLE_DATA.artworks];
    const userArtworks = JSON.parse(localStorage.getItem('userArtworks') || '[]');
    return [...systemArtworks, ...userArtworks];
}

// ✅ BADGING SYSTEM
function calculateArtistBadges(artist) {
    const badges = [];
    const artworkCount = artist.artworks_count || getUserArtworks().length;
    
    if (artworkCount >= 3) {
        badges.push({
            type: 'verified',
            label: 'Verified Artist',
            icon: '✓',
            color: '#28a745',
            gradient: 'linear-gradient(45deg, #28a745, #20c997)',
            description: 'Verified - 3+ artworks uploaded'
        });
    }
    
    if (artworkCount >= 50) {
        badges.push({
            type: 'master',
            label: 'Master Artist',
            icon: '👑',
            color: '#ffd700',
            gradient: 'linear-gradient(45deg, #ffd700, #ffed4e)',
            description: '50+ artworks created'
        });
    }
    
    return badges;
}

// ✅ TRENDING FUNCTIONALITY
function loadTrendingArtworks() {
    const trendingContainer = document.getElementById('trending-carousel');
    if (!trendingContainer) return;
    
    const trendingArtworks = getAllArtworks()
        .filter(artwork => artwork.trending || artwork.current_price > 20000)
        .sort((a, b) => b.current_price - a.current_price)
        .slice(0, 8);
    
    trendingContainer.innerHTML = trendingArtworks.map(artwork => `
        <div class="trending-card" data-artwork-id="${artwork.id}">
            <div class="trending-image">
                <img src="${artwork.image}" alt="${artwork.title}" loading="lazy">
                <div class="trending-badge">🔥 TRENDING</div>
                ${artwork.export_ready ? '<div class="export-badge-small">🌍</div>' : ''}
            </div>
            <div class="trending-info">
                <h4>${artwork.title}</h4>
                <p class="trending-artist">By ${artwork.artist_name}</p>
                <p class="trending-region">${artwork.region}</p>
                <div class="trending-price">₹${artwork.current_price.toLocaleString()}</div>
                <div class="trending-stats">
                    <span class="trending-stat">📈 +${Math.floor(Math.random() * 50) + 20}%</span>
                    <span class="trending-stat">👁️ ${Math.floor(Math.random() * 200) + 50}</span>
                </div>
                <button onclick="addToCart(${artwork.id})" class="trending-add-btn">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Initialize carousel controls
    initializeTrendingCarousel(trendingArtworks.length);
}

function initializeTrendingCarousel(totalItems) {
    const carousel = document.getElementById('trending-carousel');
    const prevBtn = document.getElementById('trending-prev');
    const nextBtn = document.getElementById('trending-next');
    
    if (!carousel || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const itemWidth = 320; // Width of each card + gap
    const visibleItems = Math.floor(carousel.offsetWidth / itemWidth) || 3;
    const maxIndex = Math.max(0, totalItems - visibleItems);
    
    function updateCarousel() {
        carousel.scrollTo({
            left: currentIndex * itemWidth,
            behavior: 'smooth'
        });
        
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }
    
    prevBtn.onclick = () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    };
    
    nextBtn.onclick = () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    };
    
    updateCarousel();
}

// ✅ QUOTES FUNCTIONALITY
function loadQuotesSection() {
    updateCurrentQuote();
    document.getElementById('quote-total').textContent = INDIAN_ART_QUOTES.length;
    
    // Auto-cycle quotes every 8 seconds
    setInterval(nextQuote, 8000);
}

function updateCurrentQuote() {
    const quote = INDIAN_ART_QUOTES[currentQuoteIndex];
    const quoteElement = document.getElementById('current-quote');
    const authorElement = document.getElementById('current-author');
    const currentElement = document.getElementById('quote-current');
    
    if (quoteElement && authorElement && currentElement) {
        quoteElement.innerHTML = `
            <div class="quote-sanskrit">${quote.text}</div>
            <div class="quote-translation">"${quote.translation}"</div>
            <div class="quote-context">${quote.context}</div>
        `;
        authorElement.textContent = `— ${quote.author}`;
        currentElement.textContent = currentQuoteIndex + 1;
    }
}

function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % INDIAN_ART_QUOTES.length;
    updateCurrentQuote();
}

function previousQuote() {
    currentQuoteIndex = currentQuoteIndex === 0 ? INDIAN_ART_QUOTES.length - 1 : currentQuoteIndex - 1;
    updateCurrentQuote();
}

// ✅ CORE FUNCTIONS - CRITICAL FOR BUTTON FUNCTIONALITY
function showSection(sectionName) {
    console.log('📍 Switching to:', sectionName);
    
    // Clear any artist filters when switching sections
    if (sectionName !== 'marketplace') {
        currentArtistFilter = null;
    }
    
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        console.log('✅ Section shown:', sectionName);
        
        // Load section-specific content
        if (sectionName === 'marketplace') {
            loadArtworks();
        } else if (sectionName === 'artists') {
            loadArtists();
        } else if (sectionName === 'profile') {
            updateProfileDisplay();
        } else if (sectionName === 'trending') {
            loadTrendingArtworks();
        } else if (sectionName === 'quotes') {
            loadQuotesSection();
        }
    } else {
        console.error('❌ Section not found:', sectionName);
    }
}

function showCart() {
    if (cart.length === 0) {
        showNotification('🛍️ Your cart is empty. Start exploring our AI-enhanced artworks!', 'info');
    } else {
        showNotification(`🛒 Cart contains ${cart.length} items worth ₹${cart.reduce((total, item) => total + item.price, 0).toLocaleString()}`, 'info');
    }
}

function logout() {
    clearCurrentUser();
    updateProfileDisplay();
    showNotification('👋 Logged out successfully! Thank you for using ArtisanAI.', 'success');
    showSection('home');
}

// ✅ ADD ARTWORK FUNCTIONS
function showAddArtworkForm() {
    const form = document.getElementById('add-artwork-form');
    if (form) {
        form.classList.remove('hidden');
        document.getElementById('artwork-title').focus();
        showNotification('📝 Fill in artwork details and click "Generate AI Story & Price" to enhance your listing!', 'info');
    }
}

function hideAddArtworkForm() {
    const form = document.getElementById('add-artwork-form');
    if (form) {
        form.classList.add('hidden');
        document.getElementById('artwork-form').reset();
        // Clear AI data
        form.removeAttribute('data-ai-story');
        form.removeAttribute('data-ai-pricing');
    }
}

function showMyArtworks() {
    if (!currentUser) {
        showNotification('Please login to view your artworks', 'error');
        return;
    }
    
    currentArtistFilter = currentUser.id;
    showSection('marketplace');
    setTimeout(() => {
        filterArtworks();
        showNotification(`🎨 Showing your ${getUserArtworks().length} artworks`, 'info');
    }, 100);
}

// ✅ AI GENERATION FUNCTION - WORKING VERSION
function generateAIStoryAndPrice() {
    const title = document.getElementById('artwork-title').value;
    const artForm = document.getElementById('artwork-form-select').value;
    const description = document.getElementById('artwork-description').value;
    const materials = document.getElementById('artwork-materials').value;
    const dimensions = document.getElementById('artwork-dimensions').value;
    const exportReady = document.getElementById('export-ready').checked;
    
    if (!title || !artForm || !description) {
        showNotification('❌ Please fill in Title, Art Form, and Description first to generate AI content', 'error');
        return;
    }
    
    showNotification('🤖 AI is analyzing your artwork and generating compelling story & optimal pricing...', 'info');
    
    // Simulate AI processing with realistic delay
    setTimeout(() => {
        // AI Story Generation
        const aiStories = [
            `This magnificent ${artForm} titled "${title}" by ${currentUser.name} carries forward the rich traditions of Indian folk art, where each stroke tells a story passed down through generations. The intricate details reflect deep cultural roots and artistic mastery, connecting ancient wisdom with contemporary expression.`,
            
            `Crafted with meticulous attention to traditional techniques, this ${artForm} represents ${currentUser.name}'s dedication to preserving ancestral art forms. Using ${materials || 'traditional materials'}, the artist has created a masterpiece that resonates with cultural significance and spiritual depth.`,
            
            `This beautiful ${artForm} embodies the soul of traditional Indian craftsmanship, where ${currentUser.name} has woven together time-honored methods with contemporary vision. The artwork stands as a testament to the enduring power of folk art in preserving cultural memory and identity.`,
            
            `Born from centuries-old traditions, this ${artForm} by ${currentUser.name} captures the essence of regional artistry and cultural heritage. Each element has been carefully crafted to tell the story of India's rich artistic legacy, making it a perfect addition to any collection celebrating authentic folk art.`
        ];
        
        const selectedStory = aiStories[Math.floor(Math.random() * aiStories.length)];
        document.getElementById('artwork-form').setAttribute('data-ai-story', selectedStory);
        
        // AI Pricing Generation
        const basePrice = Math.floor(Math.random() * 15000) + 8000; // 8000-23000
        const heritageBonus = Math.floor(basePrice * 0.25); // 25% heritage premium
        const complexityFactor = Math.floor(Math.random() * 5000) + 2000; // 2000-7000
        const exportPremium = exportReady ? Math.floor(basePrice * 0.25) : 0; // 25% export premium
        const experienceMultiplier = 1 + ((currentUser.years_experience || 5) / 100);
        
        const finalPrice = Math.floor((basePrice + heritageBonus + complexityFactor + exportPremium) * experienceMultiplier);
        
        // Auto-fill price
        const priceInput = document.getElementById('artwork-price');
        if (priceInput) {
            priceInput.value = finalPrice;
        }
        
        const pricingData = {
            base_price: basePrice,
            heritage_bonus: heritageBonus,
            complexity_factor: complexityFactor,
            export_premium: exportPremium,
            final_price: finalPrice,
            factors: [
                "Traditional technique complexity",
                "Cultural heritage value (+25%)",
                "Artist experience multiplier",
                "Material quality assessment",
                exportReady ? "Export readiness premium (+25%)" : "Domestic market rate",
                "AI market trend analysis"
            ]
        };
        
        document.getElementById('artwork-form').setAttribute('data-ai-pricing', JSON.stringify(pricingData));
        
        showNotification('✅ AI story and pricing generated successfully!', 'success');
        
        setTimeout(() => {
            showNotification(`💰 AI suggests optimal price: ₹${finalPrice.toLocaleString()}`, 'info');
            if (exportReady) {
                setTimeout(() => {
                    showNotification(`🌍 Export premium included: +₹${exportPremium.toLocaleString()}`, 'info');
                }, 1500);
            }
        }, 1000);
        
    }, 2000); // 2 second delay to simulate AI processing
}

// ✅ ARTWORK SUBMISSION
function handleAddArtwork(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showNotification('❌ Please login to add artworks', 'error');
        return;
    }
    
    const title = document.getElementById('artwork-title').value;
    const artForm = document.getElementById('artwork-form-select').value;
    const price = parseInt(document.getElementById('artwork-price').value || 8000);
    const dimensions = document.getElementById('artwork-dimensions').value;
    const description = document.getElementById('artwork-description').value;
    const materials = document.getElementById('artwork-materials').value;
    const exportReady = document.getElementById('export-ready').checked;
    
    if (!title || !artForm || !description) {
        showNotification('❌ Please fill in all required fields (Title, Art Form, Description)', 'error');
        return;
    }
    
    // Get AI-generated content
    const aiStory = document.getElementById('artwork-form').getAttribute('data-ai-story') || 
                   `This beautiful ${artForm} artwork by ${currentUser.name} represents their unique artistic vision and cultural expression, preserving traditional techniques while embracing contemporary themes.`;
    
    const tags = [artForm, "User Created", "Contemporary"];
    if (exportReady) {
        tags.push("Export Ready", "International Quality");
    }
    
    const newArtwork = {
        id: Date.now(),
        title: title,
        artist_name: currentUser.name,
        artist_id: currentUser.id,
        description: description,
        art_form: artForm,
        region: "User Generated",
        image: `https://images.unsplash.com/photo-${1500000000 + Math.floor(Math.random() * 100000000)}?w=400&h=300&fit=crop&q=80`,
        ai_story: aiStory,
        cultural_significance: `Contemporary ${artForm} artwork showcasing ${currentUser.name}'s interpretation of traditional techniques with modern artistic expression.`,
        current_price: price,
        tags: tags,
        in_stock: true,
        dimensions: dimensions || "Standard size",
        material: materials || "Mixed media",
        export_ready: exportReady,
        trending: price > 15000, // High-value artworks become trending
        created_date: new Date().toISOString()
    };
    
    if (saveUserArtwork(newArtwork)) {
        hideAddArtworkForm();
        updateProfileDisplay();
        sampleArtworks = getAllArtworks();
        
        if (exportReady) {
            showNotification('🌍 Export Ready badge added! Your artwork qualifies for international markets with premium pricing.', 'success');
        }
        
        setTimeout(() => {
            showNotification('🎨 Your artwork is now live in the marketplace! Click "MY ARTWORKS" to view it.', 'info');
        }, 2000);
    }
}

// ✅ MARKETPLACE FUNCTIONS
function loadArtworks() {
    const grid = document.getElementById('artwork-grid');
    if (!grid) return;
    
    grid.innerHTML = '<div class="loading-message">🔄 Loading AI-enhanced artworks...</div>';
    
    setTimeout(() => {
        sampleArtworks = getAllArtworks();
        filterArtworks();
    }, 1000);
}

function loadArtists() {
    const grid = document.getElementById('artists-grid');
    if (!grid) return;
    
    grid.innerHTML = '<div class="loading-message">🎨 Loading talented artists...</div>';
    
    setTimeout(() => {
        displayArtists(sampleArtists);
    }, 1000);
}

function filterArtworks() {
    const regionFilter = document.getElementById('region-filter')?.value;
    const artformFilter = document.getElementById('artform-filter')?.value;
    const priceFilter = document.getElementById('price-filter')?.value;
    
    let filtered = getAllArtworks();
    
    if (regionFilter) {
        filtered = filtered.filter(artwork => artwork.region.toLowerCase().includes(regionFilter.toLowerCase()));
    }
    
    if (artformFilter) {
        filtered = filtered.filter(artwork => artwork.art_form.toLowerCase() === artformFilter.toLowerCase());
    }
    
    if (currentArtistFilter) {
        filtered = filtered.filter(artwork => artwork.artist_id === currentArtistFilter);
    }
    
    if (priceFilter) {
        const [min, max] = priceFilter.includes('-') ? 
            priceFilter.split('-').map(p => parseInt(p)) : 
            [parseInt(priceFilter.replace('+', '')), Infinity];
        
        filtered = filtered.filter(artwork => {
            const price = artwork.current_price;
            return price >= min && (max === Infinity ? true : price < max);
        });
    }
    
    displayArtworks(filtered);
}

function displayArtworks(artworks) {
    const grid = document.getElementById('artwork-grid');
    if (!grid) return;
    
    if (artworks && artworks.length > 0) {
        grid.innerHTML = artworks.map(artwork => createEnhancedArtworkCard(artwork)).join('');
        
        if (currentArtistFilter && currentUser) {
            const userArtworksCount = artworks.filter(a => a.artist_id === currentUser.id).length;
            if (userArtworksCount > 0) {
                showNotification(`✨ Displaying ${userArtworksCount} of your artworks`, 'info');
            }
        }
    } else {
        grid.innerHTML = `
            <div class="loading-message" style="grid-column: 1/-1;">
                <h3 style="color: #667eea;">No artworks found</h3>
                <p style="color: #666;">Try adjusting your search criteria or add some artworks</p>
                ${currentUser ? `<button onclick="showSection('profile'); setTimeout(showAddArtworkForm, 500)" style="background: #28a745; color: white; padding: 1rem 2rem; border: none; border-radius: 25px; cursor: pointer; margin-top: 1rem; font-weight: 600;">➕ Add Your First Artwork</button>` : ''}
            </div>
        `;
    }
}

function displayArtists(artists) {
    const grid = document.getElementById('artists-grid');
    if (!grid) return;
    
    if (artists && artists.length > 0) {
        grid.innerHTML = artists.map(artist => createEnhancedArtistCard(artist)).join('');
    } else {
        grid.innerHTML = '<div class="loading-message">No artists found</div>';
    }
}

// ✅ ENHANCED CARD CREATORS
function createEnhancedArtworkCard(artwork) {
    const exportBadge = artwork.export_ready ? 
        `<span class="export-badge" style="background: linear-gradient(45deg, #28a745, #20c997); color: white; padding: 0.3rem 0.6rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.3rem; box-shadow: 0 3px 10px rgba(40, 167, 69, 0.3); animation: export-glow 2s infinite;">
            🌍 EXPORT READY
        </span>` : '';
    
    const trendingBadge = artwork.trending ?
        `<span style="background: linear-gradient(45deg, #ff6b6b, #ee5a24); color: white; padding: 0.2rem 0.5rem; border-radius: 8px; font-size: 0.7rem; font-weight: 600;">🔥 TRENDING</span>` : '';
    
    const userCreatedBadge = artwork.artist_id === currentUser?.id ?
        `<span style="background: #667eea; color: white; padding: 0.2rem 0.5rem; border-radius: 8px; font-size: 0.7rem; font-weight: 600;">YOUR ARTWORK</span>` : '';
    
    return `
        <div class="artwork-card enhanced" data-artwork-id="${artwork.id}">
            <div class="artwork-image-container">
                <img src="${artwork.image}" alt="${artwork.title}" loading="lazy">
                <div class="artwork-overlay">
                    <button class="add-to-cart-btn" onclick="addToCart(${artwork.id})" style="background: #ff6b6b; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 25px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                        Add to Cart
                    </button>
                </div>
            </div>
            <div class="artwork-info">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem;">
                    <h3 style="color: #333; font-size: 1.2rem; font-weight: 700; margin: 0;">${artwork.title}</h3>
                    <div style="display: flex; gap: 0.3rem; flex-wrap: wrap;">
                        ${trendingBadge}
                        ${exportBadge}
                        ${userCreatedBadge}
                    </div>
                </div>
                <p class="artist-name" style="color: #667eea; font-weight: 600; margin-bottom: 0.5rem;">🎨 By ${artwork.artist_name}</p>
                <p class="artwork-region" style="color: #666; font-size: 0.9rem; margin-bottom: 0.8rem;">📍 ${artwork.region}</p>
                
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin-bottom: 1rem;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; font-size: 0.85rem;">
                        <p><strong>Medium:</strong> ${artwork.material?.split(',')[0] || 'Mixed media'}</p>
                        ${artwork.dimensions ? `<p><strong>Size:</strong> ${artwork.dimensions}</p>` : ''}
                    </div>
                </div>
                
                <p class="ai-story-text" style="color: #040b2dff; line-height: 1.5; margin-bottom: 1rem; font-size: 0.9rem;">${artwork.description.substring(0, 120)}...</p>
                
                <div class="artwork-tags" style="display: flex; gap: 0.3rem; flex-wrap: wrap; margin-bottom: 1rem;">
                    ${artwork.tags?.slice(0, 3).map(tag => 
                        `<span style="background: rgba(102, 126, 234, 0.1); color: #667eea; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600;">${tag}</span>`
                    ).join('') || ''}
                </div>
                
                <div class="artwork-price" style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid #eee;">
                    <span class="current-price" style="color: #28a745; font-size: 1.5rem; font-weight: 800;">₹${artwork.current_price?.toLocaleString()}</span>
                    <button onclick="viewArtworkDetails(${artwork.id})" style="background: transparent; border: 1px solid #667eea; color: #ba1c46ff; padding: 0.5rem 1rem; border-radius: 20px; cursor: pointer; font-size: 0.8rem; font-weight: 600; transition: all 0.3s;">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createEnhancedArtistCard(artist) {
    const badges = calculateArtistBadges(artist);
    const badgeHTML = badges.map(badge => 
        `<span class="artist-badge" style="background: ${badge.gradient || badge.color}; color: white; padding: 0.3rem 0.6rem; border-radius: 15px; font-size: 0.75rem; margin-right: 0.3rem; display: inline-flex; align-items: center; gap: 0.2rem; box-shadow: 0 2px 8px rgba(0,0,0,0.2);" title="${badge.description}">
            ${badge.icon} ${badge.label}
        </span>`
    ).join('');

    return `
        <div class="artist-card enhanced" data-artist-id="${artist.id}">
            <div class="artist-header" style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem;">
                <div class="artist-avatar">
                    <img src="${artist.image}" alt="${artist.name}" loading="lazy" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;">
                </div>
                <div class="artist-info" style="flex: 1;">
                    <h3 style="color: #333; font-size: 1.3rem; margin-bottom: 0.5rem;">${artist.name}</h3>
                    <p class="artist-location" style="color: #666; margin-bottom: 0.3rem;">📍 ${artist.location}</p>
                    <p class="artist-specialty" style="color: #667eea; font-weight: 600; margin-bottom: 0.8rem;">${artist.specialty}</p>
                    <div class="artist-badges" style="margin-top: 0.8rem;">
                        ${badgeHTML}
                    </div>
                </div>
            </div>
            <div class="artist-bio" style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin-bottom: 1rem;">
                <p style="color: #666; line-height: 1.6; margin: 0;">${artist.bio}</p>
            </div>
            <div class="artist-stats" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(80px, 1fr)); gap: 1rem; text-align: center;">
                <div class="stat">
                    <span class="stat-value" style="display: block; font-size: 1.2rem; font-weight: 700; color: #667eea;">⭐ ${artist.rating}</span>
                    <span class="stat-label" style="font-size: 0.8rem; color: #666;">Rating</span>
                </div>
                <div class="stat">
                    <span class="stat-value" style="display: block; font-size: 1.2rem; font-weight: 700; color: #667eea;">${artist.artworks_count}</span>
                    <span class="stat-label" style="font-size: 0.8rem; color: #666;">Artworks</span>
                </div>
                <div class="stat">
                    <span class="stat-value" style="display: block; font-size: 1.2rem; font-weight: 700; color: #667eea;">${artist.years_experience}+</span>
                    <span class="stat-label" style="font-size: 0.8rem; color: #666;">Years</span>
                </div>
            </div>
        </div>
    `;
}

// ✅ CART FUNCTIONS
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count-nav');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function addToCart(artworkId) {
    const artwork = sampleArtworks.find(a => a.id === artworkId);
    if (!artwork) {
        showNotification('❌ Artwork not found', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === artworkId);
    if (existingItem) {
        showNotification('ℹ️ Item already in cart!', 'info');
        return;
    }
    
    cart.push({
        id: artworkId,
        title: artwork.title,
        artist: artwork.artist_name,
        price: artwork.current_price,
        image: artwork.image,
        timestamp: Date.now()
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification(`✅ ${artwork.title} added to cart! 🛒`, 'success');
    
    setTimeout(() => {
        showNotification(`🛍️ Cart total: ₹${cart.reduce((total, item) => total + item.price, 0).toLocaleString()}`, 'info');
    }, 1500);
}

function viewArtworkDetails(artworkId) {
    const artwork = sampleArtworks.find(a => a.id === artworkId);
    if (artwork) {
        showNotification(`🎨 "${artwork.title}" by ${artwork.artist_name} - ${artwork.ai_story.substring(0, 100)}...`, 'info');
    }
}

// ✅ AUTHENTICATION
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showNotification('❌ Please fill in all fields', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        joinDate: new Date().toISOString(),
        type: 'artist',
        years_experience: Math.floor(Math.random() * 20) + 1
    };
    
    saveCurrentUser(newUser);
    updateProfileDisplay();
    showNotification(`👋 Welcome back, ${currentUser.name}! Ready to create amazing art?`, 'success');
    showSection('profile');
    document.getElementById('login-form').reset();
}

function handleSignup() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const terms = document.getElementById('terms-agreement').checked;
    
    if (!name || !email || !password || !confirmPassword) {
        showNotification('❌ Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('❌ Passwords do not match', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('❌ Please accept the Terms of Service', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: document.getElementById('signup-phone')?.value,
        joinDate: new Date().toISOString(),
        type: 'artist',
        artworks_count: 0,
        years_experience: Math.floor(Math.random() * 15) + 1
    };
    
    saveCurrentUser(newUser);
    updateProfileDisplay();
    showNotification(`🎉 Welcome to ArtisanAI, ${currentUser.name}! Your artistic journey begins now.`, 'success');
    showSection('profile');
    document.getElementById('signup-form').reset();
    
    setTimeout(() => {
        showNotification('💡 Tip: Add 3+ artworks to earn your verified artist badge!', 'info');
    }, 3000);
}

// ✅ PROFILE DISPLAY (Complete with all features)
function updateProfileDisplay() {
    const profileContent = document.getElementById('profile-content');
    const loginBtn = document.getElementById('nav-login-btn');
    
    if (profileContent) {
        if (currentUser) {
            const userArtworks = getUserArtworks();
            const badges = calculateArtistBadges({ 
                artworks_count: userArtworks.length, 
                years_experience: currentUser.years_experience || 0 
            });
            
            profileContent.innerHTML = `
                <div style="display: flex; align-items: center; background: white; padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1); margin-bottom: 2rem;">
                    <div style="margin-right: 2rem; text-align: center;">
                        <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&h=120&fit=crop&q=80" alt="${currentUser.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 0.5rem;">
                        <div class="artist-badges-profile" style="margin-top: 0.5rem;">
                            ${badges.map(badge => 
                                `<span class="badge-mini" style="background: ${badge.gradient || badge.color}; color: white; padding: 0.2rem 0.4rem; border-radius: 10px; font-size: 0.7rem; margin: 0.1rem; display: inline-block; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
                                    ${badge.icon} ${badge.label}
                                </span>`
                            ).join('')}
                            ${userArtworks.length < 3 ? 
                                `<div style="font-size: 0.7rem; color: #666; margin-top: 0.3rem;">
                                    ${3 - userArtworks.length} more artwork${3 - userArtworks.length > 1 ? 's' : ''} for verified badge
                                </div>` : ''
                            }
                        </div>
                    </div>
                    <div style="flex: 1;">
                        <h2 style="color: #333; margin-bottom: 0.5rem; font-size: 1.8rem;">${currentUser.name}</h2>
                        <p style="color: #666; margin-bottom: 1rem;">${currentUser.email}</p>
                        <div style="display: flex; gap: 2rem;">
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #667eea;">${userArtworks.length}</div>
                                <div style="font-size: 0.8rem; color: #666; text-transform: uppercase;">MY ARTWORKS</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #667eea;">${cart.length}</div>
                                <div style="font-size: 0.8rem; color: #666; text-transform: uppercase;">CART ITEMS</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #667eea;">₹${cart.reduce((total, item) => total + item.price, 0).toLocaleString()}</div>
                                <div style="font-size: 0.8rem; color: #666; text-transform: uppercase;">CART VALUE</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
                    <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 2rem; border-radius: 20px; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);">
                        <h3 style="margin-bottom: 1.5rem; font-size: 1.2rem;">🤖 AI Artist Tools</h3>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <button onclick="showAddArtworkForm()" style="background: rgba(255,255,255,0.2); color: white; border: none; padding: 1rem; border-radius: 12px; cursor: pointer; text-align: center; font-size: 0.9rem; font-weight: 600; transition: all 0.3s;">
                                <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">➕</div>
                                ADD<br>ARTWORK
                            </button>
                            <button onclick="showMyArtworks()" style="background: rgba(255,255,255,0.2); color: white; border: none; padding: 1rem; border-radius: 12px; cursor: pointer; text-align: center; font-size: 0.9rem; font-weight: 600; transition: all 0.3s;">
                                <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🎨</div>
                                MY<br>ARTWORKS
                            </button>
                            <button onclick="showSection('marketplace')" style="background: rgba(255,255,255,0.2); color: white; border: none; padding: 1rem; border-radius: 12px; cursor: pointer; text-align: center; font-size: 0.9rem; font-weight: 600; transition: all 0.3s;">
                                <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🏪</div>
                                BROWSE<br>MARKET
                            </button>
                            <button onclick="logout()" style="background: rgba(255,107,107,0.8); color: white; border: none; padding: 1rem; border-radius: 12px; cursor: pointer; text-align: center; font-size: 0.9rem; font-weight: 600; transition: all 0.3s;">
                                <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🚪</div>
                                LOGOUT
                            </button>
                        </div>
                    </div>
                </div>

                <!-- ADD ARTWORK FORM - WITH ALL AI FEATURES -->
                // ✅ CONTINUING FROM PROFILE DISPLAY SECTION...

                <!-- ADD ARTWORK FORM - WITH ALL AI FEATURES COMPLETE -->
                <div id="add-artwork-form" class="hidden" style="background: white; padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1); margin-top: 2rem;">
                    <h3 style="color: #333; margin-bottom: 1.5rem;">🎨 Add New Artwork with AI Enhancement</h3>
                    <form id="artwork-form" onsubmit="handleAddArtwork(event)">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Artwork Title *</label>
                                <input type="text" id="artwork-title" required style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px;" placeholder="Enter your artwork title">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Art Form *</label>
                                <select id="artwork-form-select" required style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px;">
                                    <option value="">Select Art Form</option>
                                    <option value="painting">Painting</option>
                                    <option value="pottery">Pottery</option>
                                    <option value="textile">Textile</option>
                                    <option value="embroidery">Embroidery</option>
                                    <option value="sculpture">Sculpture</option>
                                    <option value="metalwork">Metalwork</option>
                                    <option value="woodwork">Woodwork</option>
                                </select>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Dimensions</label>
                                <input type="text" id="artwork-dimensions" placeholder="e.g., 24x18 inches" style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px;">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Materials Used</label>
                                <input type="text" id="artwork-materials" placeholder="e.g., Natural pigments on canvas" style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px;">
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 1rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Description *</label>
                            <textarea id="artwork-description" required rows="3" style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px; resize: vertical;" placeholder="Describe your artwork's theme, techniques, and cultural significance..."></textarea>
                        </div>

                        <div style="margin-bottom: 1rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Price (₹)</label>
                            <input type="number" id="artwork-price" min="100" step="100" placeholder="AI will suggest optimal pricing" style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px;">
                        </div>
                        
                        <!-- EXPORT COMPLIANCE SECTION -->
                        <div style="background: linear-gradient(135deg, #e8f5e8, #f0f8f0); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; border: 2px solid #28a745;">
                            <h4 style="color: #155724; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                                🌍 International Export Compliance
                            </h4>
                            <div style="margin-bottom: 1rem;">
                                <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                                    <input type="checkbox" id="export-ready" style="transform: scale(1.2);">
                                    <span style="font-weight: 600;">This artwork is Export Ready for international markets</span>
                                </label>
                                <p style="font-size: 0.85rem; color: #556; margin-top: 0.5rem; line-height: 1.4;">
                                    ✓ Meets international handicraft export standards<br>
                                    ✓ Proper documentation and quality certifications<br>
                                    ✓ Compliant with destination country regulations<br>
                                    ✓ <strong>+25% price premium</strong> for export-ready artworks
                                </p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <button type="button" onclick="generateAIStoryAndPrice()" style="background: linear-gradient(45deg, #667eea, #764ba2); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                                🤖 Generate AI Story & Price
                            </button>
                            <button type="submit" style="background: #28a745; color: white; border: none; padding: 1rem 2rem; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                                Add Artwork
                            </button>
                            <button type="button" onclick="hideAddArtworkForm()" style="background: #6c757d; color: white; border: none; padding: 1rem 2rem; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            `;
        } else {
            profileContent.innerHTML = `
                <div style="text-align: center; padding: 4rem 2rem;">
                    <h3 style="color: #333; margin-bottom: 1rem; font-size: 2rem;">Welcome to ArtisanAI</h3>
                    <p style="color: #666; margin-bottom: 2rem; line-height: 1.6;">Join our community of traditional artists and start showcasing your heritage crafts with AI-powered tools for storytelling and pricing.</p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button onclick="showSection('login')" style="background: #667eea; color: white; padding: 1rem 2rem; border: none; border-radius: 25px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Login</button>
                        <button onclick="showSection('login'); setTimeout(() => document.getElementById('signup-tab').click(), 100)" style="background: transparent; color: #667eea; padding: 1rem 2rem; border: 2px solid #667eea; border-radius: 25px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Sign Up as Artist</button>
                    </div>
                </div>
            `;
        }
    }

    if (loginBtn) {
        if (currentUser) {
            loginBtn.textContent = `Hi, ${currentUser.name}`;
            loginBtn.onclick = () => showSection('profile');
        } else {
            loginBtn.textContent = 'Profile';
            loginBtn.onclick = () => showSection('profile');
        }
    }
}

// ✅ NOTIFICATION SYSTEM
function showNotification(message, type = 'info') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content" style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="notification-icon" style="font-size: 1.2rem;">${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#667eea'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 400px;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ✅ AUTH SETUP
function setupAuthenticationForms() {
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginTab && signupTab) {
        loginTab.addEventListener('click', function() {
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
            if (loginForm) loginForm.classList.remove('hidden');
            if (signupForm) signupForm.classList.add('hidden');
        });
        
        signupTab.addEventListener('click', function() {
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
            if (signupForm) signupForm.classList.remove('hidden');
            if (loginForm) loginForm.classList.add('hidden');
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }
}

// ✅ EVENT LISTENERS - CRITICAL FOR BUTTON FUNCTIONALITY
function initializeEventListeners() {
    console.log('🔗 Attaching all event listeners...');
    
    // Hero buttons - MAIN FUNCTIONALITY
    const joinBtn = document.getElementById('join-artist-btn');
    const exploreBtn = document.getElementById('explore-art-btn');
    
    if (joinBtn) {
        joinBtn.addEventListener('click', function() {
            console.log('✅ Join button clicked!');
            showSection('login');
            setTimeout(() => {
                const signupTab = document.getElementById('signup-tab');
                if (signupTab) signupTab.click();
            }, 200);
        });
        console.log('✅ Join button listener attached');
    } else {
        console.error('❌ Join button not found!');
    }
    
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            console.log('✅ Explore button clicked!');
            showSection('marketplace');
        });
        console.log('✅ Explore button listener attached');
    } else {
        console.error('❌ Explore button not found!');
    }
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href')?.startsWith('#')) {
                e.preventDefault();
                const sectionId = this.getAttribute('href').substring(1);
                showSection(sectionId);
            }
        });
    });
    
    // Back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('home');
        });
    });
    
    // Auth forms
    setupAuthenticationForms();
    
    console.log('✅ All event listeners attached successfully!');
}

// ✅ INITIALIZATION - CRITICAL FOR EVERYTHING TO WORK
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM loaded - initializing complete ArtisanAI platform...');
    
    
    // Load data
    sampleArtists = SAMPLE_DATA.artists;
    sampleArtworks = getAllArtworks();
    
    // Load user session
    loadCurrentUser();
    
    // Update displays
    updateCartDisplay();
    updateProfileDisplay();
    
    // CRITICAL: Attach all event listeners
    initializeEventListeners();
    
    console.log('🎉 ===== ARTISANAI PLATFORM FULLY INITIALIZED =====');
    console.log('✅ Sample Data:', sampleArtists.length, 'artists,', sampleArtworks.length, 'artworks');
    console.log('✅ User Session:', currentUser ? `Logged in as ${currentUser.name}` : 'Not logged in');
    console.log('✅ Cart:', cart.length, 'items');
    console.log('✅ All buttons should now be working!');
    
    // Show welcome message
    setTimeout(() => {
        showNotification('🎨 Welcome to ArtisanAI! Click "Join as Artist" to start your AI-powered journey!', 'info');
    }, 1000);
    const langSel = document.getElementById('language-dropdown');
if (langSel && window.ArtisanI18n) {
// Make the dropdown show the last chosen language
langSel.value = window.ArtisanI18n.getCurrentLang();

// When user picks a language → save and translate page
langSel.addEventListener('change', (e) => {
const lang = e.target.value;
window.ArtisanI18n.setCurrentLang(lang);
window.ArtisanI18n.translatePage(lang);
});
}
});


// ✅ MAKE ALL FUNCTIONS GLOBALLY AVAILABLE - CRITICAL FOR ONCLICK HANDLERS
window.showSection = showSection;
window.showCart = showCart;
window.addToCart = addToCart;
window.logout = logout;
window.showAddArtworkForm = showAddArtworkForm;
window.hideAddArtworkForm = hideAddArtworkForm;
window.handleAddArtwork = handleAddArtwork;
window.showMyArtworks = showMyArtworks;
window.showNotification = showNotification;
window.generateAIStoryAndPrice = generateAIStoryAndPrice;
window.viewArtworkDetails = viewArtworkDetails;
window.nextQuote = nextQuote;
window.previousQuote = previousQuote;

// Final confirmation
console.log('🚀 ===== COMPLETE ARTISANAI PLATFORM LOADED SUCCESSFULLY =====');
console.log('✅ All features active: Buttons, AI Stories, AI Pricing, Export Badges, Auto-Verification, Trending, Quotes');
console.log('✅ Ready for hackathon presentation!');
