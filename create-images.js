const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Ensure assets directory exists
const assetsDir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

// Function to create a cupcake image
function createCupcakeImage(filename, baseColor, frostingColor, decorations = []) {
    const canvas = createCanvas(300, 200);
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#F8F9FA';
    ctx.fillRect(0, 0, 300, 200);
    
    // Cupcake wrapper
    ctx.fillStyle = '#DEB887';
    ctx.beginPath();
    ctx.ellipse(150, 160, 80, 25, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Cupcake base
    ctx.fillStyle = baseColor;
    ctx.beginPath();
    ctx.ellipse(150, 140, 70, 35, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Frosting
    ctx.fillStyle = frostingColor;
    ctx.beginPath();
    ctx.moveTo(80, 120);
    ctx.quadraticCurveTo(150, 80, 220, 120);
    ctx.quadraticCurveTo(200, 100, 150, 90);
    ctx.quadraticCurveTo(100, 100, 80, 120);
    ctx.fill();
    
    // Add decorations
    decorations.forEach(decor => {
        ctx.fillStyle = decor.color;
        if (decor.type === 'circle') {
            ctx.beginPath();
            ctx.arc(decor.x, decor.y, decor.radius, 0, 2 * Math.PI);
            ctx.fill();
        } else if (decor.type === 'sprinkle') {
            ctx.save();
            ctx.translate(decor.x, decor.y);
            ctx.rotate(decor.rotation * Math.PI / 180);
            ctx.fillRect(-1, -4, 2, 8);
            ctx.restore();
        }
    });
    
    // Save the image
    const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
    fs.writeFileSync(path.join(assetsDir, filename), buffer);
    console.log(`Created: ${filename}`);
}

// Create all cupcake images
console.log('Creating cupcake images...');

// Double Chocolate
createCupcakeImage('double-chocolate.jpg', '#8B4513', '#4A2C2A', [
    { type: 'circle', color: '#2C1810', x: 120, y: 110, radius: 3 },
    { type: 'circle', color: '#2C1810', x: 180, y: 105, radius: 3 },
    { type: 'circle', color: '#2C1810', x: 140, y: 95, radius: 3 },
    { type: 'sprinkle', color: '#FFD700', x: 91, y: 89, rotation: 45 },
    { type: 'sprinkle', color: '#FF69B4', x: 201, y: 94, rotation: -30 }
]);

// Chocolate Mint
createCupcakeImage('chocolate-mint.jpg', '#8B4513', '#98FB98', [
    { type: 'circle', color: '#228B22', x: 140, y: 95, radius: 8 },
    { type: 'circle', color: '#228B22', x: 160, y: 90, radius: 8 }
]);

// Chocolate Raspberry
createCupcakeImage('chocolate-raspberry.jpg', '#8B4513', '#C71585', [
    { type: 'circle', color: '#8B0000', x: 120, y: 110, radius: 2 },
    { type: 'circle', color: '#8B0000', x: 180, y: 105, radius: 2 },
    { type: 'circle', color: '#8B0000', x: 140, y: 95, radius: 2 },
    { type: 'circle', color: '#8B0000', x: 160, y: 100, radius: 2 }
]);

// Vanilla Classic
createCupcakeImage('vanilla-classic.jpg', '#F5DEB3', '#FFFACD', [
    { type: 'circle', color: '#8B7355', x: 110, y: 95, radius: 1 },
    { type: 'circle', color: '#8B7355', x: 130, y: 90, radius: 1 },
    { type: 'circle', color: '#8B7355', x: 150, y: 85, radius: 1 },
    { type: 'circle', color: '#8B7355', x: 170, y: 100, radius: 1 }
]);

// Vanilla Bean
createCupcakeImage('vanilla-bean.jpg', '#F5DEB3', '#FFFACD', [
    { type: 'circle', color: '#8B7355', x: 120, y: 95, radius: 1.5 },
    { type: 'circle', color: '#8B7355', x: 140, y: 90, radius: 1.5 },
    { type: 'circle', color: '#8B7355', x: 160, y: 85, radius: 1.5 },
    { type: 'circle', color: '#8B7355', x: 180, y: 100, radius: 1.5 }
]);

// Vanilla Coconut
createCupcakeImage('vanilla-coconut.jpg', '#F5DEB3', '#FFFACD', [
    { type: 'circle', color: '#8B7355', x: 110, y: 95, radius: 2 },
    { type: 'circle', color: '#8B7355', x: 130, y: 90, radius: 2 },
    { type: 'circle', color: '#8B7355', x: 150, y: 85, radius: 2 },
    { type: 'circle', color: '#8B7355', x: 170, y: 100, radius: 2 }
]);

// Strawberry
createCupcakeImage('strawberry.jpg', '#F5DEB3', '#FFB6C1', [
    { type: 'circle', color: '#8B0000', x: 110, y: 95, radius: 1.5 },
    { type: 'circle', color: '#8B0000', x: 130, y: 90, radius: 1.5 },
    { type: 'circle', color: '#8B0000', x: 150, y: 85, radius: 1.5 },
    { type: 'circle', color: '#8B0000', x: 170, y: 100, radius: 1.5 },
    { type: 'circle', color: '#8B0000', x: 190, y: 95, radius: 1.5 }
]);

// Lemon Blueberry
createCupcakeImage('lemon-blueberry.jpg', '#F5DEB3', '#FFD700', [
    { type: 'circle', color: '#4169E1', x: 110, y: 95, radius: 2 },
    { type: 'circle', color: '#4169E1', x: 130, y: 90, radius: 2 },
    { type: 'circle', color: '#4169E1', x: 150, y: 85, radius: 2 },
    { type: 'circle', color: '#4169E1', x: 170, y: 100, radius: 2 },
    { type: 'circle', color: '#4169E1', x: 190, y: 95, radius: 2 }
]);

// Orange Dreamsicle
createCupcakeImage('orange-dreamsicle.jpg', '#F5DEB3', '#FFA500', [
    { type: 'circle', color: '#FF8C00', x: 110, y: 95, radius: 1.5 },
    { type: 'circle', color: '#FF8C00', x: 130, y: 90, radius: 1.5 },
    { type: 'circle', color: '#FF8C00', x: 150, y: 85, radius: 1.5 },
    { type: 'circle', color: '#FF8C00', x: 170, y: 100, radius: 1.5 }
]);

// Red Velvet
createCupcakeImage('red-velvet.jpg', '#8B0000', '#F0E68C', [
    { type: 'sprinkle', color: '#FF0000', x: 90, y: 85, rotation: 0 },
    { type: 'sprinkle', color: '#FF0000', x: 110, y: 80, rotation: 15 },
    { type: 'sprinkle', color: '#FF0000', x: 130, y: 90, rotation: -15 },
    { type: 'sprinkle', color: '#FF0000', x: 150, y: 85, rotation: 30 },
    { type: 'sprinkle', color: '#FF0000', x: 170, y: 100, rotation: -30 },
    { type: 'sprinkle', color: '#FF0000', x: 190, y: 95, rotation: 45 }
]);

// Carrot Cake
createCupcakeImage('carrot-cake.jpg', '#FFA500', '#F0E68C', [
    { type: 'circle', color: '#8B4513', x: 110, y: 95, radius: 2 },
    { type: 'circle', color: '#8B4513', x: 130, y: 90, radius: 2 },
    { type: 'circle', color: '#8B4513', x: 150, y: 85, radius: 2 },
    { type: 'circle', color: '#8B4513', x: 170, y: 100, radius: 2 }
]);

// Salted Caramel
createCupcakeImage('salted-caramel.jpg', '#F5DEB3', '#D2691E', [
    { type: 'circle', color: '#8B4513', x: 110, y: 95, radius: 1.5 },
    { type: 'circle', color: '#8B4513', x: 130, y: 90, radius: 1.5 },
    { type: 'circle', color: '#8B4513', x: 150, y: 85, radius: 1.5 },
    { type: 'circle', color: '#8B4513', x: 170, y: 100, radius: 1.5 }
]);

console.log('All cupcake images created successfully!');
console.log(`Images saved to: ${assetsDir}`);
