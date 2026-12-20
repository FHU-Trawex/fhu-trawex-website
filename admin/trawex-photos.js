/* FHU Trawex: mehrere Fotos auf einmal auswählen, sortieren und entfernen.
 * Die Fotos hängen am Produkt-Entwurf und werden erst mit "Zapisz"
 * gemeinsam mit dem Produkt in einem einzigen Schritt gespeichert.
 * Keine zweite Anmeldung. Verkleinern entfernt auch GPS-Daten.
 */
(function () {
  'use strict';
  if (!window.CMS || !window.createClass || !window.h) {
    console.error('Decap CMS is required for the Trawex photo widget.');
    return;
  }
  var h = window.h;
  var MAX_SIDE = 1600;
  var FOLDER = '/assets/uploads/';
  var previews = {}; // Vorschau für Fotos, die noch nicht online sind

  // Gespeicherte, aber noch nicht veröffentlichte Fotos liegen erst auf GitHub.
  function fromGitHub(event) {
    var img = event.target, path = img.getAttribute('src');
    if (path.indexOf(FOLDER) === 0) img.src = 'https://raw.githubusercontent.com/FHU-Trawex/fhu-trawex-website/main' + path;
  }

  function paths(value) {
    if (!value) return [];
    var data = typeof value.toJS === 'function' ? value.toJS() : value;
    if (!Array.isArray(data)) return [];
    return data
      .map(function (item) { return typeof item === 'string' ? item : item && item.image; })
      .filter(function (item) { return typeof item === 'string' && item.trim(); });
  }

  function newName(file) {
    var base = file.name.replace(/\.[^.]+$/, '').replace(/ł/g, 'l').replace(/Ł/g, 'l')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-+$/, '') || 'zdjecie';
    var random = Array.from(crypto.getRandomValues(new Uint8Array(4)))
      .map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return base + '-' + random + '.jpg';
  }

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { resolve({ img: img, url: url }); };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Nie można odczytać zdjęcia: ' + file.name + '. Użyj formatu JPG lub PNG.'));
      };
      img.src = url;
    });
  }

  async function shrink(file) {
    var loaded = await loadImage(file);
    try {
      var w = loaded.img.naturalWidth, ht = loaded.img.naturalHeight;
      var scale = Math.min(1, MAX_SIDE / Math.max(w, ht));
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(ht * scale));
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff'; // durchsichtige PNG bekommen weißen Grund
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(loaded.img, 0, 0, canvas.width, canvas.height);
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, 'image/jpeg', 0.82); });
      if (!blob) throw new Error('Nie można przetworzyć zdjęcia: ' + file.name);
      return new File([blob], newName(file), { type: 'image/jpeg' });
    } finally { URL.revokeObjectURL(loaded.url); }
  }

  var Control = window.createClass({
    getInitialState: function () { return { busy: false, message: '', error: false }; },

    change: function (list) { this.props.onChange(list); },

    move: function (index, delta) {
      var list = paths(this.props.value), target = index + delta;
      if (target < 0 || target >= list.length) return;
      var item = list.splice(index, 1)[0];
      list.splice(target, 0, item);
      this.change(list);
    },

    remove: function (index) {
      var list = paths(this.props.value);
      list.splice(index, 1);
      this.change(list);
    },

    onFiles: async function (event) {
      var files = Array.from(event.target.files || []);
      event.target.value = '';
      if (!files.length || this.state.busy) return;
      this.setState({ busy: true, error: false, message: 'Przygotowywanie zdjęć…' });
      var added = [], errors = [];
      for (var i = 0; i < files.length; i++) {
        this.setState({ message: 'Przygotowywanie zdjęcia ' + (i + 1) + ' z ' + files.length + '…' });
        try {
          var photo = await shrink(files[i]);
          var result = await this.props.onPersistMedia(photo, { field: this.props.field });
          if (!result || result.type === 'MEDIA_PERSIST_FAILURE') throw new Error('Nie udało się dodać zdjęcia: ' + files[i].name);
          var path = FOLDER + photo.name;
          previews[path] = URL.createObjectURL(photo);
          added.push(path);
        } catch (error) { errors.push(error.message); }
      }
      if (added.length) this.change(paths(this.props.value).concat(added));
      this.setState({
        busy: false,
        error: errors.length > 0,
        message: (added.length ? 'Dodano zdjęcia: ' + added.length + '. Kliknij „Zapisz” u góry. ' : '') + errors.join(' '),
      });
    },

    render: function () {
      var self = this, busy = this.state.busy, list = paths(this.props.value);
      var button = { minWidth: '44px', minHeight: '44px', border: '1px solid #b9c4bd', borderRadius: '6px', background: '#fff', fontSize: '16px', cursor: 'pointer' };
      return h('div', { className: this.props.classNameWrapper, id: this.props.forID },
        h('label', { style: { display: 'block', fontWeight: 'bold' } },
          'Dodaj zdjęcia (można wybrać kilka naraz)',
          h('input', {
            type: 'file', accept: 'image/*', multiple: true, disabled: busy, onChange: this.onFiles,
            style: { display: 'block', margin: '10px 0', maxWidth: '100%', fontSize: '16px' },
          })
        ),
        h('p', { role: 'status', style: { margin: '6px 0 12px', fontSize: '14px', color: this.state.error ? '#a3192b' : '#333' } },
          this.state.message || 'Pierwsze zdjęcie jest zdjęciem głównym.'),
        list.map(function (src, i) {
          return h('div', { key: src, 'data-photo': src, style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', borderTop: '1px solid #ddd', padding: '8px 0' } },
            h('img', { src: previews[src] || src, onError: fromGitHub, alt: 'Zdjęcie ' + (i + 1), style: { width: '96px', height: '72px', objectFit: 'contain', background: '#f1f3ef', borderRadius: '5px' } }),
            h('span', { style: { flex: '1 1 90px', fontSize: '14px' } }, i === 0 ? '1. Zdjęcie główne' : (i + 1) + '.'),
            h('button', { type: 'button', style: button, disabled: busy || i === 0, onClick: function () { self.move(i, -1); }, 'aria-label': 'Przesuń w górę' }, '↑'),
            h('button', { type: 'button', style: button, disabled: busy || i === list.length - 1, onClick: function () { self.move(i, 1); }, 'aria-label': 'Przesuń w dół' }, '↓'),
            h('button', { type: 'button', style: Object.assign({}, button, { color: '#a3192b', padding: '0 12px' }), disabled: busy, onClick: function () { self.remove(i); } }, 'Usuń')
          );
        })
      );
    },
  });

  window.CMS.registerWidget('trawex_photos', Control);
})();
