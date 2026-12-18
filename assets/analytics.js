/* BrandIntel Media: consent-first analytics. No form data is sent to GA4. */
(() => {
  'use strict';
  const id = 'G-LD6N1QRCSW';
  const preferenceKey = 'brandintel-analytics-consent-v1';
  let enabled = false, started = false, banner;
  function choice() { try { return localStorage.getItem(preferenceKey); } catch { return null; } }
  function persist(value) { try { localStorage.setItem(preferenceKey, value); return true; } catch { return false; } }
  function cleanUrl(value) {
    try { const u = new URL(value); return u.protocol === 'https:' || u.protocol === 'http:' ? u.origin + u.pathname : ''; }
    catch { return ''; }
  }
  function track(name, parameters = {}) {
    if (!enabled || typeof window.gtag !== 'function') return;
    // Only the two explicitly supported events are callable from site scripts.
    if (name === 'generate_lead') window.gtag('event',name,{lead_source:'website_contact_form',send_to:id});
    if (name === 'report_view') window.gtag('event',name,{report_type:'social_listening',send_to:id});
  }
  window.brandIntelAnalytics = { track };
  function start() {
    if (started || !enabled) return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',id,{
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_flags:'SameSite=Lax;Secure', send_page_view:true,
      page_location:cleanUrl(location.href), page_referrer:cleanUrl(document.referrer)
    });
    const tag = document.createElement('script');
    tag.async = true; tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
    if (location.pathname === '/reports/social-listening-report.html') track('report_view');
  }
  function clearCookies() {
    document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>n==='_ga'||n.startsWith('_ga_')).forEach(n=>{
      for (const domain of ['', '; domain=brandintelmedia.com', '; domain=.brandintelmedia.com']) {
        document.cookie=n+'=; Max-Age=0; path=/; Secure; SameSite=Lax'+domain;
      }
    });
  }
  function setPreference(value) {
    const wasEnabled = enabled;
    const saved = persist(value);
    enabled = value === 'allow' && saved;
    if (banner) banner.hidden = true;
    if (enabled) start();
    else {
      window['ga-disable-' + id] = true;
      if (wasEnabled || started) {
        clearCookies();
        // Remove the loaded tag from the next document by reloading only after revocation.
        if (saved) location.reload();
      }
    }
  }
  function makeButton(text, fn, className) {
    const b = document.createElement('button');
    b.type = 'button'; b.className=className; b.textContent=text;
    b.addEventListener('click',fn); return b;
  }
  function renderPreferences() {
    const css = document.createElement('style');
    css.textContent = '.bi-consent[hidden]{display:none!important}.bi-consent{position:fixed;bottom:16px;left:16px;right:16px;margin:auto;max-width:760px;z-index:10000;padding:17px 20px;background:#102438;color:#f5f9fc;border:1px solid #45647a;border-radius:8px;box-shadow:0 8px 28px #0005;font:14px/1.5 Arial,sans-serif;display:flex;align-items:center;gap:16px}.bi-consent p{margin:0!important;color:#e6eef6!important;font:inherit!important}.bi-consent a{color:#a5edf2!important;text-decoration:underline!important}.bi-consent-buttons{display:flex;gap:8px;flex-shrink:0}.bi-consent button{cursor:pointer;font:600 13px/1.25 Arial,sans-serif;padding:10px 12px;border-radius:4px;border:1px solid #5b7b90;background:#102438;color:#fff}.bi-consent button.bi-allow{background:#00c8d6;color:#06202c;border-color:#00c8d6}.bi-consent button:focus-visible,.bi-cookie-settings:focus-visible{outline:2px solid #00c8ff;outline-offset:3px}.bi-cookie-settings{cursor:pointer;background:none;border:0;padding:8px 0;color:inherit;font:inherit;font-size:12px;text-decoration:underline;margin:0 10px}.bi-consent-footer{text-align:center;padding:8px 12px;font:12px Arial,sans-serif;color:#6c8ba1}@media(max-width:600px){.bi-consent{flex-direction:column;align-items:flex-start;bottom:10px;left:10px;right:10px;padding:14px;gap:12px}.bi-consent-buttons{width:100%}.bi-consent button{flex:1}}@media print{.bi-consent,.bi-cookie-settings,.bi-consent-footer{display:none!important}}';
    document.head.appendChild(css);
    banner=document.createElement('section'); banner.className='bi-consent'; banner.setAttribute('aria-label','Analytics preferences');
    const info=document.createElement('p');
    info.append('Optional analytics cookies help us understand site visits, report views and completed inquiries. Google Analytics is off unless you allow it. ');
    const link=document.createElement('a'); link.href='https://policies.google.com/privacy'; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent='Google privacy information'; info.append(link,'.');
    const buttons=document.createElement('div'); buttons.className='bi-consent-buttons';
    buttons.append(makeButton('Decline',()=>setPreference('decline'),'bi-decline'),makeButton('Allow analytics',()=>setPreference('allow'),'bi-allow'));
    banner.append(info,buttons); banner.hidden=choice()!==null;
    const settings=makeButton('Analytics preferences',()=>{banner.hidden=false;buttons.querySelector('button').focus();},'bi-cookie-settings');
    const footer=document.querySelector('footer'); if (footer) footer.append(settings); else { const wrapper=document.createElement('div'); wrapper.className='bi-consent-footer'; wrapper.append(settings); document.body.append(wrapper); }
    document.body.append(banner);
  }
  if (choice()==='allow') { enabled=true; start(); } else window['ga-disable-' + id]=true;
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',renderPreferences,{once:true}); else renderPreferences();
})();
