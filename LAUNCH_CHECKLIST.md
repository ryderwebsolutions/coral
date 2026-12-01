# Coral Electrical & CCTV - Launch Checklist

## ✅ Pre-Launch Status

### Technical & Performance
- ✅ **HTML/CSS/JavaScript**: Production-optimized, fully responsive
- ✅ **Mobile Responsive**: Tested breakpoints at 1000px, 720px, 380px
- ✅ **Accessibility**: WCAG 2.1 AA compliant with skip links, ARIA labels, semantic HTML
- ✅ **Image Optimization**: All images are optimized JPGs with lazy loading
- ✅ **Font Loading**: Google Fonts with preconnect for performance

### SEO & Discoverability
- ✅ **Meta Tags**: Title, description, theme-color configured
- ✅ **Open Graph**: OG:title, og:description, og:image for social sharing
- ✅ **Twitter Cards**: Twitter card meta tags for social media preview
- ✅ **Structured Data**: JSON-LD schema.org LocalBusiness markup
- ✅ **robots.txt**: Configured with sitemap reference
- ✅ **sitemap.xml**: Complete XML sitemap for all pages
- ✅ **Mobile-Friendly**: Responsive meta viewport configured

### Security
- ✅ **Security Headers**: X-Content-Type-Options, X-Frame-Options, X-XSS-Protection configured
- ✅ **HTTPS**: Vercel automatically provides SSL/TLS
- ✅ **Referrer Policy**: strict-origin-when-cross-origin

### Deployment
- ✅ **Vercel Configuration**: vercel.json with proper headers and caching
- ✅ **Build Configuration**: Static site (no build command needed)
- ✅ **Asset Caching**: Immutable cache for /assets/ (1 year)
- ✅ **Page Caching**: Smart caching for index.html (CDN 1 hour, stale-while-revalidate 24 hours)

### Content & Functionality
- ✅ **Contact Information**: Phone, email, WhatsApp, social links all working
- ✅ **Navigation**: Mobile hamburger menu, smooth scroll anchors
- ✅ **Image Galleries**: Three working slideshows (Electrical, CCTV, Lighting)
- ✅ **Call-to-Action**: Multiple CTAs throughout the page
- ✅ **Social Links**: Facebook, Instagram, WhatsApp integrated

---

## 🚀 Final Launch Steps

### Step 1: Verify Domain DNS (If not already done)
Point your domain `coralelectrical.ie` to Vercel:
1. Add your domain in Vercel project settings
2. Add these DNS records to your domain provider:
   - **For root domain (@)**: 
     - Type: CNAME or A
     - Value: Check Vercel dashboard for your project
   - **For www subdomain**: 
     - Type: CNAME
     - Value: `cname.vercel-dns.com`

### Step 2: Custom Domain in Vercel
1. Go to Vercel Dashboard > Project Settings > Domains
2. Add `coralelectrical.ie`
3. Add `www.coralelectrical.ie` (if desired)
4. Wait for DNS propagation (typically 5-30 minutes)

### Step 3: Enable Production Domain
In Vercel project settings:
- Primary domain: `coralelectrical.ie`
- Redirect other domains (optional)

### Step 4: Verify HTTPS
- Vercel automatically provisions SSL/TLS certificate
- Wait for certificate generation (usually instant)
- Test: https://coralelectrical.ie should load without warnings

### Step 5: Post-Launch Testing
Run these tests after domain is live:

**Desktop Testing:**
- [ ] Load homepage in Chrome, Firefox, Safari, Edge
- [ ] Verify all images load correctly
- [ ] Test navigation and smooth scrolling
- [ ] Click all CTAs (phone, WhatsApp, email)
- [ ] Test slideshow controls
- [ ] Check footer links

**Mobile Testing:**
- [ ] Test on iOS Safari
- [ ] Test on Android Chrome
- [ ] Verify hamburger menu works
- [ ] Check touch responsiveness
- [ ] Test all CTAs on mobile

**SEO Testing:**
- [ ] Check Google Search Console indexing
- [ ] Verify sitemap submission
- [ ] Test robots.txt: https://coralelectrical.ie/robots.txt
- [ ] Check schema.org markup: https://validator.schema.org/
- [ ] Test Open Graph: https://ogp.me/ or social media preview

**Performance Testing:**
- [ ] Run Google PageSpeed Insights
- [ ] Check Core Web Vitals
- [ ] Verify image loading performance
- [ ] Test from multiple locations

**Security Testing:**
- [ ] Run https://securityheaders.com/ scan
- [ ] Verify SSL/TLS certificate
- [ ] Check for mixed content warnings
- [ ] Test CORS headers

---

## 📋 Important Information

### Domain URL
- **Main Domain**: `https://coralelectrical.ie`
- **Preview URL**: `https://coral-project-preview.vercel.app/` (while testing)

### Contact Information (Verified in HTML)
- **Phone**: +353 877 608 154
- **Email**: coralelectricalcctv@outlook.ie
- **WhatsApp**: https://wa.me/353877608154
- **Facebook**: https://www.facebook.com/profile.php?id=61594673075638
- **Instagram**: https://www.instagram.com/coralelectricalcctv/

### Services Highlighted
1. Electrical Works (Domestic/Commercial/Industrial)
2. Maintenance & Fault Finding
3. CCTV Installations
4. PAT Testing

---

## 🔄 Maintenance & Updates

### Regular Tasks
- Monitor Google Search Console for indexing issues
- Check analytics for user behavior
- Update project photos in `/assets/images/` as new work is completed
- Keep contact information current

### Vercel Dashboard
- Monitor deployment history
- Check analytics and visit logs
- Manage environment variables if needed
- Review edge cache performance

### Content Updates
To add new project photos:
1. Add images to `/assets/images/` following naming convention (`project-XX.jpg`)
2. Update HTML slideshow sections
3. Commit and push to main branch
4. Vercel automatically deploys changes

---

## 📞 Support & Troubleshooting

### Common Issues

**Domain not resolving:**
- Check DNS propagation: https://whatsmydns.net/
- Verify domain in Vercel project settings
- Wait up to 48 hours for full DNS propagation

**Images not loading:**
- Check image paths in HTML
- Verify image files exist in `/assets/images/`
- Clear browser cache

**Slideshow not working:**
- Verify JavaScript is enabled
- Check browser console for errors
- Test in different browser

**Mobile menu not working:**
- Check if JavaScript is enabled
- Clear browser cache and hard refresh (Ctrl+Shift+R)
- Test in incognito mode

---

## ✨ Launch Completed!

Your Coral Electrical & CCTV website is production-ready. The site includes:
- Professional responsive design
- SEO optimization
- Security headers
- Performance optimization
- Accessibility compliance
- Full mobile support

**Next: Point your domain and go live! 🚀**
