  // ====================== HOUSE OF HEENA - SCRIPT.JS ======================

gsap.registerPlugin(ScrollTrigger);


let currentImageIndex = 0;
let currentGalleryImages = [];
let touchStartX = 0;
let touchEndX = 0;
// ==================== SERVICE GALLERY ====================

let currentServiceImages = [];
let currentServiceImageIndex = 0;
let selectedServiceForBooking = "";
// ==================== SERVICES ====================
const services = [
{
    title: "Bridal Makeup",

    cover: "assets/services/bridal/bridal.webp",

    images: [
        "assets/services/bridal/bridal.webp",
        "assets/services/bridal/bride1.webp",
        "assets/services/bridal/bride2.webp"
    ],

    desc: "Luxury bridal makeup in Patna for weddings, receptions, and special celebrations, tailored to create an elegant, long-lasting bridal look.",

    duration: "3–4 Hours",

    popular: true,

    tag: "HD • Airbrush • Traditional"
},

{
    title: "Hair Styling",

    cover: "assets/services/hair/hair2.webp",

    images: [
        "assets/services/hair/hair.webp",
        "assets/services/hair/hair1.webp",
        "assets/services/hair/hair2.webp"
    ],

    desc: "Professional hair styling in Patna for bridal, party, reception and special occasions, creating elegant hairstyles tailored to complement your complete look.",

    duration: "1–2 Hours",

    tag: "Bridal • Party • Reception"
},

{
    title: "Outfit Rental",

    cover: "assets/services/outfit/outfit.webp",

    images: [
        "assets/services/outfit/outfit.webp",
        "assets/services/outfit/outfit1.webp",
        "assets/services/outfit/outfit2.webp",
        "assets/services/outfit/outfit3.webp",
        "assets/services/outfit/outfit4.webp",
        "assets/services/outfit/outfit5.webp"
    ],

    desc: "Premium bridal and occasion outfit rental in Patna, offering elegant looks for weddings, receptions, parties and special celebrations.",

    duration: "Flexible",

    tag: "Bridal • Reception • Party"
},

{
    title: "Portfolio Studio",

    cover: "assets/services/portfolioshoot/portfolio.webp",

    images: [
        "assets/services/portfolioshoot/portfolio.webp"
    ],

    desc: "Professional portfolio studio in Patna for bridal, fashion, beauty and creative photoshoots, designed to showcase your look with confidence.",

    duration: "By Appointment",

    tag: "Bridal • Fashion • Photoshoot"
},

{
    title: "Makeup Academy",

    cover: "assets/services/academy/academy.webp",

    images: [
        "assets/services/academy/academy.webp"
    ],

    desc: "Professional makeup academy in Patna offering practical beauty training for aspiring makeup artists who want to develop professional skills and build a career in the beauty industry.",

    duration: "Professional Courses",

    tag: "Training • Career • Certification"
}
];
// ==================== GALLERY ====================

// MAIN GALLERY CATEGORIES
const galleryCategories = [

    {
        id: "bridal",
        title: "Bridal",
        description: "Timeless bridal transformations",
        image: "assets/gallery/bridal/bridal.webp"
    },

    {
        id: "engagement",
        title: "Engagement",
        description: "Elegant engagement looks",
        image: "assets/gallery/engagement/engagement5.jpeg"
    },

    {
        id: "glam",
        title: "Glam",
        description: "Statement beauty and glamour",
        image: "assets/gallery/glam/glam3.jpeg"
    },

    {
        id: "party",
        title: "Party",
        description: "Party-ready beauty looks",
        image: "assets/gallery/party/Party3.jpeg"
    },

    {
        id: "portfolio",
        title: "Portfolio",
        description: "House of Heena artistry",
        image: "assets/gallery/portfolio/portfolio3.webp"
    }

];


// ==================== BRIDAL SUB-CATEGORIES ====================

const bridalCategories = [

    {
        id: "traditional-muslim-bride",
        title: "Traditional Muslim Bride",
        description: "Traditional Muslim bridal artistry",
        image: "assets/gallery/bridal/Traditional muslim bride/muslim bride.jpeg"
    },

    {
        id: "south-indian-bride",
        title: "South Indian Bride",
        description: "South Indian bridal transformations",
        image: "assets/gallery/bridal/South indian bride/south bride.jpeg"
    },

    {
        id: "bride",
        title: "Bride",
        description: "Signature bridal looks",
        image: "assets/gallery/bridal/Bride1.jpeg"
    },

    {
        id: "wedding",
        title: "Wedding",
        description: "Beautiful wedding transformations",
        image: "assets/gallery/bridal/Wedding/Wedding.jpeg"
    }

];

// GALLERY PHOTOS
// ==================== GALLERY PHOTOS ====================

const galleryPhotos = {

    // TRADITIONAL MUSLIM BRIDE
    "traditional-muslim-bride": [
        "assets/gallery/bridal/Traditional muslim bride/muslim bride.jpeg",
        "assets/gallery/bridal/Traditional muslim bride/muslim bride1.jpeg",
        "assets/gallery/bridal/Traditional muslim bride/muslim bride2.jpeg",
        "assets/gallery/bridal/Traditional muslim bride/muslim bride3.jpeg",
        "assets/gallery/bridal/Traditional muslim bride/muslim bride4.jpeg"
    ],

    // SOUTH INDIAN BRIDE
    "south-indian-bride": [
        "assets/gallery/bridal/South indian bride/south bride.jpeg"
    ],

    // BRIDE
    "bride": [
        "assets/gallery/bridal/Bride1.jpeg",
        "assets/gallery/bridal/Bride2.jpeg",
        "assets/gallery/bridal/Bride3.jpeg",
        "assets/gallery/bridal/Bride4.jpeg"
    ],

    // WEDDING
    "wedding": [
        "assets/gallery/bridal/Wedding/Wedding.jpeg"
    ],

    "engagement": [
    "assets/gallery/engagement/engagement.jpeg",
    "assets/gallery/engagement/engagement1.jpeg",
    "assets/gallery/engagement/engagement2.jpeg",
    "assets/gallery/engagement/engagement3.jpeg",
    "assets/gallery/engagement/engagement4.jpeg",
    "assets/gallery/engagement/engagement5.jpeg"
],

"glam": [
    "assets/gallery/glam/glam1.jpeg",
    "assets/gallery/glam/glam2.jpeg",
    "assets/gallery/glam/glam3.jpeg",
    "assets/gallery/glam/glam4.jpeg",
    "assets/gallery/glam/glam5.jpeg"
],

"party": [
    "assets/gallery/party/Party.jpeg",
    "assets/gallery/party/Party2.jpeg",
    "assets/gallery/party/Party3.jpeg",
    "assets/gallery/party/Party5.jpeg",
    "assets/gallery/party/Party6.jpeg"
],

"portfolio": [
    "assets/gallery/portfolio/portfolio1.jpeg",
    "assets/gallery/portfolio/portfolio2.jpeg",
    "assets/gallery/portfolio/portfolio3.webp",
    "assets/gallery/portfolio/juhi4.webp"
],

};

// RENDER MAIN CATEGORY CARDS
function populateGallery() {

    const gallery = document.getElementById("gallery-grid");

    if (!gallery) return;

    gallery.innerHTML = galleryCategories.map(item => `

        <div
            class="gallery-card group relative self-start h-fit overflow-hidden rounded-[28px] bg-zinc-900 cursor-pointer"
            onclick="openGalleryCategory('${item.id}')"
        >

            <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
                class="gallery-image w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105"
            >

            <div class="
                absolute inset-0
                bg-gradient-to-t
                from-black/95
                via-black/30
                to-transparent
            "></div>

            <div class="
                absolute inset-0
                rounded-[28px]
                border border-transparent
                group-hover:border-amber-400/60
                transition-all duration-500
            "></div>

            <div class="
                absolute
                left-0
                right-0
                bottom-0
                p-6 pointer-events-auto
            ">

                <p class="
                    text-amber-400
                    text-[10px]
                    tracking-[3px]
                    uppercase
                    mb-2
                ">
                    House of Heena
                </p>

                <h3 class="
                    heading-font
                    text-3xl
                    text-white
                    mb-2
                ">
                    ${item.title}
                </h3>

                <p class="
                    text-sm
                    text-white/70
                    mb-4
                ">
                    ${item.description}
                </p>

                <div
    class="
        inline-flex
        items-center
        gap-2
        text-sm
        text-white
        group-hover:text-amber-400
        transition-colors
    "
>
    Explore Collection
    <span
        class="
            text-amber-400
            transition-transform
            duration-300
            group-hover:translate-x-1
        "
    >
        →
    </span>
</div>

            </div>

        </div>

    `).join("");

    if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
    }
}


// OPEN MAIN CATEGORY
function openGalleryCategory(categoryId) {

    if (categoryId === "bridal") {

        showBridalCategories();
        return;

    }

    const category = galleryCategories.find(
        item => item.id === categoryId
    );

    if (!category) return;

    showGalleryPhotos(
        categoryId,
        category.title
    );

}


// SHOW BRIDAL SUB-CATEGORIES
function showBridalCategories() {

    const gallery = document.getElementById("gallery-grid");
    const subcategorySection = document.getElementById("gallery-subcategories");
    const photoSection = document.getElementById("gallery-photos");
    const subcategoryGrid = document.getElementById("gallery-subcategory-grid");
    const subtitle = document.getElementById("gallery-subtitle");

    if (!gallery || !subcategorySection || !photoSection || !subcategoryGrid) {
        console.warn("Gallery subcategory elements not found.");
        return;
    }

    gallery.classList.add("hidden");
    photoSection.classList.add("hidden");
    subcategorySection.classList.remove("hidden");

    if (subtitle) {
        subtitle.textContent = "Bridal Collections";
    }

    subcategoryGrid.innerHTML = bridalCategories.map(item => `

        <div
            class="gallery-card group relative overflow-hidden rounded-[28px] bg-zinc-900 cursor-pointer"
            onclick="showGalleryPhotos('${item.id}', '${item.title}')"
        >

            <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
                class="gallery-image w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            >

            <div class="
                absolute inset-0
                bg-gradient-to-t
                from-black/95
                via-black/30
                to-transparent
            "></div>

            <div class="
                absolute inset-0
                rounded-[28px]
                border border-transparent
                group-hover:border-amber-400/60
                transition-all duration-500
            "></div>

            <div class="
                absolute
                left-0
                right-0
                bottom-0
                p-6
            ">

                <p class="
                    text-amber-400
                    text-[10px]
                    tracking-[3px]
                    uppercase
                    mb-2
                ">
                    Bridal
                </p>

                <h3 class="
                    heading-font
                    text-2xl
                    text-white
                    mb-2
                ">
                    ${item.title}
                </h3>

                <p class="
                    text-sm
                    text-white/70
                ">
                    ${item.description}
                </p>

            </div>

        </div>

    `).join("");

}


// SHOW PHOTOS
function showGalleryPhotos(categoryId, title) {

    const gallery = document.getElementById("gallery-grid");
    const subcategorySection = document.getElementById("gallery-subcategories");
    const photoSection = document.getElementById("gallery-photos");
    const photoGrid = document.getElementById("gallery-photo-grid");
    const photoTitle = document.getElementById("gallery-photo-title");

    if (!gallery || !subcategorySection || !photoSection || !photoGrid) {
        console.warn("Gallery photo elements not found.");
        return;
    }

    gallery.classList.add("hidden");
    subcategorySection.classList.add("hidden");
    photoSection.classList.remove("hidden");

    if (photoTitle) {
        photoTitle.textContent = title;
    }

    const photos = galleryPhotos[categoryId] || [];

    currentGalleryImages = photos.map(image => ({
        image: image,
        title: title,
        category: categoryId
    }));

    photoGrid.innerHTML = photos.map((image, index) => `

    <div
        class="
            group
            relative
            mb-5
            break-inside-avoid
            overflow-hidden
            rounded-[24px]
            bg-black/80
            border
            border-white/10
            cursor-pointer
            transition-all
            duration-500
            hover:border-amber-400/50
            hover:shadow-[0_0_30px_rgba(251,191,36,0.12)]
        "
        onclick="openLightbox(${index})"
    >

        <img
            src="${image}"
            alt="${title}"
            loading="lazy"
            decoding="async"
            class="
                w-full
                h-auto
                block
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
            "
        >

        <div
            class="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                via-transparent
                to-transparent
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
            "
        ></div>

    </div>

`).join("");
}


// BACK TO MAIN GALLERY
function showMainGalleryCategories() {

    const gallery = document.getElementById("gallery-grid");
    const subcategorySection = document.getElementById("gallery-subcategories");
    const photoSection = document.getElementById("gallery-photos");

    if (gallery) {
        gallery.classList.remove("hidden");
    }

    if (subcategorySection) {
        subcategorySection.classList.add("hidden");
    }

    if (photoSection) {
        photoSection.classList.add("hidden");
    }

}


// BACK TO BRIDAL
function showGallerySubcategories() {

    const gallery = document.getElementById("gallery-grid");
    const subcategorySection = document.getElementById("gallery-subcategories");
    const photoSection = document.getElementById("gallery-photos");

    if (gallery) {
        gallery.classList.add("hidden");
    }

    if (subcategorySection) {
        subcategorySection.classList.remove("hidden");
    }

    if (photoSection) {
        photoSection.classList.add("hidden");
    }

    showBridalCategories();

}
function renderLightbox(index) {

    currentImageIndex = index;

    const image = currentGalleryImages[index];

    document.getElementById("lightbox-image").src = image.image;

    document.getElementById("lightbox-title").textContent = image.title;

    document.getElementById("lightbox-category").textContent =
        image.category.toUpperCase();

    document.getElementById("lightbox-counter").textContent =
        `${index + 1} / ${currentGalleryImages.length}`;

}
function openLightbox(index) {

    renderLightbox(index);

    const lightbox = document.getElementById("gallery-lightbox");

    lightbox.classList.remove("hidden");
lightbox.classList.add("flex");
lightbox.classList.add("active");
    gsap.fromTo(
        "#gallery-lightbox",
        {
            opacity: 0
        },
        {
            opacity: 1,
            duration: 0.25
        }
    );

    gsap.fromTo(
        "#lightbox-image",
        {
            scale: 0.9,
            opacity: 0
        },
        {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out"
        }
    );
}
function closeLightbox() {

    const lightbox = document.getElementById("gallery-lightbox");

    if (!lightbox) return;

    // Stop any running GSAP animations
    gsap.killTweensOf(lightbox);
    gsap.killTweensOf("#lightbox-image");

    // Immediately hide the lightbox
    lightbox.classList.remove("flex");
    lightbox.classList.remove("active");
    lightbox.classList.add("hidden");

    // Reset visual state
    gsap.set(lightbox, {
        opacity: 1
    });

    gsap.set("#lightbox-image", {
        opacity: 1,
        scale: 1
    });
}
function showImage(index){

    if(index < 0){

        index = currentGalleryImages.length - 1;

    }

    if(index >= currentGalleryImages.length){

        index = 0;

    }

    gsap.to("#lightbox-image",{

        opacity:0,

        scale:.95,

        duration:.18,

        onComplete:()=>{

            renderLightbox(index);

            gsap.to("#lightbox-image",{

                opacity:1,

                scale:1,

                duration:.28

            });

        }

    });

}
function initializeLightboxKeyboard() {

    document.addEventListener("keydown", (e) => {

        const lightbox = document.getElementById("gallery-lightbox");

        if (!lightbox.classList.contains("active")) return;

        switch (e.key) {

            case "Escape":
                closeLightbox();
                break;

            case "ArrowLeft":
                showImage(currentImageIndex - 1);
                break;

            case "ArrowRight":
                showImage(currentImageIndex + 1);
                break;

        }

    });

}
function initializeLightboxSwipe() {

    const lightbox = document.getElementById("gallery-lightbox");

    lightbox.addEventListener("touchstart", (e) => {

        touchStartX = e.changedTouches[0].screenX;

    }, { passive: true });

    lightbox.addEventListener("touchend", (e) => {

        touchEndX = e.changedTouches[0].screenX;

        const distance = touchStartX - touchEndX;

        // Swipe Left → Next
        if (distance > 50) {

            showImage(currentImageIndex + 1);

        }

        // Swipe Right → Previous
        else if (distance < -50) {

            showImage(currentImageIndex - 1);

        }

    }, { passive: true });

}
function populateServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    container.innerHTML = services.map(s => `
<div
onclick="showServiceDetail('${s.title}')"
class="service-card group relative overflow-hidden rounded-[30px] cursor-pointer h-[520px] border border-white/10 bg-zinc-900 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:border-amber-400/40">

    ${s.popular ? `
    <div class="absolute top-5 left-5 z-30 px-4 py-2 rounded-full bg-amber-400 text-black text-[11px] font-bold tracking-[3px] uppercase">
        Signature
    </div>
    ` : ""}

    <div class="relative h-72 overflow-hidden rounded-t-[30px]">

        <img
    src="${s.cover}"
    alt="${s.title}"
    loading="lazy"
    decoding="async"
    class="w-full h-full object-cover rounded-t-[30px] transition-transform duration-700 group-hover:scale-110">
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

    </div>

    <div class="p-7 flex flex-col h-[248px]">

        <h3 class="heading-font text-3xl text-white mb-3">
            ${s.title}
        </h3>

        <p class="text-white/70 leading-7 text-[15px] flex-grow">
            ${s.desc}
        </p>

        <div class="flex flex-wrap gap-2 mt-5">

            ${s.tag.split("•").map(tag=>`
                <span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-amber-300">
                    ${tag.trim()}
                </span>
            `).join("")}

        </div>

        <div class="flex items-center justify-between mt-6 pt-5 border-t border-white/10">

            <span class="text-sm text-white/60">
                <i class="fa-regular fa-clock mr-2 text-amber-400"></i>
                ${s.duration}
            </span>

            <span class="text-amber-400 font-medium group-hover:translate-x-1 transition">
                Explore →
            </span>

        </div>

    </div>

</div>
`).join('');
            }
// Service Detail
const serviceDetails = {
    "Bridal Makeup": {
        image: "assets/services/bridal/bridal.webp",
        description: "Luxury bridal makeup for weddings, receptions and engagement ceremonies.",
        duration: "3–4 Hours",
        price: "On Request"
    },

    "Hair Styling": {
        image: "assets/services/hair/hair.webp",
        description: "Professional hairstyling for bridal, party and festive occasions.",
        duration: "1–2 Hours",
        price: "On Request"
    },

    "Outfit Rental": {
        image: "assets/services/outfit/outfit.webp",
        description: "Premium bridal and occasion outfits available on rent.",
        duration: "Flexible",
        price: "On Request"
    },

    "Portfolio Studio": {
        image: "assets/services/portfolioshoot/portfolio.webp",
        description: "Professional studio space for bridal, fashion and portfolio photoshoots.",
        duration: "By Appointment",
        price: "On Request"
    },

    "Makeup Academy": {
        image: "assets/services/academy/academy.webp",
        description: "Professional makeup training with practical sessions and expert guidance.",
        duration: "Professional Courses",
        price: "Contact Us"
    }
};
function showServiceDetail(title){

    const service = serviceDetails[title];
const serviceData = services.find(s => s.title === title);

selectedServiceForBooking = title;

currentServiceImages = serviceData.images;
currentServiceImageIndex = 0;

    document.getElementById("service-modal-image").src =
    currentServiceImages[currentServiceImageIndex];
    document.getElementById("service-modal-title").textContent = title;
    document.getElementById("service-modal-description").textContent = service.description;
    document.getElementById("service-duration").textContent = service.duration;
    document.getElementById("service-price").textContent = service.price;
    updateServiceGallery();

    const modal = document.getElementById("service-modal");

    serviceModal.classList.remove("hidden");
serviceModal.classList.add("flex");

gsap.set(serviceModalContent,{
    opacity:0,
    scale:.92,
    y:40
});

gsap.to(serviceModalContent,{
    opacity:1,
    scale:1,
    y:0,
    duration:.55,
    ease:"power3.out"
});
gsap.from("#service-modal-image",{
    y:-35,
    opacity:0,
    duration:.6,
    delay:.1
});

gsap.from(
    [
        "#service-modal-title",
        "#service-modal-description",
        ".glass",
        "#book-service-btn"
    ],
    {
        opacity:0,
        y:25,
        stagger:0.08,
        duration:0.5,
        delay:0.2,
        clearProps:"all"
    }
);
}
const serviceModal = document.getElementById("service-modal");
const serviceModalContent = document.getElementById("service-modal-content");
const closeServiceModal = document.getElementById("close-service-modal");

closeServiceModal.addEventListener("click", hideServiceModal);

serviceModal.addEventListener("click", (e) => {

    if (e.target === serviceModal) {
        hideServiceModal();
    }

});
function updateServiceGallery(){

    const image = document.getElementById("service-modal-image");

gsap.to(image, {

    opacity: 0,

    duration: 0.18,

    onComplete: () => {

        image.src = currentServiceImages[currentServiceImageIndex];

        gsap.to(image, {

            opacity: 1,

            duration: 0.25

        });

    }

});

    document.getElementById("service-image-counter").textContent =
        `${currentServiceImageIndex + 1} / ${currentServiceImages.length}`;

    const thumbs = document.getElementById("service-thumbnails");

    thumbs.innerHTML = currentServiceImages.map((img,index)=>`

        <img
    src="${img}"
    loading="lazy"
    decoding="async"
            onclick="selectServiceImage(${index})"
            class="service-thumb
${index===currentServiceImageIndex
    ? "active"
    : ""}">
    `).join("");

}
function nextServiceImage() {

    currentServiceImageIndex++;

    if (currentServiceImageIndex >= currentServiceImages.length) {
        currentServiceImageIndex = 0;
    }

    updateServiceGallery();
}

function prevServiceImage() {

    currentServiceImageIndex--;

    if (currentServiceImageIndex < 0) {
        currentServiceImageIndex = currentServiceImages.length - 1;
    }

    updateServiceGallery();
}

function selectServiceImage(index) {

    currentServiceImageIndex = index;

    updateServiceGallery();
}
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {
        hideServiceModal();
    }

});

// =====================================================
// TEAM / ARTISTS
// =====================================================

const teamMembers = [

    {
        name: "Heena Khan",

        role: "Founder & Bridal Makeup Artist",

        exp: "4+ Years",

        specialty:
            "Bridal Makeup • HD Makeup • Beauty Transformations",

        experience:
            "4+ Years of Professional Experience",

        background:
            "Freelance Makeup Artist",

        image:
            "assets/gallery/artist/heena1.webp"
    }

];
// =====================================================
// POPULATE ARTISTS
// =====================================================

function populateTeam() {

    const container = document.getElementById("team-grid");

    if (!container) return;

    container.innerHTML = teamMembers.map((artist, index) => `

        <article
            class="group relative overflow-hidden rounded-[28px] bg-zinc-900 border border-white/10 cursor-pointer transition-all duration-500 hover:border-amber-400/50 hover:-translate-y-2"
            onclick="showArtistProfile(${index})"
        >

            <div class="relative overflow-hidden">

                <img
                    src="${artist.image}"
                    alt="${artist.name}"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                >

                <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

            </div>

            <div class="p-6">

                <p class="text-amber-400 text-[10px] tracking-[3px] uppercase mb-2">
                    ${artist.role}
                </p>

                <h3 class="heading-font text-2xl text-white mb-2">
                    ${artist.name}
                </h3>

                <p class="text-sm text-white/60">
                    ${artist.specialty}
                </p>

                <div class="mt-4 text-sm text-amber-400">
                    View Artist →
                </div>

            </div>

        </article>

    `).join("");

    if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
    }
}
// =====================================================
// CLIENT REVIEWS
// =====================================================

const clientReviews = [

    {
        name: "Jaya",
        service: "Engagement • Makeup + Hair",
        rating: 5,
        review:
            "My engagement look turned out so beautiful! ❤️ HD makeup was flawless and the hair styling completed the whole look perfectly. I wanted something elegant but still very much me, and that’s exactly what I got. I felt so confident throughout the day.",
        initials: "J"
    },

    {
        name: "Amrita",
        service: "Wedding • HD Makeup + Hair",
        rating: 5,
        review:
            "Wedding day pe makeup ko lekar thodi nervous thi, but House of Heena made everything so comfortable. The HD makeup looked beautiful and the hair was exactly how I wanted. I felt like the best version of myself on my wedding day. ✨",
        initials: "A"
    },

    {
        name: "Akansha",
        service: "Engagement • Makeup and Hair",
        rating: 5,
        review:
            "Loved my engagement party look! The makeup was glamorous without feeling too much, and the hair styling went perfectly with my outfit. Everything came together so nicely. Definitely loved the final look! 💕",
        initials: "A"
    },

    {
        name: "Insha",
        service: "Wedding • HD Makeup and Hair",
        rating: 5,
        review:
            "Mere wedding look ke liye I wanted something elegant, polished and long-lasting, and I absolutely loved the result. The HD makeup looked gorgeous and the hair was done beautifully. I felt so happy and confident on my special day. ❤️",
        initials: "I"
    },

    {
        name: "Zeba",
        service: "Reception •  Makeup and Hair",
        rating: 5,
        review:
            "Reception ke liye I wanted a look that was elegant and a little glamorous, and it came out exactly the way I imagined. The HD makeup looked beautiful and the hair styling complemented the whole outfit. Really happy with the final look! ✨",
        initials: "Z"
    }

];


function populateReviews() {

    const container = document.getElementById("reviews-grid");

    if (!container) return;

    container.innerHTML = clientReviews.map(review => `

        <article class="review-card">

            <!-- Top -->
            <div class="flex items-start justify-between gap-4">

                <div class="flex items-center gap-4">

                    <div class="review-avatar">
                        ${review.initials}
                    </div>

                    <div>
                        <h3 class="font-semibold text-white">
                            ${review.name}
                        </h3>

                        <p class="text-xs text-white/45 mt-1">
                            ${review.service}
                        </p>
                    </div>

                </div>

                <div class="review-stars text-sm">
                    ${Array(review.rating)
                        .fill('<i class="fa-solid fa-star"></i>')
                        .join("")}
                </div>

            </div>


            <!-- Quote -->
            <div class="review-quote-mark">
                “
            </div>

            <p class="review-text">
                ${review.review}
            </p>


            <!-- Verified -->
            <div class="review-verified">

                <i class="fa-solid fa-circle-check"></i>

                <span>Client Experience</span>

            </div>

        </article>

    `).join("");


    // Scroll animation
    if (typeof ScrollTrigger !== "undefined") {

        gsap.from(".review-card", {

            scrollTrigger: {
                trigger: "#reviews",
                start: "top 80%"
            },

            y: 50,
            opacity: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "all"

        });

    }

}


// =====================================================
// ARTIST PROFILE MODAL
// =====================================================

function showArtistProfile(index) {

    const artist = teamMembers[index];

    if (!artist) return;

    const image =
        document.getElementById("artist-profile-image");

    const name =
        document.getElementById("artist-profile-name");

    const role =
        document.getElementById("artist-profile-role");

    const experience =
        document.getElementById("artist-profile-experience");

    const background =
        document.getElementById("artist-profile-background");

    const specialty =
        document.getElementById("artist-profile-specialty");

    const modal =
        document.getElementById("artist-profile-modal");

    const content =
        document.getElementById("artist-profile-content");


    if (!modal) return;


    // Populate profile

    if (image) {
        image.src = artist.image;
        image.alt = artist.name;
    }

    if (name) {
        name.textContent = artist.name;
    }

    if (role) {
        role.textContent = artist.role;
    }

    if (experience) {
        experience.textContent = artist.experience;
    }

    if (background) {
        background.textContent = artist.background;
    }

    if (specialty) {
        specialty.textContent = artist.specialty;
    }


    // Open modal

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.style.overflow = "hidden";


    // Premium opening animation

    if (
        typeof gsap !== "undefined" &&
        content
    ) {

        gsap.fromTo(
            content,

            {
                opacity: 0,
                scale: 0.94,
                y: 30
            },

            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.45,
                ease: "power3.out"
            }
        );

    }

}


// =====================================================
// CLOSE ARTIST PROFILE
// =====================================================

function hideArtistProfile() {

    const modal =
        document.getElementById("artist-profile-modal");

    if (!modal) return;


    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.style.overflow = "";

}


// =====================================================
// ARTIST MODAL EVENTS
// =====================================================

// Close button

const artistProfileClose =
    document.getElementById("artist-profile-close");

if (artistProfileClose) {

    artistProfileClose.addEventListener(
        "click",
        hideArtistProfile
    );

}


// Click outside modal

const artistProfileModal =
    document.getElementById("artist-profile-modal");

if (artistProfileModal) {

    artistProfileModal.addEventListener(
        "click",
        function (e) {

            if (e.target === artistProfileModal) {

                hideArtistProfile();

            }

        }
    );

}


// Escape key

document.addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Escape") {

            hideArtistProfile();

        }

    }
);


function updateBookingTimeOptions() {
    const dateInput = document.getElementById("booking-date");
    const timeInput = document.getElementById("booking-time");

    if (!dateInput || !timeInput) return;

    const selectedDate = dateInput.value;

    // Clear existing options
    timeInput.innerHTML = "";

    // Default option
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a time";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    timeInput.appendChild(defaultOption);

    if (!selectedDate) return;

    const now = new Date();

    // Today's date in YYYY-MM-DD format
    const todayDate =
        now.getFullYear() +
        "-" +
        String(now.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(now.getDate()).padStart(2, "0");

    const isToday = selectedDate === todayDate;

    // Current time in minutes
    const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

    // Studio hours: 10:00 AM – 8:00 PM
    const openingMinutes = 10 * 60;
    const closingMinutes = 20 * 60;

    let availableCount = 0;

    for (
        let minutes = openingMinutes;
        minutes <= closingMinutes;
        minutes += 30
    ) {
        // IMPORTANT:
        // If selected date is TODAY,
        // hide every appointment time that has already passed.
        if (isToday && minutes <= currentMinutes) {
            continue;
        }

        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;

        const option = document.createElement("option");

        // Value stored as 24-hour time
        option.value =
            String(hours).padStart(2, "0") +
            ":" +
            String(mins).padStart(2, "0");

        // Display as 12-hour time
        const displayHours =
            hours > 12
                ? hours - 12
                : hours === 0
                ? 12
                : hours;

        const ampm = hours >= 12 ? "PM" : "AM";

        option.textContent =
            displayHours +
            ":" +
            String(mins).padStart(2, "0") +
            " " +
            ampm;

        timeInput.appendChild(option);

        availableCount++;
    }

    // No remaining times today
    if (availableCount === 0) {
        const noTimeOption = document.createElement("option");

        noTimeOption.value = "";
        noTimeOption.textContent =
            "No appointment times available today";
        noTimeOption.disabled = true;
        noTimeOption.selected = true;

        timeInput.appendChild(noTimeOption);
    }
}
// Booking Modal

let bookingModalOpen = false;

function showBookingModal() {

    const modal = document.getElementById("booking-modal");

    if (modal) {

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        bookingModalOpen = true;

        const bookingForm =
            document.getElementById("booking-form");

        const bookingSuccess =
            document.getElementById("booking-success");


        if (bookingForm) {
            bookingForm.classList.remove("hidden");
        }


        if (bookingSuccess) {
            bookingSuccess.classList.add("hidden");
        }


        // Prevent customers from selecting a past date
        const dateInput =
            document.getElementById("booking-date");


        if (dateInput) {

            const today = new Date();

            const year =
                today.getFullYear();

            const month =
                String(today.getMonth() + 1).padStart(2, "0");

            const day =
                String(today.getDate()).padStart(2, "0");


            dateInput.min =
                `${year}-${month}-${day}`;


            // Update available appointment times
            updateBookingTimeOptions();


            // Update times whenever the customer changes the date
            dateInput.onchange =
                updateBookingTimeOptions;
        }

    } // closes if (modal)

} // IMPORTANT: closes showBookingModal()


function hideBookingModal() {

    const modal =
        document.getElementById("booking-modal");

    if (modal) {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

        bookingModalOpen = false;
    }
}

function handleBooking(e) {

    e.preventDefault();

    const name =
        document.getElementById("booking-name").value.trim();

    const phone =
        document.getElementById("booking-phone").value.trim();

    const service =
        document.getElementById("booking-service").value;

    const artist =
        document.getElementById("booking-artist").value;

    const date =
        document.getElementById("booking-date").value;

    const time =
        document.getElementById("booking-time").value;

    const notes =
        document.getElementById("booking-message").value.trim();


    // ==========================================
    // REQUIRED FIELDS
    // ==========================================

    if (!name || !phone || !service || !artist || !date || !time) {

        alert("Please complete all required fields.");

        return;
    }


    // ==========================================
    // PHONE VALIDATION
    // ==========================================

    if (!/^[6-9]\d{9}$/.test(phone)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;
    }


    // ==========================================
    // TIME VALIDATION
    // ==========================================

    // ==========================================
// TIME PARSING
// Supports: 10:00 AM / 10:30 AM / 2:00 PM etc.
// ==========================================

function convertTimeToMinutes(timeString) {

    const match = timeString
        .trim()
        .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

    if (!match) {
        return null;
    }

    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const period = match[3].toUpperCase();

    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
        return null;
    }

    // Convert 12-hour time → 24-hour time

    if (period === "AM") {

        if (hours === 12) {
            hours = 0;
        }

    } else {

        if (hours !== 12) {
            hours += 12;
        }
    }

    return hours * 60 + minutes;
}


const selectedMinutes = convertTimeToMinutes(time);

if (selectedMinutes === null) {

    alert("Please select a valid appointment time.");

    return;
}

// Prevent booking a past time on today's date
const selectedDateObj = new Date(date + "T00:00:00");

const now = new Date();

const todayDateOnly = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
);

const selectedDateOnly = new Date(
    selectedDateObj.getFullYear(),
    selectedDateObj.getMonth(),
    selectedDateObj.getDate()
);

if (selectedDateOnly.getTime() === todayDateOnly.getTime()) {

    const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

    if (selectedMinutes <= currentMinutes) {

        alert(
            "Please select a future appointment time. The selected time has already passed."
        );

        return;
    }
}
    // Studio opening / closing time

    const openingTime = 10 * 60; // 10:00 AM
    const closingTime = 20 * 60; // 8:00 PM


    // Must be within business hours

    if (
        selectedMinutes < openingTime ||
        selectedMinutes > closingTime ||
        selectedMinutes % 30 !== 0
    ) {

        alert(
            "Please select an appointment time between 10:00 AM and 8:00 PM."
        );

        return;
    }


    // ==========================================
    // DATE VALIDATION
    // ==========================================

    const today = new Date();

    const todayYear = today.getFullYear();

    const todayMonth =
        String(today.getMonth() + 1).padStart(2, "0");

    const todayDay =
        String(today.getDate()).padStart(2, "0");

    const todayString =
        `${todayYear}-${todayMonth}-${todayDay}`;


    // ==========================================
// SAME-DAY PAST TIME VALIDATION
// ==========================================

if (date === todayString) {

    const currentMinutes =
        today.getHours() * 60 +
        today.getMinutes();

    if (selectedMinutes <= currentMinutes) {

        alert(
            "This time has already passed today. Please select a later appointment time."
        );

        return;
    }
}

    // ==========================================
    // FORMAT DATE
    // ==========================================

    const [year, month, day] =
        date.split("-").map(Number);

    const selectedDate =
        new Date(year, month - 1, day);

    const formattedDate =
        selectedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });


    // ==========================================
    // FORMAT TIME AS AM / PM
    // ==========================================

    const formattedTime = time;

    // ==========================================
    // WHATSAPP MESSAGE
    // ==========================================

    const message = `Hello House of Heena,

I would like to book an appointment.

━━━━━━━━━━━━━━━━━━

Name: ${name}

Phone: ${phone}

Service: ${service}

Preferred Artist: ${artist}

Preferred Date: ${formattedDate}

Preferred Time: ${formattedTime}

Additional Notes:
${notes || "None"}

━━━━━━━━━━━━━━━━━━

Please confirm my appointment.

Thank you.`;


    const whatsappNumber = "916299534330";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    // ==========================================
    // OPEN WHATSAPP
    // ==========================================

    window.open(whatsappURL, "_blank");


    // ==========================================
    // SHOW SUCCESS STATE
    // ==========================================

    const bookingForm =
        document.getElementById("booking-form");

    const bookingSuccess =
        document.getElementById("booking-success");

    const successWhatsapp =
        document.getElementById("booking-success-whatsapp");


    if (bookingForm) {

        bookingForm.classList.add("hidden");

    }


    if (bookingSuccess) {

        bookingSuccess.classList.remove("hidden");

    }


    if (successWhatsapp) {

        successWhatsapp.href = whatsappURL;

    }


    // ==========================================
    // RESET FORM
    // ==========================================

    if (bookingForm) {

        bookingForm.reset();

    }
/* ==========================================
   END HANDLE BOOKING
========================================== */

}


/* ==========================================
   SERVICE MODAL
========================================== */

function hideServiceModal(callback){

    gsap.to(serviceModalContent,{

        opacity:0,
        scale:.92,
        y:40,
        duration:.35,
        ease:"power2.in",

        onComplete(){

            serviceModal.classList.add("hidden");
            serviceModal.classList.remove("flex");

            if (typeof callback === "function") {
                callback();
            }

        }

    });

}
document.getElementById("book-service-btn").addEventListener("click", () => {

    // Get the service currently open in the service modal
    const selectedService =
        document.getElementById("service-modal-title")?.textContent.trim();

    // Close service modal first
    hideServiceModal(() => {

        // Open booking modal
        showBookingModal();

        // Pre-select the service
        const bookingService =
            document.getElementById("booking-service");

        if (bookingService && selectedService) {

            bookingService.value = selectedService;

        }

        // Put cursor in the name field
        const nameInput =
            document.getElementById("booking-name");

        if (nameInput) {

            setTimeout(() => {
                nameInput.focus();
            }, 250);

        }

    });

});


// Voice Assistant
function toggleVoiceAssistant() {
    const panel = document.getElementById('voice-assistant-panel');
    if (panel) panel.classList.toggle('hidden');
}

// Navigation
function navigateToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

function toggleMobileMenu(){

    const menu = document.getElementById("mobile-menu");
    const icon = document.getElementById("menu-icon");

    menu.classList.toggle("hidden");

    if(menu.classList.contains("hidden")){

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }else{

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    }

}
// Close menu when clicking outside
document.addEventListener("click", function(e){

    const menu = document.getElementById("mobile-menu");
    const button = document.getElementById("menu-toggle");

    if(menu.classList.contains("hidden")) return;

    if(
        !menu.contains(e.target) &&
        !button.contains(e.target)
    ){
        menu.classList.add("hidden");

        document.getElementById("menu-icon").classList.remove("fa-xmark");
        document.getElementById("menu-icon").classList.add("fa-bars");
    }

});
document.addEventListener("keydown", function(e){

    if(e.key !== "Escape") return;

    const menu = document.getElementById("mobile-menu");

    if(!menu.classList.contains("hidden")){

        menu.classList.add("hidden");

        document.getElementById("menu-icon").classList.remove("fa-xmark");
        document.getElementById("menu-icon").classList.add("fa-bars");

    }

});

function updateScrollProgress(){

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = (scrollTop/docHeight)*100;

    document.getElementById("scroll-progress").style.width =
        progress + "%";

}
function initActiveNav() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 140;
            const height = section.offsetHeight;

            if(window.scrollY >= top){
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#" + current){
                link.classList.add("active");
            }

        });

    });

}
// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
} 
  // ==================== GALLERY SCROLL ANIMATION ====================

function animateGalleryCards() {

    const cards = document.querySelectorAll(".gallery-card");

    if (!cards.length) return;

    gsap.set(cards, {
        opacity: 1,
        y: 0,
        scale: 1
    });

}
function animateHero() {

    // Reset hero elements before animation
    gsap.set([
        "#hero-badge",
        "#hero-title",
        "#hero-description",
        ".service-pill",
        "#hero-buttons > *",
        "#hero-trust > *",
        "#hero-stats > *"
    ], {
        opacity: 1,
        clearProps: "all"
    });

    const tl = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    tl.from("#hero-badge", {
        y: -25,
        opacity: 0,
        duration: 0.6,
        clearProps: "all"
    })

    .from("#hero-title", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        clearProps: "all"
    }, "-=0.3")

    .from("#hero-description", {
        y: 35,
        opacity: 0,
        duration: 0.6,
        clearProps: "all"
    }, "-=0.45")

    .from(".service-pill", {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.45,
        clearProps: "all"
    }, "-=0.3")

    .from("#hero-buttons > *", {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.5,
        clearProps: "all"
    }, "-=0.2")

    .from("#hero-trust > *", {
        y: 20,
        opacity: 0,
        stagger: 0.10,
        duration: 0.45,
        clearProps: "all"
    }, "-=0.25")

    .from("#hero-stats > *", {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.5,
        clearProps: "all"
    }, "-=0.2");

    // Remove any inline GSAP styles after animation
    tl.eventCallback("onComplete", () => {
        gsap.set([
            "#hero-badge",
            "#hero-title",
            "#hero-description",
            ".service-pill",
            "#hero-buttons > *",
            "#hero-trust > *",
            "#hero-stats > *"
        ], {
            clearProps: "all"
        });
    });

}
function animateCounters(){

    gsap.utils.toArray(".counter").forEach(counter=>{

        let obj={value:0};

        gsap.to(obj,{
            value:Number(counter.dataset.target),
            duration:2,
            ease:"power2.out",

            onUpdate(){

                counter.textContent=Math.floor(obj.value)+"+";

            }

        });

    });

}
/// Main Initialization
function initializeWebsite() {

    populateServices();
    populateGallery();
    animateGalleryCards();
    const lightboxClose = document.getElementById("lightbox-close");

if (lightboxClose) {
    lightboxClose.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        closeLightbox();

    });
}

// Click outside image to close
const galleryLightbox = document.getElementById("gallery-lightbox");

if (galleryLightbox) {
    galleryLightbox.addEventListener("click", (e) => {

        if (e.target === galleryLightbox) {
            closeLightbox();
        }

    });
}

    const lightboxNext = document.getElementById("lightbox-next");

if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
        showImage(currentImageIndex + 1);
    });
}

    const lightboxPrev = document.getElementById("lightbox-prev");

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
        showImage(currentImageIndex - 1);
    });
}

    window.addEventListener("scroll", updateScrollProgress);

    populateTeam();
populateReviews();

initNavbarScroll();
    initActiveNav();
    animateHero();
    animateCounters();
    initializeLightboxKeyboard();
    initializeLightboxSwipe();
    

}

// Boot the website
initializeWebsite();
const heroVideo = document.getElementById("hero-video");

if (heroVideo) {
    heroVideo.muted = true;

    const playVideo = () => {
        heroVideo.play().catch(() => {
            // Autoplay may be blocked by the browser.
            // The website continues normally without the video.
        });
    };

    playVideo();
}
