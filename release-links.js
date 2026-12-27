'use strict';
(() => {
  const stores = {
    'Spotify': /^open\.spotify\.com\/(?:intl-[a-z]+\/)?album\/[A-Za-z0-9]{22}$/,
    'Apple Music': /^music\.apple\.com\/[a-z]{2}\/album\/(?:[^/]+\/)?\d+\/?$/,
    'YouTube Music': /^music\.youtube\.com\/(?:playlist|browse\/[^/]+)$/,
    'Amazon Music': /^music\.amazon\.(?:in|com|co\.uk|de|jp|co\.jp|fr|it|es|ca|com\.au|com\.br|com\.mx)\/albums\/[A-Z0-9]+\/?$/,
    'JioSaavn': /^(?:www\.)?jiosaavn\.com\/album\/.+/,
    'Deezer': /^(?:www\.)?deezer\.com\/(?:[a-z]{2}\/)?album\/\d+\/?$/,
    'TIDAL': /^(?:listen\.|www\.)?tidal\.com\/(?:browse\/)?album\/\d+\/?$/,
    'FLO': /^www\.music-flo\.com\/detail\/album\/\d+\/albumtrack$/,
    'Gaana': /^gaana\.com\/album\/.+/,
    'Anghami': /^play\.anghami\.com\/album\/\d+/,
    'Qobuz': /^(?:www|open|play)\.qobuz\.com\/(?:[^/]+\/)?album\/.+/,
    'SoundCloud': /^soundcloud\.com\/[^/]+\/sets\/.+/,
    'Audiomack': /^audiomack\.com\/[^/]+\/album\/.+/,
    'Boomplay': /^(?:www\.)?boomplay\.com\/albums\/.+/,
    'YouTube': /^(?:www\.)?youtube\.com\/playlist$/,
    'KKBOX': /^(?:www\.)?kkbox\.com\/(?:[^/]+\/)*album\/.+/,
    'Pandora': /^(?:www\.)?pandora\.com\/artist\/[^/]+\/[^/]+\/AL.+/,
    'iTunes': /^itunes\.apple\.com\/(?:[a-z]{2}\/)?album\/.+/,
    'Napster': /^(?:play|web)\.napster\.com\/.*album\/.+/,
    'JOOX': /^(?:www\.)?joox\.com\/(?:[^/]+\/)?album\/.+/,
    'Yandex Music': /^music\.yandex\.(?:ru|com)\/album\/\d+/,
    'NetEase Cloud Music': /^music\.163\.com\/album$/,
    'QQ Music': /^y\.qq\.com\/.*albumDetail\/.+/,
    'Wynk': /^wynk\.in\/music\/album\/.+/
  };
  const icons = {"Spotify": "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z", "YouTube Music": "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z", "Deezer": "M.693 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807C.312 4.41 0 5.666 0 7.217s.312 2.808.693 2.808ZM21.038 1.56c-.364 0-.684.805-.91 2.096C19.765 1.446 19.184 0 18.526 0c-.78 0-1.464 2.036-1.784 5-.312-2.158-.788-3.536-1.325-3.536-.745 0-1.386 2.704-1.62 6.472-.442-1.932-1.083-3.145-1.793-3.145s-1.35 1.213-1.793 3.145c-.242-3.76-.874-6.463-1.628-6.463-.537 0-1.013 1.378-1.325 3.535C6.938 2.036 6.262 0 5.474 0c-.658 0-1.247 1.447-1.602 3.665-.217-1.291-.546-2.105-.91-2.105-.675 0-1.221 2.807-1.221 6.272 0 3.466.546 6.273 1.221 6.273.277 0 .537-.476.736-1.273.32 2.928.996 4.938 1.776 4.938.606 0 1.143-1.204 1.507-3.11.251 3.622.875 6.195 1.602 6.195.46 0 .875-1.023 1.187-2.677C10.142 21.6 11 24 12.004 24c1.005 0 1.863-2.4 2.235-5.822.312 1.654.727 2.677 1.186 2.677.728 0 1.352-2.573 1.603-6.195.364 1.906.9 3.11 1.507 3.11.78 0 1.455-2.01 1.775-4.938.208.797.46 1.273.737 1.273.675 0 1.22-2.807 1.22-6.273-.008-3.457-.553-6.272-1.23-6.272ZM23.307 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807-.381 0-.693 1.256-.693 2.807s.312 2.808.693 2.808Z", "Audiomack": "M.331 11.378s.5418-.089.765.1439c.2234.2332.077.7156-.2195.7237-.2965.01-.5705.063-.765-.1439-.1946-.2066-.1424-.6218.2195-.7237m5.881 3.2925c-.0522.01-.1075-.018-.164-.059-.3884-.5413-.5287-2.3923-.707-2.5025-.185-.1144-.8545 1.0255-2.1862.903-.5569-.051-1.1236-.4121-1.4573-.662.031-.4206.0364-1.4027.8659-1.0833.5038.1939 1.3667.7266 2.1245-.23.8378-1.0579 1.2999-.7506 1.577-.5206.2771.23.0925 1.4259.5058 1.0916.4133-.3343 2.082-2.4103 2.082-2.4103s1.292-1.303 1.4898.067c.1979 1.3698 1.0403 2.8877 1.2635 2.8445.2234-.043 2.8223-5.3253 3.1945-5.666.3722-.3409 1.6252-.2961 1.5657.5781-.0596.8742-.1871 6.308-.1871 6.308s-.147 1.5311.0924.7128c.0992-.3392.206-.6453.3392-1.0024.6414-2.0534 1.734-5.5613 2.2784-7.3688.1252-.4325.233-.8037.3166-1.0891l.0001-.0008a3.5925 3.5925 0 0 1 .0973-.3305c.0455-.1532.0763-.2546.0858-.2813.0243-.068.0925-.1192.1884-.157.0962-.061.1995-.064.3165-.067.3021-.027.6907.012 1.0401.1119.1018 0 .2125.037.3172.1118v.0001s.0063 0 .0151.01c.0023 0 .0048 0 .0073.01.0219.015.0573.045.0983.095.0012 0 .0025 0 .004.01.017.021.0341.045.0515.073.1952.2863.315.814.1948 1.7498-.2996 2.3354-.5316 7.1397-.5316 7.1397s-.0461.2298.4353-.782c.0167-.035.0383-.066.058-.098.026-.017.0552-.042.0913-.085.2974-.3546 1.0968-.5629 1.6512-.5586.2336.028.4293.087.5462.1609.2188.333.0897 1.562.0897 1.562-.4612.043-1.3403.2908-1.6519.3366-.3118.046-.7852 2.0699-1.4433 1.8629-.6581-.2069-2.1246-1.1268-2.1246-1.2533 0-.1102.1152-1.4546.1453-1.8016.0022-.024.004-.046.0058-.068a.152.152 0 0 1 .0014-.014l-.0002.0003c.0213-.2733.0023-.3927-.1239-.1199-.1086.2346-.581 1.7359-1.1078 3.3709-.0556.1429-1.0511 3.1558-1.1818 3.5231-.156.4261-.287.7523-.3776.921-.1378.1867-.3234.3036-.5826.2252-.6465-.1954-1.4654-1.0889-1.473-1.3106-.0155-1.2503.0608-7.973-.2423-7.4127-.311.5744-2.73 4.5608-2.73 4.5608-.0405.01-.0705.01-.1062.01-.1712-.019-.4366-.074-.51-.2384-.004-.01-.0094-.018-.0129-.028-.0035-.01-.0075-.022-.0135-.04-.0329-.1097-.0463-.2289-.0753-.3265-.1082-.3652-.2813-.8886-.463-1.421-.2784-.9079-.5654-1.8366-.6127-1.9391-.0923-.2007-.2268-.116-.3475-.0002-.54.458-1.6868 2.4793-2.7225 2.5898"};
  const imgIcons = {"Apple Music": ["dsp/apple-music.png",22,22,0], "Amazon Music": ["dsp/amazon-music.png",22,22,0], "JioSaavn": ["dsp/jiosaavn-full.png",76,22,1], "Qobuz": ["dsp/qobuz-wordmark.png",56,22,1], "FLO": ["dsp/flo-icon.png",22,22,0]};
  function approved(links) {
    const out = new Map();
    for(const [name,pattern] of Object.entries(stores)){
      try {
        const u = new URL(links[name]);
        if(u.protocol !== 'https:' || u.username || u.password || u.port || !pattern.test(u.host+u.pathname)) continue;
        if(u.pathname==='/playlist' && !/^(OLAK5uy_|PL)[\w-]{10,}$/.test(u.searchParams.get('list')||'')) continue;
        if(u.hostname==='music.163.com' && !/^\d+$/.test(u.searchParams.get('id')||'')) continue;
        if(u.searchParams.has('i') && u.hostname.endsWith('apple.com')) continue;
        out.set(name,u.href);
      } catch {}
    }
    return out;
  }
  function render(id,r){
    if(!r || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) return;
    const links=approved(r.links||{});
    const card=document.querySelector('a[href="'+id+'.html"] .music-status');
    const listing=document.querySelector('a[href="'+id+'.html"] small');
    const panel=document.querySelector('[data-listen="'+id+'"]');
    const today=new Date();
    const ready=today>=new Date(r.date+'T00:00:00');
    if(!ready) return;
    if(!links.size){
      if(panel) {
        panel.previousElementSibling.firstChild.textContent='Release date · ';
        panel.textContent='Streaming links will appear here as stores make the EP available.';
        const midnight=document.querySelector('[data-midnight]');
        if(midnight)midnight.hidden=true;
      }
      return;
    }
    if(card){card.classList.replace('music-status-soon','music-status-live');card.textContent='● Listen now';}
    if(listing)listing.textContent='Listen now · '+r.tracks+' tracks';
    if(!panel)return;
    panel.previousElementSibling.firstChild.textContent='Out now · ';
    const midnight=document.querySelector('[data-midnight]');
    if(midnight)midnight.hidden=true;
    const label=document.createElement('strong');
    label.textContent='Listen now';
    panel.replaceChildren(label);
    for(const [name,url] of links){
      const a=document.createElement('a');
      a.href=url;a.rel='noopener noreferrer';a.target='_blank';
      if(icons[name]){const ns='http://www.w3.org/2000/svg';const s=document.createElementNS(ns,'svg');s.setAttribute('class','dsp-icon');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','22');s.setAttribute('height','22');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');const p=document.createElementNS(ns,'path');p.setAttribute('fill','currentColor');p.setAttribute('d',icons[name]);s.append(p);a.append(s);}
      const im=!icons[name]&&imgIcons[name];
      if(im){const i=document.createElement('img');i.className=im[3]?'dsp-logo':'dsp-icon dsp-img';i.src=im[0];i.alt='';i.width=im[1];i.height=im[2];a.append(i);}
      if(im&&im[3]){const s=document.createElement('span');s.className='dsp-sr';s.textContent=name;a.append(s,document.createTextNode(' ↗'));}
      else a.append(document.createTextNode(name+' ↗'));
      panel.append(a);
    }
    const metadata=document.querySelector('script[type="application/ld+json"]');
    const album=JSON.parse(metadata.textContent);
    if(album['@type']==='MusicAlbum' && album.name===r.title){
      album.sameAs=Array.from(links.values());
      metadata.textContent=JSON.stringify(album);
    }
  }
  async function refresh(){
    try {
      const res=await fetch('releases.json',{cache:'no-cache'});
      if(!res.ok)return;
      const data=await res.json();
      for(const id of ['yaad','christmas-2026'])render(id,data[id]);
    }catch{}
  }
  refresh();
  setInterval(()=>{if(!document.hidden)refresh()},300000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
