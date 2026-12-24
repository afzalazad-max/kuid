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
      a.href=url;a.textContent=name+' ↗';a.rel='noopener noreferrer';a.target='_blank';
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
