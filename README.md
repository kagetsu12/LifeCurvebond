# 部署（Cloudflare Workers + Static Assets）

本仓库是纯静态站点（`*.html` + `css/` + `js/`）。已提供 `wrangler.jsonc`，可以直接用 Wrangler v4 部署静态资源。

## 一键部署

```bash
npx wrangler deploy
```

如果你在 CI/托管平台里配置“Deploy Command”，保持为 `npx wrangler deploy` 即可。

# LifeCurvebond - Lifestyle Blog Website

A minimalist, clean lifestyle blog website featuring curated content across six categories: Fashion & Accessories, Health & Beauty, Home & Garden, Travel & Accommodation, Finance & Insurance, and Food & Beverage.

## Features

- **Minimalist Design**: Clean, spacious layout with limited colors and simple lines
- **Six Content Categories**: Comprehensive coverage of lifestyle topics
- **Article Management**: 5 featured articles with detailed content and product recommendations
- **Search Functionality**: Real-time search across articles, products, and reviews
- **Category Filtering**: Browse articles by category
- **Pagination**: Easy navigation through article listings
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Subtle transitions and fade-in effects
- **Social Media Integration**: Connected social media icons in footer
- **Contact Form**: Easy way for visitors to get in touch
- **About Page**: Information about the blog and its mission

## Project Structure

```
LifeCurvebond/
├── index.html          # Homepage
├── category.html       # Category listing page
├── article-1.html      # Article detail pages (1-5)
├── article-2.html
├── article-3.html
├── article-4.html
├── article-5.html
├── about.html          # About page
├── contact.html        # Contact page
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   ├── data.js        # Articles and data
│   └── main.js        # Main JavaScript functionality
└── README.md          # This file
```

## Getting Started

1. Open `index.html` in a web browser
2. No build process or server required - it's a static website
3. All functionality works client-side using vanilla JavaScript

## Articles Included

1. **Sustainable Fashion: Top 5 Eco-Friendly Clothing Brands for 2025** (March 15, 2025)
   - Category: Fashion & Accessories
   - Includes product recommendations

2. **The Ultimate Skincare Routine: Science-Backed Products for Glowing Skin** (May 20, 2025)
   - Category: Health & Beauty
   - Includes product recommendations

3. **Minimalist Home Design: Creating Calm Spaces with Less** (July 10, 2025)
   - Category: Home & Garden
   - Includes product recommendations

4. **Hidden Gems: Underrated European Destinations for 2025** (August 25, 2025)
   - Category: Travel & Accommodation
   - Includes platform recommendations

5. **Smart Financial Planning: Investment Strategies for Young Professionals** (October 5, 2025)
   - Category: Finance & Insurance
   - Includes investment product recommendations

## Design Philosophy

The website follows a minimalist design approach with:
- **Extensive white space** for breathing room
- **Limited color palette** (primarily black, white, and grays)
- **Clean typography** with simple, readable fonts
- **Functional design** that prioritizes content over decoration
- **Smooth transitions** for a polished user experience

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all screen sizes

## Customization

- **Articles**: Edit `js/data.js` to add, modify, or remove articles
- **Styling**: Modify `css/style.css` to change colors, fonts, or layout
- **Functionality**: Update `js/main.js` to add new features

## Notes

- Images are loaded from Unsplash (placeholder images)
- Social media links are placeholder URLs - update with your actual profiles
- Contact form currently shows an alert - integrate with your backend as needed
- All content is in English as requested

## License

© 2025 LifeCurvebond. All rights reserved.

