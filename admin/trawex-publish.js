/* FHU Trawex: Produkte werden nur gespeichert. Erst der Knopf
 * "Opublikuj stronę" bringt alle Änderungen gemeinsam auf die Homepage.
 * (Regel dazu: "ignore" in netlify.toml)
 */
(function () {
  'use strict';
  if (!window.CMS || !window.createClass || !window.h) return;
  var h = window.h;

  // "Opublikuj" heißt bei Produkten jetzt "Zapisz".
  var pl = window.CMS.getLocale('pl');
  if (pl && pl.editor && pl.editor.editorToolbar) {
    Object.assign(pl.editor.editorToolbar, {
      publish: 'Zapisz', publishNow: 'Zapisz teraz', publishing: 'Zapisywanie...', published: 'Zapisano',
      publishAndCreateNew: 'Zapisz i dodaj nowy', publishAndDuplicate: 'Zapisz i zduplikuj',
    });
    if (pl.ui && pl.ui.toast) pl.ui.toast.entrySaved = 'Zapisano. Strona zmieni się po kliknięciu „Opublikuj stronę”.';
  }

  var current = null; // gerade geöffneter Knopf
  window.CMS.registerEventListener({
    name: 'postSave',
    handler: function (event) {
      if (event.entry.get('collection') === 'publication' && current) current.saved();
    },
  });

  function buttonWith(label) {
    return Array.from(document.querySelectorAll('button, [role="button"], [role="menuitem"]'))
      .find(function (el) { return el.textContent.trim() === label; });
  }
  function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }

  var Control = window.createClass({
    getInitialState: function () { return { step: 'ready' }; },
    componentDidMount: function () { current = this; },
    componentWillUnmount: function () { if (current === this) current = null; clearTimeout(this.timer); },
    saved: function () { clearTimeout(this.timer); this.setState({ step: 'done' }); },
    publish: async function () {
      var self = this;
      this.setState({ step: 'busy' });
      this.props.onChange(new Date().toISOString());
      this.timer = setTimeout(function () { self.setState({ step: 'failed' }); }, 30000);
      await wait(300);
      var open = buttonWith('Zapisz');
      if (open) open.click();
      await wait(300);
      var save = buttonWith('Zapisz teraz');
      if (save) save.click();
      else { clearTimeout(this.timer); this.setState({ step: 'manual' }); }
    },
    render: function () {
      var step = this.state.step;
      var messages = {
        ready: 'Najpierw zapisz wszystkie traktorki. Potem kliknij raz ten przycisk.',
        busy: 'Proszę czekać…',
        done: 'Gotowe! Zmiany pojawią się na stronie za około 2–3 minuty.',
        manual: 'Kliknij jeszcze „Zapisz” u góry ekranu.',
        failed: 'Nie udało się opublikować. Odśwież tę stronę i spróbuj ponownie.',
      };
      var locked = step === 'busy' || step === 'done';
      return h('div', { className: this.props.classNameWrapper, id: this.props.forID, style: { padding: '28px 20px', textAlign: 'center' } },
        h('button', {
          type: 'button', disabled: locked, onClick: this.publish,
          style: { background: locked ? '#8a9a91' : '#173d2b', color: '#fff', border: 0, borderRadius: '10px', padding: '20px 34px', fontSize: '22px', fontWeight: 'bold', cursor: locked ? 'default' : 'pointer', maxWidth: '100%' },
        }, 'Opublikuj stronę'),
        h('p', { role: 'status', style: { fontSize: '17px', lineHeight: 1.5, margin: '18px 0 0', color: step === 'failed' ? '#a3192b' : '#173326', fontWeight: step === 'ready' ? 'normal' : 'bold' } }, messages[step])
      );
    },
  });
  window.CMS.registerWidget('trawex_publish', Control);
})();
