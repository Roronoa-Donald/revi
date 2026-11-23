/**
 * Système de fichiers virtuel en mémoire et module `json` pour Skulpt (navigateur).
 *
 * Isolation totale par exécution : `install(Sk)` repart d'un dictionnaire vide en RAM,
 * sans aucune E/S disque ni réseau. Fournit `open()` (modes r/w/a/x, encoding, `with`,
 * itération ligne à ligne, read/readline/readlines/write/writelines/close) et le module
 * standard `json` (`dumps`, `loads`, `dump`, `load`, `JSONDecodeError`).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SkulptVfs = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  function registerMissingExceptions(Sk) {
    if (!Sk || !Sk.builtin) return;
    var missingExceptions = [
      { name: 'EOFError', base: Sk.builtin.Exception },
      { name: 'FileNotFoundError', base: Sk.builtin.IOError || Sk.builtin.Exception },
      { name: 'PermissionError', base: Sk.builtin.IOError || Sk.builtin.Exception },
      { name: 'TimeoutError', base: Sk.builtin.Exception },
      { name: 'FileExistsError', base: Sk.builtin.IOError || Sk.builtin.Exception },
      { name: 'IsADirectoryError', base: Sk.builtin.IOError || Sk.builtin.Exception },
      { name: 'NotADirectoryError', base: Sk.builtin.IOError || Sk.builtin.Exception }
    ];
    for (var i = 0; i < missingExceptions.length; i++) {
      var item = missingExceptions[i];
      if (!Sk.builtin[item.name]) {
        try {
          if (Sk.abstr && typeof Sk.abstr.buildNativeClass === 'function') {
            Sk.builtin[item.name] = Sk.abstr.buildNativeClass(item.name, {
              constructor: (function (base) {
                return function () {
                  var args = Array.prototype.slice.call(arguments);
                  (base || Sk.builtin.Exception).apply(this, args);
                };
              })(item.base),
              base: item.base || Sk.builtin.Exception
            });
          } else {
            Sk.builtin[item.name] = item.base || Sk.builtin.Exception;
          }
          if (Sk.exportSymbol) Sk.exportSymbol('Sk.builtin.' + item.name, Sk.builtin[item.name]);
          if (Sk.builtins) Sk.builtins[item.name] = Sk.builtin[item.name];
        } catch (_) {
          Sk.builtin[item.name] = item.base || Sk.builtin.Exception;
        }
      }
    }
  }

  function normalizePath(name) {
    var s = String(name || '');
    return s.replace(/^\.\//, '');
  }

  function createVirtualOpen(Sk, vfs) {
    var VirtualFile = Sk.misceval.buildClass({}, function ($gbl, $loc) {
      $loc.__init__ = new Sk.builtin.func(function (self, pyPath, pyMode) {
        var filePath = normalizePath(Sk.ffi.remapToJs(pyPath));
        var mode = Sk.ffi.remapToJs(pyMode);
        var cleanMode = String(mode || 'r').replace(/t/g, '');
        if (!/^(r|w|a|x)\+?$/.test(cleanMode)) {
          throw new Sk.builtin.ValueError("invalid mode: '" + mode + "'");
        }
        var baseMode = cleanMode.charAt(0);
        var plus = cleanMode.indexOf('+') !== -1;

        if (baseMode === 'r') {
          if (!Object.prototype.hasOwnProperty.call(vfs, filePath)) {
            var Err = Sk.builtin.FileNotFoundError || Sk.builtin.IOError;
            throw new Err("[Errno 2] No such file or directory: '" + filePath + "'");
          }
        } else if (baseMode === 'x') {
          if (Object.prototype.hasOwnProperty.call(vfs, filePath)) {
            var ExistsErr = Sk.builtin.FileExistsError || Sk.builtin.IOError;
            throw new ExistsErr("[Errno 17] File exists: '" + filePath + "'");
          }
          vfs[filePath] = '';
        } else if (baseMode === 'w') {
          vfs[filePath] = '';
        } else if (baseMode === 'a') {
          if (!Object.prototype.hasOwnProperty.call(vfs, filePath)) {
            vfs[filePath] = '';
          }
        }

        self._path = filePath;
        self._mode = mode;
        self._readable = baseMode === 'r' || plus;
        self._writable = baseMode === 'w' || baseMode === 'a' || baseMode === 'x' || plus;
        self._append = baseMode === 'a';
        self._pos = baseMode === 'a' ? vfs[filePath].length : 0;
        self._closed = false;
        self.name = new Sk.builtin.str(filePath);
        self.mode = new Sk.builtin.str(mode);
        self.closed = Sk.builtin.bool.false$;
      });

      function ensureOpen(self) {
        if (self._closed) {
          throw new Sk.builtin.ValueError('I/O operation on closed file.');
        }
      }

      function ensureReadable(self) {
        ensureOpen(self);
        if (!self._readable) {
          throw new Sk.builtin.IOError('not readable');
        }
      }

      function ensureWritable(self) {
        ensureOpen(self);
        if (!self._writable) {
          throw new Sk.builtin.IOError('not writable');
        }
      }

      $loc.read = new Sk.builtin.func(function (self, size) {
        ensureReadable(self);
        var content = vfs[self._path] || '';
        var n = (size === undefined || size === Sk.builtin.none.none$) ? -1 : Sk.ffi.remapToJs(size);
        var out;
        if (n < 0) {
          out = content.slice(self._pos);
          self._pos = content.length;
        } else {
          out = content.slice(self._pos, self._pos + n);
          self._pos = Math.min(content.length, self._pos + n);
        }
        return new Sk.builtin.str(out);
      });

      $loc.readline = new Sk.builtin.func(function (self, size) {
        ensureReadable(self);
        var content = vfs[self._path] || '';
        if (self._pos >= content.length) return new Sk.builtin.str('');
        var nl = content.indexOf('\n', self._pos);
        var end = nl === -1 ? content.length : nl + 1;
        var limit = (size === undefined || size === Sk.builtin.none.none$) ? -1 : Sk.ffi.remapToJs(size);
        if (limit >= 0 && self._pos + limit < end) end = self._pos + limit;
        var line = content.slice(self._pos, end);
        self._pos = end;
        return new Sk.builtin.str(line);
      });

      $loc.readlines = new Sk.builtin.func(function (self) {
        ensureReadable(self);
        var content = vfs[self._path] || '';
        var rest = content.slice(self._pos);
        self._pos = content.length;
        if (!rest) return new Sk.builtin.list([]);
        var items = [];
        var start = 0;
        while (start < rest.length) {
          var nl = rest.indexOf('\n', start);
          if (nl === -1) {
            items.push(new Sk.builtin.str(rest.slice(start)));
            break;
          }
          items.push(new Sk.builtin.str(rest.slice(start, nl + 1)));
          start = nl + 1;
        }
        return new Sk.builtin.list(items);
      });

      $loc.write = new Sk.builtin.func(function (self, pyText) {
        ensureWritable(self);
        if (!(pyText instanceof Sk.builtin.str)) {
          throw new Sk.builtin.TypeError('write() argument must be str');
        }
        var text = Sk.ffi.remapToJs(pyText);
        var current = vfs[self._path] || '';
        if (self._append) {
          vfs[self._path] = current + text;
          self._pos = vfs[self._path].length;
        } else {
          vfs[self._path] = current.slice(0, self._pos) + text + current.slice(self._pos + text.length);
          self._pos += text.length;
        }
        return new Sk.builtin.int_(text.length);
      });

      $loc.writelines = new Sk.builtin.func(function (self, pyLines) {
        ensureWritable(self);
        var iter = Sk.abstr.iter(pyLines);
        for (var item = iter.tp$iternext(); item !== undefined; item = iter.tp$iternext()) {
          Sk.misceval.callsim($loc.write, self, item);
        }
        return Sk.builtin.none.none$;
      });

      $loc.close = new Sk.builtin.func(function (self) {
        self._closed = true;
        self.closed = Sk.builtin.bool.true$;
        return Sk.builtin.none.none$;
      });

      $loc.__enter__ = new Sk.builtin.func(function (self) {
        ensureOpen(self);
        return self;
      });

      $loc.__exit__ = new Sk.builtin.func(function (self) {
        self._closed = true;
        self.closed = Sk.builtin.bool.true$;
        return Sk.builtin.bool.false$;
      });

      $loc.__iter__ = new Sk.builtin.func(function (self) {
        ensureReadable(self);
        return self;
      });

      $loc.__next__ = new Sk.builtin.func(function (self) {
        var line = Sk.misceval.callsim($loc.readline, self);
        if (Sk.ffi.remapToJs(line) === '') {
          throw new Sk.builtin.StopIteration();
        }
        return line;
      });
    }, 'TextIOWrapper', []);

    var openFn = function (file, mode, buffering, encoding, errors, newline) {
      var m = (mode === undefined || mode === Sk.builtin.none.none$) ? new Sk.builtin.str('r') : mode;
      return Sk.misceval.callsim(VirtualFile, file, m);
    };
    openFn.co_varnames = ['file', 'mode', 'buffering', 'encoding', 'errors', 'newline'];
    openFn.$defaults = [
      new Sk.builtin.str('r'),
      new Sk.builtin.int_(-1),
      Sk.builtin.none.none$,
      Sk.builtin.none.none$,
      Sk.builtin.none.none$
    ];
    return new Sk.builtin.func(openFn);
  }

  function buildJsonModuleSource() {
    return [
      'var $builtinmodule = function (name) {',
      '  var mod = {};',
      '  var JSONDecodeError = Sk.misceval.buildClass(mod, function ($gbl, $loc) {',
      '    $loc.__init__ = new Sk.builtin.func(function (self, msg) {',
      '      Sk.builtin.ValueError.call(self, msg || new Sk.builtin.str("Invalid JSON"));',
      '    });',
      '  }, "JSONDecodeError", [Sk.builtin.ValueError]);',
      '  mod.JSONDecodeError = JSONDecodeError;',
      '',
      '  function pyToJs(obj) {',
      '    if (obj === Sk.builtin.none.none$ || obj === null || obj === undefined) return null;',
      '    if (obj instanceof Sk.builtin.bool) return Sk.ffi.remapToJs(obj);',
      '    if (obj instanceof Sk.builtin.int_ || obj instanceof Sk.builtin.float_) {',
      '      var num = Sk.ffi.remapToJs(obj);',
      '      if (typeof num === "number" && !isFinite(num)) throw new Sk.builtin.ValueError("Out of range float values are not JSON compliant");',
      '      return num;',
      '    }',
      '    if (obj instanceof Sk.builtin.str) return Sk.ffi.remapToJs(obj);',
      '    if (obj instanceof Sk.builtin.list || obj instanceof Sk.builtin.tuple) {',
      '      return obj.v.map(pyToJs);',
      '    }',
      '    if (obj instanceof Sk.builtin.dict) {',
      '      var out = {};',
      '      var keys = Sk.misceval.callsim(obj.keys, obj);',
      '      var iter = Sk.abstr.iter(keys);',
      '      for (var k = iter.tp$iternext(); k !== undefined; k = iter.tp$iternext()) {',
      '        if (!(k instanceof Sk.builtin.str)) {',
      '          throw new Sk.builtin.TypeError("keys must be str");',
      '        }',
      '        var val = Sk.abstr.objectGetItem(obj, k, false);',
      '        out[Sk.ffi.remapToJs(k)] = pyToJs(val);',
      '      }',
      '      return out;',
      '    }',
      '    throw new Sk.builtin.TypeError("Object of type " + Sk.abstr.typeName(obj) + " is not JSON serializable");',
      '  }',
      '',
      '  function jsToPy(val) {',
      '    if (val === null) return Sk.builtin.none.none$;',
      '    if (typeof val === "boolean") return val ? Sk.builtin.bool.true$ : Sk.builtin.bool.false$;',
      '    if (typeof val === "number") {',
      '      return Number.isInteger(val) ? new Sk.builtin.int_(val) : new Sk.builtin.float_(val);',
      '    }',
      '    if (typeof val === "string") return new Sk.builtin.str(val);',
      '    if (Array.isArray(val)) return new Sk.builtin.list(val.map(jsToPy));',
      '    if (typeof val === "object") {',
      '      var pairs = [];',
      '      var ks = Object.keys(val);',
      '      for (var i = 0; i < ks.length; i++) {',
      '        pairs.push(new Sk.builtin.str(ks[i]));',
      '        pairs.push(jsToPy(val[ks[i]]));',
      '      }',
      '      return new Sk.builtin.dict(pairs);',
      '    }',
      '    return Sk.builtin.none.none$;',
      '  }',
      '',
      '  function sortObj(v) {',
      '    if (Array.isArray(v)) return v.map(sortObj);',
      '    if (v && typeof v === "object") {',
      '      var r = {};',
      '      Object.keys(v).sort().forEach(function (k) { r[k] = sortObj(v[k]); });',
      '      return r;',
      '    }',
      '    return v;',
      '  }',
      '',
      '  function escapeNonAscii(str) {',
      '    return str.replace(/[\\u007f-\\uffff]/g, function (c) {',
      '      return "\\\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4);',
      '    });',
      '  }',
      '',
      '  function serialize(obj, indent, ensureAscii, sortKeys) {',
      '    var js = pyToJs(obj);',
      '    if (sortKeys) js = sortObj(js);',
      '    var ind = (indent === undefined || indent === Sk.builtin.none.none$) ? undefined : Sk.ffi.remapToJs(indent);',
      '    var ea = (ensureAscii === undefined) ? true : Boolean(Sk.ffi.remapToJs(ensureAscii));',
      '    var text;',
      '    if (ind === undefined) {',
      '      text = JSON.stringify(js);',
      '      // Aligner sur les séparateurs par défaut de Python (", ", ": ") hors chaînes',
      '      var formatted = "";',
      '      var inStr = false;',
      '      var esc = false;',
      '      for (var i = 0; i < text.length; i++) {',
      '        var ch = text.charAt(i);',
      '        formatted += ch;',
      '        if (inStr) {',
      '          if (esc) { esc = false; }',
      '          else if (ch === "\\\\") { esc = true; }',
      '          else if (ch === "\\"") { inStr = false; }',
      '        } else {',
      '          if (ch === "\\"") { inStr = true; }',
      '          else if (ch === "," || ch === ":") { formatted += " "; }',
      '        }',
      '      }',
      '      text = formatted;',
      '    } else {',
      '      text = JSON.stringify(js, null, ind);',
      '    }',
      '    if (ea) text = escapeNonAscii(text);',
      '    return text;',
      '  }',
      '',
      '  var dumpsFn = function (obj, indent, ensure_ascii, sort_keys) {',
      '    var sk = (sort_keys === undefined) ? false : Boolean(Sk.ffi.remapToJs(sort_keys));',
      '    return new Sk.builtin.str(serialize(obj, indent, ensure_ascii, sk));',
      '  };',
      '  dumpsFn.co_varnames = ["obj", "indent", "ensure_ascii", "sort_keys"];',
      '  dumpsFn.$defaults = [Sk.builtin.none.none$, Sk.builtin.bool.true$, Sk.builtin.bool.false$];',
      '  mod.dumps = new Sk.builtin.func(dumpsFn);',
      '',
      '  var loadsFn = function (s) {',
      '    if (!(s instanceof Sk.builtin.str)) {',
      '      throw new Sk.builtin.TypeError("the JSON object must be str");',
      '    }',
      '    try {',
      '      return jsToPy(JSON.parse(Sk.ffi.remapToJs(s)));',
      '    } catch (e) {',
      '      throw Sk.misceval.callsim(JSONDecodeError, new Sk.builtin.str(e.message || "Invalid JSON"));',
      '    }',
      '  };',
      '  loadsFn.co_varnames = ["s"];',
      '  mod.loads = new Sk.builtin.func(loadsFn);',
      '',
      '  var dumpFn = function (obj, fp, indent, ensure_ascii, sort_keys) {',
      '    var sk = (sort_keys === undefined) ? false : Boolean(Sk.ffi.remapToJs(sort_keys));',
      '    var text = serialize(obj, indent, ensure_ascii, sk);',
      '    var writeMethod = Sk.abstr.gattr(fp, new Sk.builtin.str("write"), false);',
      '    Sk.misceval.callsim(writeMethod, new Sk.builtin.str(text));',
      '    return Sk.builtin.none.none$;',
      '  };',
      '  dumpFn.co_varnames = ["obj", "fp", "indent", "ensure_ascii", "sort_keys"];',
      '  dumpFn.$defaults = [Sk.builtin.none.none$, Sk.builtin.bool.true$, Sk.builtin.bool.false$];',
      '  mod.dump = new Sk.builtin.func(dumpFn);',
      '',
      '  var loadFn = function (fp) {',
      '    var readMethod = Sk.abstr.gattr(fp, new Sk.builtin.str("read"), false);',
      '    var text = Sk.misceval.callsim(readMethod);',
      '    return Sk.misceval.callsim(mod.loads, text);',
      '  };',
      '  loadFn.co_varnames = ["fp"];',
      '  mod.load = new Sk.builtin.func(loadFn);',
      '',
      '  return mod;',
      '};'
    ].join('\n');
  }

  /**
   * Installe un système de fichiers virtuel propre (vide) et le module `json` sur `Sk`.
   * Retourne la table `vfs` (objet nom → contenu) pour inspection éventuelle dans les tests.
   */
  function install(Sk, initialFiles) {
    registerMissingExceptions(Sk);
    var vfs = Object.create(null);
    if (initialFiles && typeof initialFiles === 'object') {
      Object.keys(initialFiles).forEach(function (k) {
        vfs[normalizePath(k)] = String(initialFiles[k]);
      });
    }
    var openFunc = createVirtualOpen(Sk, vfs);
    if (Sk.builtins) Sk.builtins.open = openFunc;
    if (Sk.builtin) Sk.builtin.open = openFunc;

    if (Sk.builtinFiles && Sk.builtinFiles.files) {
      delete Sk.builtinFiles.files['src/lib/json/__init__.py'];
      Sk.builtinFiles.files['src/lib/json.js'] = buildJsonModuleSource();
    }
    return vfs;
  }

  return { install: install, registerMissingExceptions: registerMissingExceptions };
});
