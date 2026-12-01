# Domain Setup Guide - Coral Electrical & CCTV

## Quick Start: Point Your Domain to Vercel

Your website is live at: **https://coral-project-preview.vercel.app/**

To use your custom domain `coralelectrical.ie`:

### Option 1: Vercel DNS (Recommended - Easiest)
1. Log in to Vercel Dashboard
2. Go to **Project Settings → Domains**
3. Click "Add Domain"
4. Enter: `coralelectrical.ie`
5. Vercel will show you nameservers to add to your domain registrar
6. At your domain registrar, change nameservers to:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
7. Wait 5-30 minutes for propagation

### Option 2: Custom Nameservers (If using CNAME)
1. At your domain registrar, add a CNAME record:
   - **Record**: `cname.vercel-dns.com`
   - For root domain: Set up with your registrar's preferred method
2. Wait for DNS propagation

### DNS Records Reference
If your registrar requires manual DNS setup:

**For root domain (coralelectrical.ie):**
```
Type: A
Value: 76.76.19.165

Type: AAAA
Value: 2606:4700:3031::6c4c:13a5
```

**For www subdomain (www.coralelectrical.ie):**
```
Type: CNAME
Value: cname.vercel-dns.com
```

---

## Verifying It Works

1. **Wait for propagation**: 5-30 minutes (sometimes up to 48 hours)
2. **Test the URL**: https://coralelectrical.ie
3. **Check HTTPS**: Should show padlock icon
4. **Check in Search Console**: Add domain to Google Search Console

---

## Common Registrars

### GoDaddy
1. Log in to GoDaddy account
2. Go to **My Products → Domain**
3. Click domain name
4. Click **Manage DNS**
5. Add/update records as shown above

### Namecheap
1. Log in to Namecheap
2. Go to **Dashboard → Domain List**
3. Click **Manage** next to your domain
4. Go to **Advanced DNS**
5. Add records as shown above

### Bluehost
1. Log in to Bluehost
2. Go to **Domains**
3. Click **Manage Domain**
4. Go to **DNS Management**
5. Add records as shown above

### Other Registrars
- Access your domain's DNS management section
- Look for "Advanced DNS", "DNS Records", or "Manage DNS"
- Add the CNAME or A records as shown above

---

## Troubleshooting

### "Domain not found after setup"
- Wait 15-30 minutes for DNS propagation
- Clear browser cache (Ctrl+Shift+Delete)
- Try different browser or incognito mode
- Check DNS status at: https://whatsmydns.net/

### "HTTPS not working (certificate pending)"
- Vercel usually issues certificate within seconds
- If still pending after 1 hour, check Vercel dashboard
- Verify domain is correctly added in Vercel project settings

### "Domain conflicts with another service"
- Check no other services are pointing to this domain
- Verify nameservers or CNAME records are correct
- Remove conflicting DNS records

### "Site shows Vercel default page"
- Ensure you added domain in Vercel project settings (not just DNS)
- Wait for DNS propagation
- Try accessing from different device/network

---

## After Domain is Live

### 1. Test Everything Works
```
✓ Visit https://coralelectrical.ie
✓ All links and images load
✓ Mobile menu works
✓ Click phone/WhatsApp buttons
✓ Check in Google Chrome, Firefox, Safari, and Edge
```

### 2. Add to Google Search Console
1. Go to https://search.google.com/search-console
2. Add property: `coralelectrical.ie`
3. Verify ownership
4. Submit sitemap: `https://coralelectrical.ie/sitemap.xml`

### 3. Submit to Search Engines
- Google: Search Console
- Bing: Bing Webmaster Tools
- Yandex: Yandex Webmaster (if targeting Russia)

### 4. Set Up Analytics (Optional)
Add Google Analytics to track visitors:
- Google Analytics 4
- Plausible Analytics
- Fathom Analytics

### 5. Set Up Email Forwarding
Consider email forwarding for `info@coralelectrical.ie`:
- Gmail forwarding
- Bluehost forwarding
- Domain forwarding service

---

## Important Reminders

✅ **Domain is registered through**: [Your registrar]
✅ **Domain renewal date**: [Check your registrar]
✅ **Auto-renewal**: [Should be enabled to avoid expiration]
✅ **DNS pointing to**: Vercel (via nameservers or CNAME)
✅ **SSL/TLS**: Automatically managed by Vercel ✓

---

## Support

- **Vercel Docs**: https://vercel.com/docs/getting-started-with-vercel
- **Domain Registrar Support**: Contact your registrar's support
- **Vercel Support**: https://vercel.com/support

---

**Once your domain is pointing to Vercel, your site goes live immediately! 🚀**
