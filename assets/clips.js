/*
 * Clip tiles on the landing page:
 *   1. draws a short-form-app style overlay (TikTok / Instagram Reels / YouTube Shorts)
 *      on top of each portrait clip
 *   2. loads and plays the videos only while they are on screen
 *
 * To change what the overlays say, edit CONFIG below. Keep the numbers honest if
 * you present them as real results; change them to the real figures when you have them.
 */
(function () {
  'use strict';

  var CONFIG = {
    tiktok: {
      handle: 'savaurxi.clips',
      caption: 'He did NOT see that coming 😭',
      tags: '#clips #fyp #streamer',
      sound: 'original sound - savaurxi.clips',
      likes: '1.2M',
      comments: '8,421',
      saves: '54.3K',
      shares: '21.7K',
      topComments: [['mia.edits', 'no way this is real 😂'], ['kai_v', 'clipped it perfectly 🔥']]
    },
    instagram: {
      handle: 'savaurxi.clips',
      caption: 'The reaction is everything 💀',
      tags: '#reels #streamer',
      audio: 'savaurxi.clips · Original audio',
      likes: '1M',
      comments: '3,204',
      shares: '12.1K',
      topComments: [['lena.reacts', 'I replayed this 10 times 😭'], ['ravi.cuts', 'this edit is clean']]
    },
    youtube: {
      handle: '@savaurxi',
      title: 'He did NOT see that coming',
      tags: '#shorts #streamer',
      sound: 'Original sound - savaurxi',
      likes: '1M',
      comments: '2,931',
      topComments: [['@noahplays', 'peak content right here'], ['@zarafilms', 'subscribed for this 🔥']]
    }
  };

  var ICONS = {
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    heartO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5S4 15.6 4 9.5A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20 9.5c0 6.1-8 11-8 11z"/></svg>',
    comment: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>',
    commentO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 11.6a8.1 8.1 0 0 1-11.7 7.2L3.5 20.5l1.7-5A8.1 8.1 0 1 1 20.5 11.6z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>',
    thumbUp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
    thumbDown: '<svg viewBox="0 0 24 24" fill="currentColor"><path transform="rotate(180 12 12)" d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>',
    remix: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>'
  };

  var CSS = [
    '.clip-tile{container-type:inline-size}',
    '.ov{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;line-height:1.2;text-shadow:0 1px 3px rgba(0,0,0,.6);background:linear-gradient(to bottom,rgba(0,0,0,.32) 0,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 52%,rgba(0,0,0,.62) 100%)}',
    '.ov *{box-sizing:border-box}',
    '.ov-ic{display:block;width:10cqw;height:10cqw;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}',
    '.ov-ic svg{display:block;width:100%;height:100%}',
    '.ov-top{position:absolute;top:3.5cqw;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:5cqw;font-size:5.6cqw;font-weight:700}',
    '.ov-dim{opacity:.65;font-weight:600}',
    '.ov-tab{position:relative}',
    '.ov-tab:after{content:"";position:absolute;left:25%;right:25%;bottom:-1.6cqw;height:.7cqw;background:#fff;border-radius:1cqw}',
    '.ov-topr{position:absolute;right:3.5cqw;top:3.2cqw;display:flex;gap:3.5cqw}',
    '.ov-topr .ov-ic{width:7cqw;height:7cqw}',
    '.ov-topl{position:absolute;left:4cqw;top:3.4cqw;font-size:6.4cqw;font-weight:700}',
    '.ov-rail{position:absolute;right:2.8cqw;bottom:7cqw;display:flex;flex-direction:column;align-items:center;gap:4.2cqw;width:13cqw}',
    '.ov-act{display:flex;flex-direction:column;align-items:center;gap:.6cqw;font-size:4.6cqw;font-weight:700}',
    '.ov-av{position:relative;flex:none;width:11cqw;height:11cqw;border-radius:50%;background:linear-gradient(135deg,#C8232C,#FF5A5F);border:.6cqw solid #fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:5.4cqw;text-shadow:none}',
    '.ov-plus{position:absolute;left:50%;bottom:-2.6cqw;transform:translateX(-50%);width:5cqw;height:5cqw;border-radius:50%;background:#FE2C55;font-style:normal;font-size:4.2cqw;line-height:5cqw;text-align:center;font-weight:800;text-shadow:none}',
    '.ov-disc{margin-top:1.5cqw;width:10cqw;height:10cqw;border-radius:50%;background:radial-gradient(circle,#555 0 18%,#111 19% 100%);border:1.2cqw solid #2b2b2b}',
    '.ov-sq{width:8.5cqw;height:8.5cqw;border-radius:2cqw;border:.8cqw solid #fff;background:linear-gradient(135deg,#C8232C,#FF5A5F)}',
    '.ov-meta{position:absolute;left:4cqw;right:19cqw;bottom:6.5cqw;display:flex;flex-direction:column;align-items:flex-start;gap:2cqw}',
    '.ov-cms{position:absolute;left:4cqw;right:19cqw;top:14cqw;display:flex;flex-direction:column;align-items:flex-start;gap:1.4cqw}',
    '.ov-cm{max-width:100%;padding:1.2cqw 2.8cqw;border-radius:3.5cqw;background:rgba(0,0,0,.38);font-size:4.4cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:none}',
    '.ov-cm b{font-weight:700;margin-right:1.2cqw;opacity:.85}',
    '.ov-user{font-size:5.4cqw;font-weight:700}',
    '.ov-row{display:flex;align-items:center;gap:2.4cqw}',
    '.ov-row .ov-av{width:8cqw;height:8cqw;font-size:4cqw;border-width:.5cqw}',
    '.ov-btn{padding:.8cqw 2.6cqw;border:.5cqw solid rgba(255,255,255,.85);border-radius:1.6cqw;font-size:4.2cqw;font-weight:600}',
    '.ov-btn-yt{background:#fff;color:#0f0f0f;border-color:#fff;border-radius:4cqw;text-shadow:none;font-weight:700}',
    '.ov-cap{font-size:4.8cqw;font-weight:500;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.ov-cap span{font-weight:700}',
    '.ov-snd{display:flex;align-items:center;gap:1.6cqw;font-size:4.3cqw;max-width:100%}',
    '.ov-snd .ov-ic{width:5cqw;height:5cqw;flex:none}',
    '.ov-snd span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ov-prog{position:absolute;left:0;right:0;bottom:0;height:1.2cqw;background:rgba(255,255,255,.28)}',
    '.ov-prog i{display:block;height:100%;width:0;background:#fff;animation:ov-prog 8s linear infinite}',
    '.ov-yt .ov-prog i{background:#F03}',
    '@keyframes ov-prog{from{width:0}to{width:100%}}',
    '@media (prefers-reduced-motion:reduce){.ov-prog i{animation:none;width:35%}}',
    '@container (max-width:125px){.ov-cms,.ov-cap,.ov-snd,.ov-top,.ov-topl,.ov-topr{display:none}}'
  ].join('\n');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ICONS holds fixed markup written above, never user input.
  function icon(name) {
    var s = el('span', 'ov-ic');
    s.innerHTML = ICONS[name];
    return s;
  }

  function act(name, label) {
    var a = el('div', 'ov-act');
    a.appendChild(icon(name));
    if (label) a.appendChild(el('b', null, label));
    return a;
  }

  function chips(list) {
    var wrap = el('div', 'ov-cms');
    (list || []).forEach(function (c) {
      var chip = el('div', 'ov-cm');
      chip.appendChild(el('b', null, c[0]));
      chip.appendChild(document.createTextNode(c[1]));
      wrap.appendChild(chip);
    });
    return wrap;
  }

  function progress() {
    var p = el('div', 'ov-prog');
    p.appendChild(el('i'));
    return p;
  }

  function soundRow(text) {
    var s = el('div', 'ov-snd');
    s.appendChild(icon('note'));
    s.appendChild(el('span', null, text));
    return s;
  }

  function caption(text, tags) {
    var c = el('div', 'ov-cap', text + ' ');
    c.appendChild(el('span', null, tags));
    return c;
  }

  var BUILD = {
    tiktok: function (c) {
      var o = el('div', 'ov ov-tt');
      var top = el('div', 'ov-top');
      top.appendChild(el('span', 'ov-dim', 'Following'));
      top.appendChild(el('span', 'ov-tab', 'For You'));
      o.appendChild(top);
      var tr = el('div', 'ov-topr');
      tr.appendChild(icon('search'));
      o.appendChild(tr);

      var rail = el('div', 'ov-rail');
      var av = el('div', 'ov-av', 'S');
      av.appendChild(el('i', 'ov-plus', '+'));
      rail.appendChild(av);
      rail.appendChild(act('heart', c.likes));
      rail.appendChild(act('comment', c.comments));
      rail.appendChild(act('bookmark', c.saves));
      rail.appendChild(act('share', c.shares));
      rail.appendChild(el('div', 'ov-disc'));
      o.appendChild(rail);

      var meta = el('div', 'ov-meta');
      o.appendChild(chips(c.topComments));
      meta.appendChild(el('div', 'ov-user', '@' + c.handle));
      meta.appendChild(caption(c.caption, c.tags));
      meta.appendChild(soundRow(c.sound));
      o.appendChild(meta);
      o.appendChild(progress());
      return o;
    },

    instagram: function (c) {
      var o = el('div', 'ov ov-ig');
      o.appendChild(el('div', 'ov-topl', 'Reels'));
      var tr = el('div', 'ov-topr');
      tr.appendChild(icon('camera'));
      o.appendChild(tr);

      var rail = el('div', 'ov-rail');
      rail.appendChild(act('heartO', c.likes));
      rail.appendChild(act('commentO', c.comments));
      rail.appendChild(act('send', c.shares));
      rail.appendChild(act('dots'));
      rail.appendChild(el('div', 'ov-sq'));
      o.appendChild(rail);

      var meta = el('div', 'ov-meta');
      o.appendChild(chips(c.topComments));
      var row = el('div', 'ov-row');
      row.appendChild(el('div', 'ov-av', 'S'));
      row.appendChild(el('span', 'ov-user', c.handle));
      row.appendChild(el('span', 'ov-btn', 'Follow'));
      meta.appendChild(row);
      meta.appendChild(caption(c.caption, c.tags));
      meta.appendChild(soundRow(c.audio));
      o.appendChild(meta);
      o.appendChild(progress());
      return o;
    },

    youtube: function (c) {
      var o = el('div', 'ov ov-yt');
      var tr = el('div', 'ov-topr');
      tr.appendChild(icon('search'));
      tr.appendChild(icon('dots'));
      o.appendChild(tr);

      var rail = el('div', 'ov-rail');
      rail.appendChild(act('thumbUp', c.likes));
      rail.appendChild(act('thumbDown', 'Dislike'));
      rail.appendChild(act('comment', c.comments));
      rail.appendChild(act('share', 'Share'));
      rail.appendChild(act('remix', 'Remix'));
      o.appendChild(rail);

      var meta = el('div', 'ov-meta');
      o.appendChild(chips(c.topComments));
      var row = el('div', 'ov-row');
      row.appendChild(el('div', 'ov-av', 'S'));
      row.appendChild(el('span', 'ov-user', c.handle));
      row.appendChild(el('span', 'ov-btn ov-btn-yt', 'Subscribe'));
      meta.appendChild(row);
      meta.appendChild(caption(c.title, c.tags));
      meta.appendChild(soundRow(c.sound));
      o.appendChild(meta);
      o.appendChild(progress());
      return o;
    }
  };

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;

  function quietPlay(v) {
    var p = v.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  // Start a video only while it is near the viewport; pause it when it scrolls away.
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) quietPlay(e.target);
          else e.target.pause();
        });
      }, { rootMargin: '200px 0px', threshold: 0.05 })
    : null;

  function decorate(video) {
    var platform = video.getAttribute('data-platform');
    var tile = video.parentNode;
    if (!platform || !BUILD[platform] || !tile || tile.querySelector('.ov')) return;
    tile.classList.add('clip-tile');
    tile.appendChild(BUILD[platform](CONFIG[platform]));
  }

  function wire() {
    var videos = document.querySelectorAll('video');
    for (var i = 0; i < videos.length; i++) {
      var v = videos[i];
      if (seen) {
        if (seen.has(v)) continue;
        seen.add(v);
      }
      v.muted = true;
      decorate(v);
      if (reduceMotion) {
        v.removeAttribute('autoplay');
        v.pause();
      } else if (io) {
        io.observe(v);
      } else {
        quietPlay(v);
      }
    }
  }

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  // The page body is built after load, so watch for the videos to appear.
  wire();
  var mo = new MutationObserver(wire);
  mo.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { mo.disconnect(); }, 15000);
})();
