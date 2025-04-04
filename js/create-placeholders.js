const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// Create directories if they don't exist
const directories = [
  'img',
  'img/portfolio',
  'img/gallery',
  'img/about'
];

directories.forEach(dir => {
  const dirPath = path.join(__dirname, '..', dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
});

// Function to create a simple colored rectangle image with text
function createPlaceholderImage(width, height, color, text, outputPath) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Fill background
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, width, height);
  
  // Add text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  
  // Save image
  const buffer = canvas.toBuffer('image/jpeg');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created placeholder image: ${outputPath}`);
}

// Create placeholder images for portfolio
for (let i = 1; i <= 12; i++) {
  createPlaceholderImage(
    800, 
    600, 
    '#FF5500', 
    `Portfolio Item ${i}`, 
    path.join(__dirname, '..', `img/portfolio/placeholder${i}.jpg`)
  );
}

// Create placeholder images for gallery
const galleryCategories = ['commercial', 'keyvisual', 'portrait', 'landscape'];
galleryCategories.forEach(category => {
  for (let i = 1; i <= 3; i++) {
    createPlaceholderImage(
      800, 
      800, 
      '#333333', 
      `${category.charAt(0).toUpperCase() + category.slice(1)} ${i}`, 
      path.join(__dirname, '..', `img/gallery/${category}${i}.jpg`)
    );
  }
});

// Create profile image
createPlaceholderImage(
  600, 
  800, 
  '#222222', 
  'Profile Photo', 
  path.join(__dirname, '..', 'img/about/profile.jpg')
);

// Create logo and favicon
createPlaceholderImage(
  200, 
  50, 
  '#000000', 
  'STORYWORK', 
  path.join(__dirname, '..', 'img/logo.png')
);

createPlaceholderImage(
  32, 
  32, 
  '#FF5500', 
  'SW', 
  path.join(__dirname, '..', 'img/favicon.png')
);

// Create hero background
createPlaceholderImage(
  1920, 
  1080, 
  '#000000', 
  'Hero Background', 
  path.join(__dirname, '..', 'img/hero-bg.jpg')
);

console.log('All placeholder images created successfully!');
