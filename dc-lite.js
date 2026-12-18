/* dc-lite: kleiner Ersatz für die Design-Canvas-Laufzeit.
   Liest *.dc.html (Vorlage mit {{…}}, <sc-if>, <sc-for>, <dc-import> + Logik-Klasse) und rendert sie mit React. */
(function () {
  'use strict';
  var h = React.createElement;
  var registry = {};   // Name -> React-Komponente
  var exprCache = {};

  function evalExpr(src, scope) {
    var f = exprCache[src];
    if (!f) {
      try { f = exprCache[src] = new Function('__s', 'with(__s){return (' + src + ');}'); }
      catch (e) { console.error('dc-lite: Ausdruck', src, e); f = exprCache[src] = function () { return undefined; }; }
    }
    try { return f(scope); } catch (e) { return undefined; }
  }

  var HOLE = /\{\{([\s\S]+?)\}\}/g;
  // Text mit {{…}}: liefert Funktion(scope) -> Wert; ein einzelnes Loch behält den Rohwert (Funktion, Objekt, Zahl)
  function compileText(str) {
    if (str.indexOf('{{') < 0) return null;
    var m = str.match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
    if (m && m[1].indexOf('}}') < 0) { var e = m[1]; return function (s) { return evalExpr(e, s); }; }
    var parts = [], last = 0, r;
    HOLE.lastIndex = 0;
    while ((r = HOLE.exec(str))) { parts.push(str.slice(last, r.index)); parts.push({ e: r[1] }); last = HOLE.lastIndex; }
    parts.push(str.slice(last));
    return function (s) {
      var out = '';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (typeof p === 'string') out += p; else { var v = evalExpr(p.e, s); out += (v == null || v === false) ? '' : v; }
      }
      return out;
    };
  }

  function cssToObj(css) {
    var o = {};
    if (css == null || css === false) return o;
    if (typeof css === 'object') return css;
    String(css).split(';').forEach(function (d) {
      var i = d.indexOf(':');
      if (i < 0) return;
      var k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
      if (!k) return;
      if (k.indexOf('--') !== 0) k = k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
      if (/^ms[A-Z]/.test(k)) k = 'm' + k.slice(1);
      o[k] = v;
    });
    return o;
  }

  var ATTR_MAP = { 'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'readonly': 'readOnly', 'maxlength': 'maxLength',
    'autocomplete': 'autoComplete', 'inputmode': 'inputMode', 'autofocus': 'autoFocus', 'colspan': 'colSpan', 'rowspan': 'rowSpan',
    'viewbox': 'viewBox', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'enterkeyhint': 'enterKeyHint', 'spellcheck': 'spellCheck',
    'crossorigin': 'crossOrigin', 'srcset': 'srcSet', 'datetime': 'dateTime', 'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv' };
  // Der HTML-Parser macht Attributnamen klein: mehrteilige React-Ereignisnamen hier zurückübersetzen
  var EVENTS = {};
  ['PointerDown', 'PointerMove', 'PointerUp', 'PointerCancel', 'PointerEnter', 'PointerLeave', 'MouseDown', 'MouseUp', 'MouseMove',
   'MouseEnter', 'MouseLeave', 'TouchStart', 'TouchMove', 'TouchEnd', 'TouchCancel', 'KeyDown', 'KeyUp', 'KeyPress', 'DoubleClick',
   'ContextMenu', 'AnimationEnd', 'TransitionEnd', 'DragStart', 'DragEnd', 'DragOver'].forEach(function (e) { EVENTS['on' + e.toLowerCase()] = 'on' + e; });
  EVENTS.ondblclick = 'onDoubleClick';
  var BOOL = { disabled: 1, checked: 1, readOnly: 1, hidden: 1, required: 1, multiple: 1, selected: 1, autoFocus: 1, open: 1 };

  function propName(n) {
    if (ATTR_MAP[n]) return ATTR_MAP[n];
    if (/^on[a-z]/i.test(n)) return EVENTS[n] || ('on' + n.charAt(2).toUpperCase() + n.slice(3));
    if (n.indexOf('data-') === 0 || n.indexOf('aria-') === 0) return n;
    if (n.indexOf('-') > 0) return n.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
    return n;
  }
  function camel(n) { return n.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  function compileChildren(node) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) { var f = compileNode(c); if (f) out.push(f); }
    return function (s) {
      var arr = [];
      for (var i = 0; i < out.length; i++) {
        var v = out[i](s, i);
        if (v == null || v === false || v === '') continue;
        arr.push(v);
      }
      return arr;
    };
  }

  function compileNode(node) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      var f = compileText(t);
      if (f) return function (s) { var v = f(s); return (v == null || v === false) ? null : (typeof v === 'object' && !React.isValidElement(v) ? String(v) : v); };
      return function () { return t; };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'sc-if') {
      var cond = compileText(node.getAttribute('value') || '') || function () { return node.getAttribute('value'); };
      var kids = compileChildren(node);
      return function (s, k) { return cond(s) ? h(React.Fragment, { key: 'if' + k }, kids(s)) : null; };
    }
    if (tag === 'sc-for') {
      var list = compileText(node.getAttribute('list') || '');
      var as = node.getAttribute('as') || 'item';
      var body = compileChildren(node);
      return function (s, k) {
        var l = list ? list(s) : null;
        if (!l || !l.length) return null;
        var items = [];
        for (var i = 0; i < l.length; i++) {
          var sc = Object.create(s); sc[as] = l[i]; sc.$index = i;
          items.push(h(React.Fragment, { key: i }, body(sc)));
        }
        return h(React.Fragment, { key: 'for' + k }, items);
      };
    }
    if (tag === 'dc-import') {
      var cname = node.getAttribute('name');
      var ap = [];
      for (var a = 0; a < node.attributes.length; a++) {
        var at = node.attributes[a];
        if (at.name === 'name' || at.name.indexOf('hint-') === 0) continue;
        ap.push({ n: camel(at.name), f: compileText(at.value), v: at.value });
      }
      return function (s, k) {
        var C = registry[cname];
        if (!C) return null;
        var p = { key: 'imp' + k };
        ap.forEach(function (x) { p[x.n] = x.f ? x.f(s) : x.v; });
        return h(C, p);
      };
    }
    // normales Element
    var attrs = [];
    for (var j = 0; j < node.attributes.length; j++) {
      var at2 = node.attributes[j];
      if (at2.name.indexOf('hint-') === 0) continue;
      attrs.push({ n: propName(at2.name), f: compileText(at2.value), v: at2.value });
    }
    var children = tag === 'textarea' ? function () { return []; } : compileChildren(node.content || node);
    var taVal = tag === 'textarea' ? compileText(node.textContent || '') : null;
    return function (s, k) {
      var p = { key: k };
      for (var i = 0; i < attrs.length; i++) {
        var x = attrs[i], v = x.f ? x.f(s) : x.v;
        if (x.n === 'style') { p.style = cssToObj(v); continue; }
        if (BOOL[x.n]) { if (v === false || v == null || v === 'false') continue; p[x.n] = true; continue; }
        if (v === undefined || v === null) continue;
        if (x.n === 'ref' && typeof v !== 'function' && !(v && typeof v === 'object')) continue;
        p[x.n] = v;
      }
      if ((tag === 'input' || tag === 'textarea' || tag === 'select') && 'value' in p) {
        if (p.value == null) p.value = '';
        if (!p.onChange) p.readOnly = true;
      }
      if (tag === 'input' && 'checked' in p && !p.onChange) p.onChange = function () {};
      if (taVal && !('value' in p)) p.defaultValue = taVal(s);
      var kids = children(s);
      return kids.length ? h(tag, p, kids) : h(tag, p);
    };
  }

  // Basisklasse für die Logik der Bausteine
  function DCLogic(props) { React.Component.call(this, props); }
  DCLogic.prototype = Object.create(React.Component.prototype);
  DCLogic.prototype.constructor = DCLogic;
  DCLogic.prototype.renderVals = function () { return {}; };
  Object.setPrototypeOf(DCLogic, React.Component);

  function define(name, source) {
    var doc = new DOMParser().parseFromString(source, 'text/html');
    var helmet = doc.querySelector('helmet');
    if (helmet) {
      Array.prototype.forEach.call(helmet.children, function (el) {
        var key = name + ':' + el.outerHTML.length;
        if (el.tagName === 'LINK' && document.querySelector('link[href="' + el.getAttribute('href') + '"]')) return;
        if (document.querySelector('[data-dc-helmet="' + key + '"]')) return;
        var c = document.importNode(el, true); c.setAttribute('data-dc-helmet', key);
        document.head.appendChild(c);
      });
      helmet.parentNode.removeChild(helmet);
    }
    var root = doc.querySelector('x-dc');
    var tpl = compileChildren(root);
    var sEl = doc.querySelector('script[data-dc-script]');
    var defaults = {};
    try {
      var dp = JSON.parse(sEl.getAttribute('data-props') || '{}');
      Object.keys(dp).forEach(function (k) { if (k.charAt(0) !== '$' && 'default' in dp[k]) defaults[k] = dp[k]['default']; });
    } catch (e) { console.warn('dc-lite: data-props', name, e); }
    var Logic = new Function('DCLogic', 'React', sEl.textContent + '\n;return Component;')(DCLogic, React);
    var Comp = (function (L) {
      return class extends L {
        render() {
          var vals = this.renderVals() || {};
          var kids = tpl(vals);
          return kids.length === 1 ? kids[0] : h(React.Fragment, null, kids);
        }
      };
    })(Logic);
    Comp.defaultProps = defaults;
    Comp.displayName = name;
    registry[name] = Comp;
    return Comp;
  }

  window.DCLite = { define: define, registry: registry, cssToObj: cssToObj };
})();
