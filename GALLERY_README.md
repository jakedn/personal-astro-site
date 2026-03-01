# Image Gallery Project

A simple Astro-based image gallery where each image links to a URL specified in a corresponding text file.

## How It Works

The gallery reads images from the `public/gallery/` folder. For each image, it looks for a matching `.txt` file containing the URL to link to.

### File Structure

```
public/gallery/
├── photo1.jpg
├── photo1.txt    (contains: https://example.com)
├── photo2.png
├── photo2.txt    (contains: https://github.com)
└── ...
```

### Adding Images

1. Place your image file in `public/gallery/` (supports: .jpg, .jpeg, .png, .gif, .webp, .svg)
2. Create a `.txt` file with the same name as your image
3. Put the link URL in the `.txt` file

**Example:**
- Image: `sunset.jpg`
- Text file: `sunset.txt` containing `https://example.com/sunset`

## Running the Project

```bash
# Install dependencies (if needed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

- Responsive grid layout
- Hover effects on images
- Opens links in new tab
- Lazy loading for images
- Supports multiple image formats
- Automatic pairing of images with their links
