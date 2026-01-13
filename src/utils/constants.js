
export const SERVICES = [
    {
        id: 1,
        name: 'Single Hand 3D Casting',
        basePrice: 2999,
        description: 'Capture the unique beauty of a single hand in exquisite 3D detail. Perfect for commemorating special moments.',
        features: [
            'High-resolution 3D scanning',
            'Premium material options',
            'Customizable display base',
            'Optional engraving',
            'Certificate of authenticity',
        ],
        processTime: '4-6 weeks',
        image: '/images/services/single-hand/01-main.jpg',
    },
    {
        id: 2,
        name: 'Couple Hand 3D Casting',
        basePrice: 4999,
        description: 'Celebrate love and connection with intertwined hands captured forever in 3D.',
        features: [
            'Dual hand scanning',
            'Romantic pose options',
            'Matching display set',
            'Personalized message engraving',
            'Luxury packaging',
        ],
        processTime: '5-7 weeks',
        image: '/images/services/couple-hand/01-main.jpg',
    },
    {
        id: 3,
        name: 'Family Hand 3D Casting',
        basePrice: 7999,
        description: 'Preserve your family bond with a beautiful grouping of hands in 3D.',
        features: [
            'Multiple hand scanning',
            'Custom arrangement',
            'Family name engraving',
            'Large display base',
            'Premium wood casing',
        ],
        processTime: '6-8 weeks',
        image: '/images/services/family-hand/01-main.jpg',
    },
    {
        id: 4,
        name: 'Baby Hand & Feet Casting',
        basePrice: 3499,
        description: 'Cherish your little ones precious hands and feet in stunning 3D detail.',
        features: [
            'Gentle scanning process',
            'Multiple pose options',
            'Growth chart companion',
            'Date and weight engraving',
            'Baby-safe materials',
        ],
        processTime: '3-5 weeks',
        image: '/images/services/baby-hand-feet/01-main.jpg',
    },
];

export const MATERIALS = [
    { id: 1, name: 'Classic Gold', price: 0, color: '#D4AF37' },
    { id: 2, name: 'Platinum Silver', price: 1500, color: '#E5E4E2' },
    { id: 3, name: 'Rose Gold', price: 1200, color: '#B76E79' },
    { id: 4, name: 'Bronze', price: 800, color: '#CD7F32' },
];

export const BASE_TYPES = [
    { id: 1, name: 'Premium Wood', price: 500 },
    { id: 2, name: 'Italian Marble', price: 1200 },
    { id: 3, name: 'Crystal Glass', price: 1500 },
    { id: 4, name: 'Metal Stand', price: 800 },
];

export const PROCESS_STEPS = [
    { step: 1, title: 'Consultation', description: 'Discuss your vision and requirements' },
    { step: 2, title: '3D Scanning', description: 'High-precision digital capture' },
    { step: 3, title: 'Design Review', description: 'Approval of 3D model' },
    { step: 4, title: 'Casting', description: 'Creating the physical model' },
    { step: 5, title: 'Finishing', description: 'Polishing and detailing' },
    { step: 6, title: 'Engraving', description: 'Adding personal touches' },
    { step: 7, title: 'Quality Check', description: 'Final inspection' },
    { step: 8, title: 'Delivery', description: 'Secure shipping' },
];
