
const fs = require('fs');
const path = require('path');

const services = ['single-hand', 'couple-hand', 'family-hand', 'baby-hand-feet'];
const galleryFolders = ['customers', 'process', 'materials', 'display-ideas'];

// Create placeholder HTML files that can be used as images
const placeholderHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            color: #D4AF37;
            font-family: Arial, sans-serif;
        }
        .placeholder {
            text-align: center;
            padding: 20px;
        }
    </style>
</head>
<body>
    <div class="placeholder">
        <h1>3D Hand Casting</h1>
        <p>Placeholder Image</p>
        <p>Replace with actual image</p>
    </div>
</body>
</html>
`;

// Create placeholder files for all services
services.forEach(service => {
    for (let i = 1; i <= 5; i++) {
        const filename = `${String(i).padStart(2, '0')}-main.html`;
        const filepath = path.join('public/images/services', service, filename);
        fs.mkdirSync(path.dirname(filepath), { recursive: true });
        fs.writeFileSync(filepath, placeholderHTML);
        console.log(`Created: ${filepath}`);
    }
});

// Create placeholder files for gallery
galleryFolders.forEach(folder => {
    for (let i = 1; i <= 10; i++) {
        const filename = `image-${i}.html`;
        const filepath = path.join('public/images/gallery', folder, filename);
        fs.mkdirSync(path.dirname(filepath), { recursive: true });
        fs.writeFileSync(filepath, placeholderHTML);
        console.log(`Created: ${filepath}`);
    }
});

console.log('Placeholder files created successfully!');
