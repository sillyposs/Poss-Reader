// Built from tools/files.ts. Word reader shared with Curly Quotes (github.com/jupenut/jupenut), bundled with DOMPurify.

// ../jupenut/jupenut/src/engine/paste/detect.ts
function detectSource(html2) {
  if (!html2.trim()) return "plain-text";
  const head = html2.slice(0, 2e4);
  if (/id=["']?docs-internal-guid-/i.test(head)) return "google-docs";
  if (/<meta[^>]+content=["']?Cocoa HTML Writer/i.test(head)) return "apple-converted";
  if (/urn:schemas-microsoft-com:office|class=["']?Mso|mso-[a-z-]+:/i.test(head)) return "word";
  if (/<meta[^>]+content=["']?(?:LibreOffice|OpenOffice)/i.test(head)) return "libreoffice";
  return "unknown";
}
function reliabilityFor(source, hints) {
  if (source === "plain-text") return { fontSize: false, spaceBefore: false };
  if (hints.appleMobile || source === "apple-converted" || hints.sawPostScriptFonts) return { fontSize: false, spaceBefore: false };
  return { fontSize: true, spaceBefore: true };
}
function isAppleMobile(userAgent, maxTouchPoints) {
  if (/iPhone|iPad|iPod/.test(userAgent)) return true;
  return /Macintosh/.test(userAgent) && maxTouchPoints > 1;
}

// node_modules/dompurify/dist/purify.es.mjs
/*! @license DOMPurify 3.5.3 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.3/LICENSE */
function _OverloadYield(e, d) {
  this.v = e, this.k = d;
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function AsyncGenerator(e) {
  var t, n;
  function resume(t2, n2) {
    try {
      var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
      Promise.resolve(u ? o.v : o).then(function(n3) {
        if (u) {
          var i = "return" === t2 && o.k ? t2 : "next";
          if (!o.k || n3.done) return resume(i, n3);
          n3 = e[i](n3).value;
        }
        settle(!!r.done, n3);
      }, function(e2) {
        resume("throw", e2);
      });
    } catch (e2) {
      settle(2, e2);
    }
  }
  function settle(e2, r) {
    2 === e2 ? t.reject(r) : t.resolve({
      value: r,
      done: e2
    }), (t = t.next) ? resume(t.key, t.arg) : n = null;
  }
  this._invoke = function(e2, r) {
    return new Promise(function(o, u) {
      var i = {
        key: e2,
        arg: r,
        resolve: o,
        reject: u,
        next: null
      };
      n ? n = n.next = i : (t = n = i, resume(e2, r));
    });
  }, "function" != typeof e.return && (this.return = void 0);
}
AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
  return this;
}, AsyncGenerator.prototype.next = function(e) {
  return this._invoke("next", e);
}, AsyncGenerator.prototype.throw = function(e) {
  return this._invoke("throw", e);
}, AsyncGenerator.prototype.return = function(e) {
  return this._invoke("return", e);
};
var entries = Object.entries;
var objectKeys = Object.keys;
var setPrototypeOf = Object.setPrototypeOf;
var getPrototypeOf = Object.getPrototypeOf;
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var freeze = Object.freeze;
var seal = Object.seal;
var create = Object.create;
var apply = Reflect.apply;
var construct = Reflect.construct;
var NODE_TYPE = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
};
var arrayForEach = unapply(Array.prototype.forEach);
var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
var arrayPop = unapply(Array.prototype.pop);
var arrayPush = unapply(Array.prototype.push);
var arraySlice = unapply(Array.prototype.slice);
var arraySplice = unapply(Array.prototype.splice);
var arrayIsArray = Array.isArray;
var setCreate = unconstruct(Set);
var setAdd = unapply(Set.prototype.add);
var setHas = unapply(Set.prototype.has);
var setDelete = unapply(Set.prototype.delete);
var mapCreate = unconstruct(Map);
var mapGet = unapply(Map.prototype.get);
var mapSet = unapply(Map.prototype.set);
var stringToLowerCase = unapply(String.prototype.toLowerCase);
var stringToString = unapply(String.prototype.toString);
var stringMatch = unapply(String.prototype.match);
var stringReplace = unapply(String.prototype.replace);
var stringIndexOf = unapply(String.prototype.indexOf);
var stringTrim = unapply(String.prototype.trim);
var numberToString = unapply(Number.prototype.toString);
var booleanToString = unapply(Boolean.prototype.toString);
var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
var objectToString = unapply(Object.prototype.toString);
var regExpTestRaw = RegExp.prototype.test;
var regExpTest = function regExpTest2(regExp, value) {
  if (regExp instanceof RegExp) regExp.lastIndex = 0;
  return apply(regExpTestRaw, regExp, [value]);
};
var typeErrorCreate = unconstruct(TypeError);
function unapply(func) {
  return function(thisArg) {
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
    return apply(func, thisArg, args);
  };
}
function unconstruct(Func) {
  return function() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
    return construct(Func, args);
  };
}
function addToSet(set, array) {
  let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
  setPrototypeOf(set, null);
  if (!arrayIsArray(array)) return set;
  let l = array.length;
  while (l--) {
    const element = array[l];
    set[typeof element === "string" ? transformCaseFunc(element) : element] = true;
  }
  return set;
}
function cleanArray(array) {
  const copy = [];
  for (let index = 0; index < array.length; index++) copy[index] = objectHasOwnProperty(array, index) ? array[index] : null;
  return copy;
}
function clone(object) {
  const newObject = create(null);
  for (const _ref of entries(object)) {
    var _ref2 = _slicedToArray(_ref, 2);
    const property = _ref2[0];
    const value = _ref2[1];
    if (arrayIsArray(value)) newObject[property] = cleanArray(value);
    else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
    else newObject[property] = value;
  }
  return newObject;
}
function cloneSet(set) {
  const newSet = create(null);
  const keys = objectKeys(set);
  let l = keys.length;
  while (l--) newSet[keys[l]] = set[keys[l]];
  return newSet;
}
function stringifyValue(value) {
  switch (typeof value) {
    case "string":
      return value;
    case "number":
      return numberToString(value);
    case "boolean":
      return booleanToString(value);
    case "bigint":
      return bigintToString ? bigintToString(value) : "0";
    case "symbol":
      return symbolToString ? symbolToString(value) : "Symbol()";
    case "undefined":
      return objectToString(value);
    case "function":
    case "object": {
      if (value === null) return objectToString(value);
      const valueAsRecord = value;
      const valueToString = lookupGetter(valueAsRecord, "toString");
      if (typeof valueToString === "function") {
        const stringified = valueToString(valueAsRecord);
        return typeof stringified === "string" ? stringified : objectToString(stringified);
      }
      return objectToString(value);
    }
    default:
      return objectToString(value);
  }
}
function lookupGetter(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) {
      if (desc.get) return unapply(desc.get);
      if (typeof desc.value === "function") return unapply(desc.value);
    }
    object = getPrototypeOf(object);
  }
  function fallbackValue() {
    return null;
  }
  return fallbackValue;
}
function lookupAccessor(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) return desc.get ? unapply(desc.get) : null;
    object = getPrototypeOf(object);
  }
  return null;
}
function isRegex(value) {
  if (!value) return false;
  try {
    regExpTest(value, "");
    return true;
  } catch (_unused) {
    return false;
  }
}
var html$1 = freeze([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]);
var svg$1 = freeze([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]);
var svgFilters = freeze([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]);
var svgDisallowed = freeze([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]);
var mathMl$1 = freeze([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]);
var mathMlDisallowed = freeze([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "none"
]);
var text = freeze(["#text"]);
var html = freeze([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]);
var svg = freeze([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]);
var mathMl = freeze([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]);
var xml = freeze([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]);
var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
var TMPL_MARKER_TRAILING = seal(/[{}%$<]+$/g);
var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
var NUL = seal(/\u0000/g);
var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
var DOCTYPE_NAME = seal(/^html$/i);
var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
var SELF_CLOSING_TAG = seal(/\/>/i);
var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
var TMPL_NAME_CHARS = seal(/[{}$%<]/);
function createInPlaceSanitizer(env) {
  const getAttributes = env.getAttributes, getAttributeNode = env.getAttributeNode, getChildNodes = env.getChildNodes, getLastChild = env.getLastChild, getPreviousSibling = env.getPreviousSibling, getParentNode = env.getParentNode, getShadowRoot = env.getShadowRoot, removeChild = env.removeChild, MutationObserver = env.MutationObserver, readNodeType = env.readNodeType, readNodeName = env.readNodeName, isDocumentFragment = env.isDocumentFragment, stripAttributeNode = env.stripAttributeNode, isPatchLinkageAttribute = env.isPatchLinkageAttribute, transformCase = env.transformCase, isAllowedAttribute = env.isAllowedAttribute, isSafeForXml = env.isSafeForXml, getRemoved = env.getRemoved, createNodeIterator = env.createNodeIterator, sanitizeNode = env.sanitizeNode, runShadowNodeHooks = env.runShadowNodeHooks;
  let visitedNodes = null;
  let returnCounts = null;
  const saveTracking = function saveTracking2() {
    return {
      visitedNodes,
      returnCounts
    };
  };
  const startTracking = function startTracking2() {
    visitedNodes = setCreate();
    returnCounts = mapCreate();
  };
  const restoreTracking = function restoreTracking2(saved) {
    visitedNodes = saved.visitedNodes;
    returnCounts = saved.returnCounts;
  };
  const walkTree = function walkTree2(root, visit) {
    let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    const stack = [root];
    while (stack.length > 0) {
      const node = stack.pop();
      if (visit(node) === false) continue;
      if (intoShadow && readNodeType(node) === NODE_TYPE.element) {
        const shadowRoot = getShadowRoot(node);
        if (isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
      }
      let child2 = getLastChild(node);
      while (child2) {
        stack.push(child2);
        child2 = getPreviousSibling(child2);
      }
    }
  };
  const stripAttributes = function stripAttributes2(element, keepAllowed) {
    const attributes = getAttributes(element);
    if (!attributes) return;
    for (let i = attributes.length - 1; i >= 0; --i) {
      const attribute2 = attributes[i];
      const name = attribute2 && attribute2.name;
      if (typeof name === "string" && !(keepAllowed && isAllowedAttribute(name))) stripAttributeNode(element, attribute2, name);
    }
  };
  const neutralizeSubtree = function neutralizeSubtree2(root) {
    walkTree(root, (node) => {
      if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
    });
  };
  const removeChildren = function removeChildren2(parent) {
    const childNodes = getChildNodes(parent);
    if (childNodes) arrayForEach(arraySlice(childNodes), (child2) => {
      try {
        removeChild(parent, child2);
      } catch (_) {
      }
    });
  };
  const neutralizeRoot = function neutralizeRoot2(root) {
    walkTree(root, (node) => {
      if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
    }, true);
    removeChildren(root);
    if (readNodeType(root) === NODE_TYPE.element) {
      stripAttributes(root, false);
      const shadowRoot = getShadowRoot(root);
      if (isDocumentFragment(shadowRoot)) removeChildren(shadowRoot);
    }
  };
  const collectLiveNodes = function collectLiveNodes2(root) {
    const nodes = [];
    walkTree(root, (node) => {
      nodes.push(node);
    }, true);
    return nodes;
  };
  const observeMirrorTargets = function observeMirrorTargets2(before) {
    let observer = null;
    if (!MutationObserver) return observer;
    arrayForEach(before, (node) => {
      if (readNodeType(node) === NODE_TYPE.element && transformCase(readNodeName(node)) === "selectedcontent") {
        observer = observer || new MutationObserver(() => void 0);
        observer.observe(node, { childList: true });
      }
    });
    return observer;
  };
  const neutralizeMirrorCopies = function neutralizeMirrorCopies2(observer) {
    arrayForEach(observer.takeRecords(), (record) => {
      arrayForEach(record.addedNodes, neutralizeSubtree);
      arrayForEach(record.removedNodes, neutralizeSubtree);
    });
    observer.disconnect();
  };
  const neutralizeEscapedElements = function neutralizeEscapedElements2(root, before) {
    const reachable = setCreate();
    arrayForEach(collectLiveNodes(root), (node) => {
      if (readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
    });
    arrayForEach(before, (node) => {
      if (readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) stripAttributes(node, true);
    });
  };
  const neutralizeDiscarded = function neutralizeDiscarded2(root, before) {
    let rootRemoved = false;
    arrayForEach(getRemoved(), (entry) => {
      if (objectHasOwnProperty(entry, "element")) {
        const element = entry.element;
        rootRemoved = rootRemoved || element === root;
        neutralizeSubtree(element);
      }
    });
    neutralizeEscapedElements(root, before);
    return rootRemoved;
  };
  const failClosed = function failClosed2(root, before) {
    neutralizeRoot(root);
    neutralizeDiscarded(root, before);
  };
  const MAX_UNVISITED_ROUNDS = 8;
  const TREE_KEPT_CHANGING = "the tree kept changing during in-place sanitization; refusing to return it";
  const markVisited = function markVisited2(node) {
    if (!visitedNodes) return;
    setAdd(visitedNodes, node);
    const returns = mapGet(returnCounts, node);
    if (returns === void 0) return;
    if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
    mapSet(returnCounts, node, returns + 1);
  };
  const unmarkVisited = function unmarkVisited2(node) {
    if (!visitedNodes) return;
    setDelete(visitedNodes, node);
    if (mapGet(returnCounts, node) === void 0) mapSet(returnCounts, node, 0);
  };
  const sanitizeUnvisitedIn = function sanitizeUnvisitedIn2(container, inShadow, root, original) {
    const iterator = createNodeIterator(container);
    let node;
    while (node = iterator.nextNode()) {
      if (!setHas(original, node) || setHas(visitedNodes, node)) continue;
      if (inShadow) runShadowNodeHooks(node);
      sanitizeNode(node, root);
    }
  };
  return {
    saveTracking,
    startTracking,
    restoreTracking,
    markVisited,
    unmarkVisited,
    neutralizeSubtree,
    neutralizePatchLinkage: function neutralizePatchLinkage(root) {
      if (!isSafeForXml()) return;
      walkTree(root, (node) => {
        const nodeType = readNodeType(node);
        if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
          const parentNode = node === root ? null : getParentNode(node);
          if (parentNode) {
            arrayPush(getRemoved(), { element: node });
            removeChild(parentNode, node);
          }
          return false;
        }
        if (nodeType === NODE_TYPE.element) {
          const element = node;
          const patchsrc = getAttributeNode(element, "patchsrc");
          if (patchsrc) stripAttributeNode(element, patchsrc, "patchsrc");
          const linkage = getAttributeNode(element, "for");
          if (linkage && isPatchLinkageAttribute("for", transformCase(readNodeName(node)))) stripAttributeNode(element, linkage, "for");
        }
        return true;
      });
    },
    collectLiveNodes,
    observeMirrorTargets,
    neutralizeMirrorCopies,
    sanitizeUnvisitedNodes: function sanitizeUnvisitedNodes(root, before) {
      const visited = visitedNodes;
      let original = null;
      const getOriginal = () => {
        if (!original) {
          original = setCreate();
          arrayForEach(before, (beforeNode) => {
            setAdd(original, beforeNode);
          });
        }
        return original;
      };
      for (let round = 0; ; round++) {
        const live = collectLiveNodes(root);
        const containers = [root];
        let pending = false;
        arrayForEach(live, (node) => {
          if (readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
          else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
        });
        if (!pending) return;
        if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
        arrayForEach(containers, (container, index) => {
          sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
        });
      }
    },
    neutralizeDiscarded,
    failClosed
  };
}
var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
]));
var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
var VOID_ELEMENTS = freeze(addToSet({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]));
var getGlobal = function getGlobal2() {
  return typeof window === "undefined" ? null : window;
};
var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
  if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
  let suffix = null;
  const ATTR_NAME = "data-tt-policy-suffix";
  if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
  const policyName = "dompurify" + (suffix ? "#" + suffix : "");
  try {
    return trustedTypes.createPolicy(policyName, {
      createHTML(html2) {
        return html2;
      },
      createScriptURL(scriptUrl) {
        return scriptUrl;
      }
    });
  } catch (_) {
    console.warn("TrustedTypes policy " + policyName + " could not be created.");
    return null;
  }
};
var _createHooksMap = function _createHooksMap2() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
};
var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
  const base = objectHasOwnProperty(options, "base") ? options.base : null;
  return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(base ? cloneSet(base) : {}, cfg[key], options.transform) : fallback;
};
var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
  const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
  return value && typeof value === "object" ? clone(value) : fallback;
};
function createDOMPurify() {
  let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
  const DOMPurify = (root) => createDOMPurify(root);
  DOMPurify.version = "3.5.3";
  DOMPurify.removed = [];
  if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
    DOMPurify.isSupported = false;
    return DOMPurify;
  }
  let document2 = window2.document;
  const originalDocument = document2;
  const HTMLTemplateElement = window2.HTMLTemplateElement, Node = window2.Node, Element = window2.Element, NodeFilter = window2.NodeFilter, DOMParser2 = window2.DOMParser, MutationObserver = window2.MutationObserver, trustedTypes = window2.trustedTypes;
  const ElementPrototype = Element.prototype;
  const removeChild = lookupGetter(ElementPrototype, "removeChild");
  const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
  const getAttributeNode = lookupGetter(ElementPrototype, "getAttributeNode");
  const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
  const closest = lookupGetter(ElementPrototype, "closest");
  const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
  const getLastChild = lookupGetter(ElementPrototype, "lastChild");
  const getPreviousSibling = lookupGetter(ElementPrototype, "previousSibling");
  const getParentNode = lookupGetter(ElementPrototype, "parentNode");
  const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
  const getAttributes = lookupGetter(ElementPrototype, "attributes");
  const getLocalName = lookupGetter(ElementPrototype, "localName");
  const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
  const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
  const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
  const _readNodeType = function _readNodeType2(node) {
    return getNodeType ? getNodeType(node) : node.nodeType;
  };
  const _readNodeName = function _readNodeName2(node) {
    return getNodeName ? getNodeName(node) : node.nodeName;
  };
  const hostScript = originalDocument.currentScript;
  const currentScript = hostScript && getNodeName && stringToLowerCase(getNodeName(hostScript)) === "script" ? hostScript : null;
  const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
  const _readNamespaceURI = function _readNamespaceURI2(element) {
    return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
  };
  const _readAttributes = function _readAttributes2(node) {
    return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
  };
  if (typeof HTMLTemplateElement === "function") {
    const template = document2.createElement("template");
    if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
  }
  let trustedTypesPolicy;
  let emptyHTML = "";
  let defaultTrustedTypesPolicy;
  let defaultTrustedTypesPolicyResolved = false;
  let IN_TRUSTED_TYPES_POLICY = 0;
  const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
    if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  };
  const _callTrustedTypesPolicy = function _callTrustedTypesPolicy2(method, value) {
    _assertNotInTrustedTypesPolicy();
    IN_TRUSTED_TYPES_POLICY++;
    try {
      return trustedTypesPolicy[method](value);
    } finally {
      IN_TRUSTED_TYPES_POLICY--;
    }
  };
  const _createTrustedHTML = function _createTrustedHTML2(html2) {
    return _callTrustedTypesPolicy("createHTML", html2);
  };
  const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
    return _callTrustedTypesPolicy("createScriptURL", scriptUrl);
  };
  const _signOutput = function _signOutput2(html2) {
    return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
  };
  const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
    if (!defaultTrustedTypesPolicyResolved) {
      defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
      defaultTrustedTypesPolicyResolved = true;
    }
    return defaultTrustedTypesPolicy;
  };
  const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
  const importNode = originalDocument.importNode, createElementNS = originalDocument.createElementNS;
  let hooks = _createHooksMap();
  DOMPurify.isSupported = Boolean(implementation) && typeof implementation.createDocument === "function";
  const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
  let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
  let ALLOWED_TAGS = null;
  const DEFAULT_ALLOWED_TAGS = addToSet({}, [
    ...html$1,
    ...svg$1,
    ...svgFilters,
    ...mathMl$1,
    ...text
  ]);
  let ALLOWED_ATTR = null;
  const DEFAULT_ALLOWED_ATTR = addToSet({}, [
    ...html,
    ...svg,
    ...mathMl,
    ...xml
  ]);
  let CUSTOM_ELEMENT_HANDLING = null;
  let FORBID_TAGS2 = null;
  let FORBID_ATTR2 = null;
  let extraTagCheck = null;
  let extraAttrCheck = null;
  let ALLOW_ARIA_ATTR = true;
  let ALLOW_DATA_ATTR = true;
  let ALLOW_UNKNOWN_PROTOCOLS = false;
  let ALLOW_SELF_CLOSE_IN_ATTR = true;
  let SAFE_FOR_TEMPLATES = false;
  let SAFE_FOR_XML = true;
  let WHOLE_DOCUMENT = false;
  let SET_CONFIG = false;
  let SET_CONFIG_ALLOWED_TAGS = null;
  let SET_CONFIG_ALLOWED_ATTR = null;
  let FORCE_BODY = false;
  let RETURN_DOM = false;
  let RETURN_DOM_FRAGMENT = false;
  let RETURN_TRUSTED_TYPE = false;
  let SANITIZE_DOM = true;
  let SANITIZE_NAMED_PROPS = false;
  const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
  let KEEP_CONTENT = true;
  let IN_PLACE = false;
  let SANITIZED_SHADOW_ROOTS = null;
  let USE_PROFILES = false;
  let FORBID_CONTENTS = null;
  const DEFAULT_FORBID_CONTENTS = addToSet({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let DATA_URI_TAGS = null;
  const DEFAULT_DATA_URI_TAGS = addToSet({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let URI_SAFE_ATTRIBUTES = null;
  const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]);
  const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
  let NAMESPACE = HTML_NAMESPACE;
  let ALLOWED_NAMESPACES = null;
  const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
    MATHML_NAMESPACE,
    SVG_NAMESPACE,
    HTML_NAMESPACE
  ], stringToString);
  const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let MATHML_TEXT_INTEGRATION_POINTS = null;
  const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
  let HTML_INTEGRATION_POINTS = null;
  const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
  const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let PARSER_MEDIA_TYPE = null;
  const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
  const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
  let transformCaseFunc = null;
  let CONFIG = null;
  let ACTIVE_CONFIG = null;
  const formElement = document2.createElement("form");
  const isRegexOrFunction = function isRegexOrFunction2(testValue) {
    return testValue instanceof RegExp || testValue instanceof Function;
  };
  const _parseConfig = function _parseConfig2() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!cfg || typeof cfg !== "object") cfg = {};
    cfg = clone(cfg);
    PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
    transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
    ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
    ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
    ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
    URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
      transform: transformCaseFunc,
      base: DEFAULT_URI_SAFE_ATTRIBUTES
    });
    DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
      transform: transformCaseFunc,
      base: DEFAULT_DATA_URI_TAGS
    });
    FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
    FORBID_TAGS2 = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
    FORBID_ATTR2 = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
    USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
    ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
    ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
    ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
    ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
    SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
    SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
    WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
    RETURN_DOM = cfg.RETURN_DOM || false;
    RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
    RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
    FORCE_BODY = cfg.FORCE_BODY || false;
    SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
    SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
    KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
    IN_PLACE = cfg.IN_PLACE || false;
    IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
    NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
    MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
    HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
    const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
    CUSTOM_ELEMENT_HANDLING = create(null);
    if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
    if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
    if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
    seal(CUSTOM_ELEMENT_HANDLING);
    if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
    if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
    if (USE_PROFILES) {
      if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
      ALLOWED_TAGS = addToSet({}, text);
      ALLOWED_ATTR = create(null);
      if (USE_PROFILES.html === true) {
        addToSet(ALLOWED_TAGS, html$1);
        addToSet(ALLOWED_ATTR, html);
      }
      if (USE_PROFILES.svg === true) {
        addToSet(ALLOWED_TAGS, svg$1);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.svgFilters === true) {
        addToSet(ALLOWED_TAGS, svgFilters);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.mathMl === true) {
        addToSet(ALLOWED_TAGS, mathMl$1);
        addToSet(ALLOWED_ATTR, mathMl);
        addToSet(ALLOWED_ATTR, xml);
      }
    }
    extraTagCheck = null;
    extraAttrCheck = null;
    if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
      if (typeof cfg.ADD_TAGS === "function") extraTagCheck = cfg.ADD_TAGS;
      else if (arrayIsArray(cfg.ADD_TAGS)) {
        if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
        addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
      if (typeof cfg.ADD_ATTR === "function") extraAttrCheck = cfg.ADD_ATTR;
      else if (arrayIsArray(cfg.ADD_ATTR)) {
        if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
        addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
      if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
      addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
    }
    if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
    if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
      "html",
      "head",
      "body"
    ]);
    if (ALLOWED_TAGS.table) {
      ALLOWED_TAGS.tbody = true;
      delete FORBID_TAGS2.tbody;
    }
    if (cfg.TRUSTED_TYPES_POLICY) {
      if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const previousTrustedTypesPolicy = trustedTypesPolicy;
      trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
      try {
        emptyHTML = _createTrustedHTML("");
      } catch (error) {
        trustedTypesPolicy = previousTrustedTypesPolicy;
        throw error;
      }
    } else if (cfg.TRUSTED_TYPES_POLICY === null) {
      trustedTypesPolicy = void 0;
      emptyHTML = "";
    } else {
      if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
      if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
    }
    CONFIG = freeze(cfg);
  };
  const ALL_SVG_TAGS = addToSet({}, [
    ...svg$1,
    ...svgFilters,
    ...svgDisallowed
  ]);
  const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
  const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
    if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
    return Boolean(ALL_SVG_TAGS[tagName]);
  };
  const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
    if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
    return Boolean(ALL_MATHML_TAGS[tagName]);
  };
  const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
    if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
    return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
  };
  const _hasDisallowedLocalName = function _hasDisallowedLocalName2(element) {
    const localName = getLocalName(element);
    if (typeof localName !== "string") return false;
    const localTag = transformCaseFunc(localName);
    if (localTag === transformCaseFunc(_readNodeName(element)) || !DEFAULT_ALLOWED_NAMESPACES[_readNamespaceURI(element)]) return false;
    return Boolean(FORBID_TAGS2[localTag] || !ALLOWED_TAGS[localTag] && !(extraTagCheck && extraTagCheck(localTag)));
  };
  const _checkValidNamespace = function _checkValidNamespace2(element) {
    if (_hasDisallowedLocalName(element)) return false;
    const elementNamespace = _readNamespaceURI(element);
    const tagName = stringToLowerCase(_readNodeName(element));
    const parentNode = getParentNode(element);
    let parentNamespace = NAMESPACE;
    let parentTagName = "template";
    if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
      parentNamespace = _readNamespaceURI(parentNode);
      parentTagName = stringToLowerCase(_readNodeName(parentNode));
    }
    if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
    if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
    return PARSER_MEDIA_TYPE === "application/xhtml+xml";
  };
  const _forceRemove = function _forceRemove2(node) {
    arrayPush(DOMPurify.removed, { element: node });
    inPlaceTree.unmarkVisited(node);
    const parentNode = node ? getParentNode(node) : null;
    if (!parentNode) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    removeChild(parentNode, node);
  };
  const _stripAttributeNode = function _stripAttributeNode2(element, attribute2, name) {
    try {
      removeAttributeNode(element, attribute2);
    } catch (_) {
      try {
        element.removeAttribute(name);
      } catch (_2) {
      }
    }
  };
  const _removeAttribute = function _removeAttribute2(name, element, attr2) {
    if (!attr2) try {
      attr2 = getAttributeNode(element, name);
    } catch (_) {
      attr2 = null;
    }
    arrayPush(DOMPurify.removed, {
      attribute: attr2 || null,
      from: element
    });
    if (attr2) _stripAttributeNode(element, attr2, name);
    else try {
      element.removeAttribute(name);
    } catch (_) {
    }
    if (name === "is") {
      if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
        _forceRemove(element);
      } catch (_) {
      }
      else try {
        element.setAttribute(name, "");
      } catch (_) {
      }
    }
  };
  const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
    if (!SAFE_FOR_XML) return false;
    if (lcName === "patchsrc") return true;
    return lcName === "for" && lcTag !== "label" && lcTag !== "output";
  };
  const inPlaceTree = createInPlaceSanitizer({
    getAttributes,
    getAttributeNode,
    getChildNodes,
    getLastChild,
    getPreviousSibling,
    getParentNode,
    getShadowRoot,
    removeChild,
    MutationObserver,
    readNodeType: _readNodeType,
    readNodeName: _readNodeName,
    isDocumentFragment: (value) => _isDocumentFragment(value),
    stripAttributeNode: _stripAttributeNode,
    isPatchLinkageAttribute: _isPatchLinkageAttribute,
    transformCase: (name) => transformCaseFunc(name),
    isAllowedAttribute: (name) => Boolean(ALLOWED_ATTR[transformCaseFunc(name)]),
    isSafeForXml: () => SAFE_FOR_XML,
    getRemoved: () => DOMPurify.removed,
    createNodeIterator: (root) => _createNodeIterator(root),
    sanitizeNode(node, root) {
      _sanitizeNode(node, root);
    },
    runShadowNodeHooks(node) {
      _executeHooks(hooks.uponSanitizeShadowNode, node, null);
    }
  });
  const _removeForceBodyMarker = function _removeForceBodyMarker2(body) {
    const marker = getChildNodes(body)[0];
    if (marker && stringToLowerCase(_readNodeName(marker)) === "remove") _forceRemove(marker);
  };
  const _initDocument = function _initDocument2(dirty) {
    let doc = null;
    let leadingWhitespace = null;
    if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
    else {
      const matches = stringMatch(dirty, LEADING_WHITESPACE);
      leadingWhitespace = matches && matches[0];
    }
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
    const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
    if (NAMESPACE === HTML_NAMESPACE) try {
      doc = new DOMParser2().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
    } catch (_) {
    }
    if (!doc || !doc.documentElement) {
      doc = implementation.createDocument(NAMESPACE, "template", null);
      try {
        doc.documentElement.innerHTML = dirtyPayload;
      } catch (_) {
      }
    }
    const body = doc.body || doc.documentElement;
    if (FORCE_BODY) _removeForceBodyMarker(body);
    if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
    if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
    return WHOLE_DOCUMENT ? doc.documentElement : body;
  };
  const _createNodeIterator = function _createNodeIterator2(root) {
    let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
    return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
  };
  const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
    value = stringReplace(value, MUSTACHE_EXPR$1, " ");
    value = stringReplace(value, ERB_EXPR$1, " ");
    value = stringReplace(value, TMPLIT_EXPR$1, " ");
    return value;
  };
  const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
    var _node$querySelectorAl;
    _scrubOwnCharacterData(node);
    const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
    if (templates) arrayForEach(templates, (tmpl) => {
      if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
    });
  };
  const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
  const TABLE_PARTS = "caption,col,colgroup,tbody,td,tfoot,th,thead,tr";
  const TABLE_REORDERING_PARTS = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr";
  const TABLE_ROOTS = addToSet({}, [
    "table",
    "tbody",
    "thead",
    "tfoot",
    "tr",
    "colgroup"
  ]);
  const TABLE_CONTENT = addToSet({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]);
  const _fosterTableContent = function _fosterTableContent2(root) {
    var _root$querySelectorAl;
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
    const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
    if (!structures || structures.length === 0) return;
    arrayForEach(structures, (structure) => {
      arrayForEach(arraySlice(getChildNodes(structure)), (child2) => {
        const nodeType = _readNodeType(child2);
        if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child2.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child2))])) return;
        let table = structure;
        while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
        const tableParent = table && table !== root ? getParentNode(table) : null;
        if (tableParent) try {
          tableParent.insertBefore(child2, table);
        } catch (_) {
        }
      });
    });
  };
  const _tablePartReorders = function _tablePartReorders2(root) {
    var _root$querySelectorAl2, _root$querySelectorAl3;
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return false;
    if (_readNodeType(root) === NODE_TYPE.element && TABLE_ROOTS[stringToLowerCase(_readNodeName(root))]) return true;
    const bareParts = (_root$querySelectorAl2 = root.querySelectorAll) === null || _root$querySelectorAl2 === void 0 ? void 0 : _root$querySelectorAl2.call(root, TABLE_PARTS);
    let reorders = false;
    if (bareParts) arrayForEach(bareParts, (part) => {
      reorders = reorders || !closest(part, "table");
    });
    if (reorders) return true;
    const parts = (_root$querySelectorAl3 = root.querySelectorAll) === null || _root$querySelectorAl3 === void 0 ? void 0 : _root$querySelectorAl3.call(root, TABLE_REORDERING_PARTS);
    if (!parts || parts.length === 0) return false;
    arrayForEach(parts, (part) => {
      if (reorders) return;
      const parent = getParentNode(part);
      const nearest = parent && _readNodeType(parent) === NODE_TYPE.element ? closest(parent, "table,caption,td,th") : null;
      if (nearest && stringToLowerCase(_readNodeName(nearest)) !== "table") reorders = true;
    });
    return reorders;
  };
  const MARKER_TAIL_CHARS = "{}%$<";
  const MARKER_HEAD_CHARS = "{}%>";
  const _mayFormMarker = function _mayFormMarker2(trailing, leading) {
    return stringIndexOf(trailing, "{") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "}") !== -1 && stringIndexOf(leading, "}") !== -1 || stringIndexOf(trailing, "$") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "<") !== -1 && stringIndexOf(leading, "%") !== -1 || stringIndexOf(trailing, "%") !== -1 && stringIndexOf(leading, ">") !== -1;
  };
  const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
    _fosterTableContent(node);
    node.normalize();
    const walker = _createNodeIterator(node, true);
    let previousText = null;
    const trailingHalfNodes = [];
    let trailingChars = "";
    let leadingChars = "";
    let currentNode = walker.nextNode();
    while (currentNode) {
      let data = currentNode.data;
      if (regExpTest(NUL, data)) {
        data = stringReplace(data, NUL, "");
        currentNode.data = data;
      }
      if (regExpTest(TMPL_MARKER, data)) {
        data = _stripTemplateExpressions(data);
        currentNode.data = data;
      }
      if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
        const first = data[0];
        const last = data.slice(-1);
        if (stringIndexOf(MARKER_TAIL_CHARS, last) !== -1) {
          trailingChars += last;
          arrayPush(trailingHalfNodes, currentNode);
        }
        if (stringIndexOf(MARKER_HEAD_CHARS, first) !== -1) leadingChars += first;
        if (previousText) {
          const tail = previousText.data;
          const boundary = tail[tail.length - 1] + data[0];
          if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
        }
        previousText = currentNode;
      }
      currentNode = walker.nextNode();
    }
    if (_mayFormMarker(trailingChars, leadingChars) && _tablePartReorders(node)) arrayForEach(trailingHalfNodes, (textNode) => {
      textNode.data = stringReplace(textNode.data, TMPL_MARKER_TRAILING, "");
    });
  };
  const _isClobbered = function _isClobbered2(element) {
    const realTagName = getNodeName ? getNodeName(element) : null;
    if (typeof realTagName !== "string") return false;
    if (transformCaseFunc(realTagName) !== "form") return false;
    return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
  };
  const _nodeTypeOf = function _nodeTypeOf2(value) {
    if (!getNodeType || typeof value !== "object" || value === null) return null;
    try {
      const nodeType = getNodeType(value);
      return typeof nodeType === "number" ? nodeType : null;
    } catch (_) {
      return null;
    }
  };
  const _isDocumentFragment = function _isDocumentFragment2(value) {
    return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
  };
  const _isNode = function _isNode2(value) {
    return _nodeTypeOf(value) !== null;
  };
  function _executeHooks(hooks2, currentNode, data) {
    if (hooks2.length === 0) return;
    arrayForEach(hooks2, (hook) => {
      hook.call(DOMPurify, currentNode, data, CONFIG);
    });
  }
  const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
    const isVoid = Boolean(VOID_ELEMENTS[tagName]);
    const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
    if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
    if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
    if (isVoid) return currentNode.hasChildNodes();
    if (_isNode(currentNode.firstElementChild)) return true;
    return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
  };
  const _failsProbeWithoutComments = function _failsProbeWithoutComments2(element) {
    const others = [];
    let hasComment = false;
    let hasElement = false;
    arrayForEach(arraySlice(getChildNodes(element)), (child2) => {
      const childType = _readNodeType(child2);
      if (childType === NODE_TYPE.comment) hasComment = true;
      else if (childType === NODE_TYPE.element) hasElement = true;
      else arrayPush(others, child2);
    });
    if (!hasComment || hasElement) return true;
    try {
      const copy = createElementNS.call(getOwnerDocument(element), _readNamespaceURI(element), getLocalName(element));
      arrayForEach(others, (child2) => {
        copy.appendChild(child2.cloneNode());
      });
      return regExpTest(ELEMENT_MARKUP_PROBE, copy.innerHTML);
    } catch (_) {
      return true;
    }
  };
  const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML) && _failsProbeWithoutComments(currentNode)) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
    if (nodeType === NODE_TYPE.processingInstruction) return true;
    if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.element && regExpTest(TMPL_NAME_CHARS, tagName)) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
    return false;
  };
  const _matchesNameCheck = function _matchesNameCheck2(check, name) {
    if (check instanceof RegExp) return regExpTest(check, name);
    if (check instanceof Function) {
      for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
      return Boolean(check(name, ...args));
    }
    return false;
  };
  const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
    if (!FORBID_TAGS2[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
    if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
      const parentNode = getParentNode(currentNode);
      const childNodes = getChildNodes(currentNode);
      if (childNodes && parentNode && currentNode !== root) {
        const children2 = arraySlice(childNodes);
        for (let i = children2.length - 1; i >= 0; --i) parentNode.insertBefore(children2[i], getNextSibling(currentNode));
      }
    }
    _forceRemove(currentNode);
    return true;
  };
  const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
    if (hookList.length === 0) return set;
    return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
  };
  const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
    if (currentNode === root || getParentNode(currentNode) !== null) return false;
    if (IN_PLACE) inPlaceTree.neutralizeSubtree(currentNode);
    inPlaceTree.unmarkVisited(currentNode);
    return true;
  };
  const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
    inPlaceTree.markVisited(currentNode);
    _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isClobbered(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    const tagName = transformCaseFunc(_readNodeName(currentNode));
    const nodeType = _readNodeType(currentNode);
    ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
    _executeHooks(hooks.uponSanitizeElement, currentNode, {
      tagName,
      allowedTags: ALLOWED_TAGS
    });
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((FORBID_TAGS2[tagName] || !ALLOWED_TAGS[tagName] && !(extraTagCheck && extraTagCheck(tagName))) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
    if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
      _forceRemove(currentNode);
      return true;
    }
    if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
      const text2 = currentNode.textContent;
      const content = _stripTemplateExpressions(text2);
      if (text2 !== content) {
        arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
        currentNode.textContent = content;
      }
    }
    _executeHooks(hooks.afterSanitizeElements, currentNode, null);
    return _handleHookDetachedNode(currentNode, root);
  };
  const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
    if (FORBID_ATTR2[lcName]) return false;
    if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
    if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
    if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
    if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
    if (!(ALLOWED_ATTR[lcName] || extraAttrCheck && extraAttrCheck(lcName, lcTag))) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
    if (URI_SAFE_ATTRIBUTES[lcName]) return true;
    const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
    if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
    if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
    if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
    return !value;
  };
  const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]);
  const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
    return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
  };
  const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
    if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
      case "TrustedHTML":
        return _createTrustedHTML(value);
      case "TrustedScriptURL":
        return _createTrustedScriptURL(value);
    }
    return value;
  };
  const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
    try {
      if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
      else currentNode.setAttribute(name, value);
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return false;
      }
      return true;
    } catch (_) {
      _removeAttribute(name, currentNode);
      return false;
    }
  };
  const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
    if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
    if (SAFE_FOR_TEMPLATES && regExpTest(TMPL_NAME_CHARS, name)) return true;
    return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
  };
  const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
    _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return;
    const attributes = _readAttributes(currentNode);
    if (!attributes || _isClobbered(currentNode)) return;
    ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
    const hookEvent = {
      attrName: "",
      attrValue: "",
      keepAttr: true,
      allowedAttributes: ALLOWED_ATTR,
      forceKeepAttr: void 0
    };
    let l = attributes.length;
    const lcTag = transformCaseFunc(_readNodeName(currentNode));
    while (l--) {
      const attr2 = attributes[l];
      if (!attr2) continue;
      const name = attr2.name, namespaceURI = attr2.namespaceURI, attrValue = attr2.value;
      const lcName = transformCaseFunc(name);
      const initValue = attrValue;
      let value = name === "value" ? initValue : stringTrim(initValue);
      let recreatedNamedProp = false;
      hookEvent.attrName = lcName;
      hookEvent.attrValue = value;
      hookEvent.keepAttr = true;
      hookEvent.forceKeepAttr = void 0;
      _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
      value = hookEvent.attrValue;
      if (attr2.ownerElement === null && !getAttributeNode(currentNode, name)) continue;
      if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
        _removeAttribute(name, currentNode, attr2);
        value = SANITIZE_NAMED_PROPS_PREFIX + value;
        recreatedNamedProp = true;
      }
      if (_isUnsafeAttributeValue(name, value)) {
        _removeAttribute(name, currentNode, attr2);
        continue;
      }
      if (hookEvent.forceKeepAttr) continue;
      if (!hookEvent.keepAttr) {
        _removeAttribute(name, currentNode, attr2);
        continue;
      }
      if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
        _removeAttribute(name, currentNode, attr2);
        continue;
      }
      if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
      if (!_isValidAttribute(lcTag, lcName, value)) {
        _removeAttribute(name, currentNode, attr2);
        continue;
      }
      value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
      if (value !== initValue) {
        if (!recreatedNamedProp && !namespaceURI && getAttributeNode(currentNode, name) !== attr2) {
          _removeAttribute(name, currentNode, attr2);
          recreatedNamedProp = true;
        }
        if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
      }
    }
    _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
    _handleHookDetachedNode(currentNode, root);
  };
  const _sanitizeNode = function _sanitizeNode2(node, root) {
    _sanitizeElements(node, root);
    _sanitizeAttributes(node, root);
    if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
  };
  const _sanitizeMirrorCopies = function _sanitizeMirrorCopies2(root) {
    var _root$querySelectorAl4;
    if (!ALLOWED_TAGS.selectedcontent && !extraTagCheck) return;
    const mirrors = (_root$querySelectorAl4 = root.querySelectorAll) === null || _root$querySelectorAl4 === void 0 ? void 0 : _root$querySelectorAl4.call(root, "selectedcontent");
    if (!mirrors || mirrors.length === 0) return;
    arrayForEach(arraySlice(mirrors), (mirror) => {
      const iterator = _createNodeIterator(mirror);
      let node = iterator.nextNode();
      while (node = iterator.nextNode()) _sanitizeNode(node, mirror);
    });
  };
  const _isSanitizedShadowRoot = function _isSanitizedShadowRoot2(shadowRoot) {
    return SANITIZED_SHADOW_ROOTS !== null && setHas(SANITIZED_SHADOW_ROOTS, shadowRoot);
  };
  const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
    if (SANITIZED_SHADOW_ROOTS) setAdd(SANITIZED_SHADOW_ROOTS, fragment);
    let shadowNode = null;
    const shadowIterator = _createNodeIterator(fragment);
    _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
    while (shadowNode = shadowIterator.nextNode()) {
      _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
      _sanitizeNode(shadowNode, fragment);
      if (_readNodeType(shadowNode) === NODE_TYPE.element) {
        const innerSr = getShadowRoot(shadowNode);
        if (_isDocumentFragment(innerSr) && !_isSanitizedShadowRoot(innerSr)) {
          _sanitizeAttachedShadowRoots(innerSr);
          _sanitizeShadowDOM2(innerSr);
        }
      }
    }
    _sanitizeMirrorCopies(fragment);
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
    _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
  };
  const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
    const stack = [{
      node: root,
      shadow: null
    }];
    while (stack.length > 0) {
      const item = stack.pop();
      if (item.shadow) {
        if (!_isSanitizedShadowRoot(item.shadow)) _sanitizeShadowDOM2(item.shadow);
        continue;
      }
      const node = item.node;
      const isElement = _readNodeType(node) === NODE_TYPE.element;
      let child2 = getLastChild(node);
      while (child2) {
        stack.push({
          node: child2,
          shadow: null
        });
        child2 = getPreviousSibling(child2);
      }
      if (isElement) {
        const rootName = getNodeName ? getNodeName(node) : null;
        if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
          const content = node.content;
          if (_isDocumentFragment(content)) stack.push({
            node: content,
            shadow: null
          });
        }
        const sr = getShadowRoot(node);
        if (_isDocumentFragment(sr)) stack.push({
          node: null,
          shadow: sr
        }, {
          node: sr,
          shadow: null
        });
      }
    }
  };
  const _sanitize = function _sanitize2(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    let body = null;
    let importedNode = null;
    let currentNode = null;
    let returnNode = null;
    if (!dirty) dirty = "";
    if (typeof dirty !== "string" && !_isNode(dirty)) {
      dirty = stringifyValue(dirty);
      if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
    }
    if (!DOMPurify.isSupported) return dirty;
    if (SET_CONFIG) {
      ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
      ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
    } else _parseConfig(cfg);
    ACTIVE_CONFIG = CONFIG;
    DOMPurify.removed = [];
    const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
    let inPlaceNodes = [];
    const outerTracking = inPlaceTree.saveTracking();
    SANITIZED_SHADOW_ROOTS = _isNode(dirty) ? setCreate() : null;
    if (inPlace) {
      inPlaceTree.neutralizePatchLinkage(dirty);
      inPlaceNodes = inPlaceTree.collectLiveNodes(dirty);
      const nn = _readNodeName(dirty);
      if (typeof nn === "string") {
        const tagName = transformCaseFunc(nn);
        let tagAllowed = Boolean(ALLOWED_TAGS[tagName]) && !FORBID_TAGS2[tagName];
        if (!tagAllowed && !FORBID_TAGS2[tagName]) try {
          tagAllowed = Boolean(extraTagCheck && extraTagCheck(tagName)) || _readNodeType(dirty) === NODE_TYPE.element && _readNamespaceURI(dirty) === HTML_NAMESPACE && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName);
        } catch (error) {
          inPlaceTree.failClosed(dirty, inPlaceNodes);
          throw error;
        }
        if (!tagAllowed) {
          inPlaceTree.failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
        }
      }
      if (_isClobbered(dirty)) {
        inPlaceTree.failClosed(dirty, inPlaceNodes);
        throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
      }
      inPlaceTree.startTracking();
    } else if (_isNode(dirty)) {
      body = _initDocument("<!---->");
      const scratchDocument = body.ownerDocument;
      importedNode = scratchDocument.importNode(dirty, true);
      const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
      if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
        scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
        body = importedNode;
      } else if (isHtmlElement && importedNode.nodeName === "HTML") {
        scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
        body = importedNode;
      } else body.appendChild(importedNode);
      _sanitizeAttachedShadowRoots(body);
    } else {
      if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && stringIndexOf(dirty, "<") === -1) return _signOutput(dirty);
      body = _initDocument(dirty);
      if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
    }
    const walkRoot = inPlace ? dirty : body;
    let mirrorObserver = null;
    try {
      if (inPlace) {
        mirrorObserver = inPlaceTree.observeMirrorTargets(inPlaceNodes);
        _sanitizeAttachedShadowRoots(dirty);
      }
      const nodeIterator = _createNodeIterator(walkRoot);
      while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
      if (inPlace) inPlaceTree.sanitizeUnvisitedNodes(dirty, inPlaceNodes);
      else _sanitizeMirrorCopies(body);
    } catch (error) {
      if (inPlace) inPlaceTree.failClosed(dirty, inPlaceNodes);
      throw error;
    } finally {
      if (mirrorObserver) inPlaceTree.neutralizeMirrorCopies(mirrorObserver);
      inPlaceTree.restoreTracking(outerTracking);
    }
    if (inPlace) {
      if (inPlaceTree.neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
      return dirty;
    }
    if (RETURN_DOM) {
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
      if (RETURN_DOM_FRAGMENT) {
        returnNode = createDocumentFragment.call(body.ownerDocument);
        while (body.firstChild) returnNode.appendChild(body.firstChild);
      } else returnNode = body;
      if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
      return returnNode;
    }
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
    let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
    if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
    return _signOutput(serializedHTML);
  };
  DOMPurify.sanitize = function(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const outerConfig = ACTIVE_CONFIG;
    const outerTags = ALLOWED_TAGS;
    const outerAttr = ALLOWED_ATTR;
    const outerRemoved = DOMPurify.removed;
    const outerShadowRoots = SANITIZED_SHADOW_ROOTS;
    ACTIVE_CONFIG = null;
    try {
      return _sanitize(dirty, cfg);
    } finally {
      ACTIVE_CONFIG = outerConfig;
      SANITIZED_SHADOW_ROOTS = outerShadowRoots;
      if (outerConfig) {
        if (!SET_CONFIG) _parseConfig(outerConfig);
        ALLOWED_TAGS = outerTags;
        ALLOWED_ATTR = outerAttr;
        DOMPurify.removed = outerRemoved;
      }
    }
  };
  DOMPurify.setConfig = function() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _parseConfig(cfg);
    SET_CONFIG = true;
    SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
    SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
  };
  DOMPurify.clearConfig = function() {
    CONFIG = null;
    SET_CONFIG = false;
    SET_CONFIG_ALLOWED_TAGS = null;
    SET_CONFIG_ALLOWED_ATTR = null;
    trustedTypesPolicy = defaultTrustedTypesPolicy;
    emptyHTML = "";
  };
  DOMPurify.isValidAttribute = function(tag, attr2, value) {
    if (!CONFIG) _parseConfig({});
    const lcTag = transformCaseFunc(tag);
    const lcName = transformCaseFunc(attr2);
    if (typeof value === "string" && (_isUnsafeAttributeValue(attr2, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
    return _isValidAttribute(lcTag, lcName, value);
  };
  DOMPurify.addHook = function(entryPoint, hookFunction) {
    if (typeof hookFunction !== "function") return;
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    arrayPush(hooks[entryPoint], hookFunction);
  };
  DOMPurify.removeHook = function(entryPoint, hookFunction) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    if (hookFunction !== void 0) {
      const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
      return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
    }
    return arrayPop(hooks[entryPoint]);
  };
  DOMPurify.removeHooks = function(entryPoint) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    hooks[entryPoint] = [];
  };
  DOMPurify.removeAllHooks = function() {
    hooks = _createHooksMap();
  };
  return DOMPurify;
}
var purify_default = createDOMPurify();

// ../jupenut/jupenut/src/engine/paste/sanitize.ts
var FORBID_TAGS = [
  "img",
  "picture",
  "source",
  "svg",
  "math",
  "video",
  "audio",
  "track",
  "canvas",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "applet",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "option",
  "link",
  "meta",
  "base",
  "script",
  "noscript",
  "template",
  "title"
];
var FORBID_ATTR = ["src", "srcset", "background", "poster", "action", "formaction", "ping", "xlink:href", "lowsrc", "dynsrc"];
function cleanCss(css) {
  return css.replace(/@import[^;]*;?/gi, "").replace(/@font-face\s*{[^}]*}/gi, "").replace(/url\s*\([^)]*\)/gi, "none").replace(/expression\s*\(/gi, "blocked(").replace(/-moz-binding[^;]*;?/gi, "").replace(/behavior\s*:[^;]*;?/gi, "");
}
var SAFE_LINK = /^(?:https?:|mailto:)/i;
function countDroppedContent(doc) {
  return {
    images: doc.querySelectorAll("img, picture, svg, canvas, v\\:imagedata, v\\:shape").length,
    tables: doc.querySelectorAll("table").length,
    lists: doc.querySelectorAll("li").length,
    footnotes: doc.querySelectorAll('a[href^="#ftnt"], a[href^="#_ftn"], a[href^="#_edn"], [style*="mso-footnote"], [style*="mso-endnote"]').length,
    objects: doc.querySelectorAll("object, embed, iframe, video, audio").length
  };
}
function plural(n, one, many) {
  return `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;
}
function notesFor(counts) {
  const notes = [];
  if (counts.images) {
    notes.push({ code: "images", message: `${plural(counts.images, "image was", "images were")} left out. Pictures aren\u2019t checked, and leaving them out keeps everything on this device.` });
  }
  if (counts.objects) {
    notes.push({ code: "objects", message: `${plural(counts.objects, "embedded item was", "embedded items were")} left out.` });
  }
  if (counts.tables) {
    notes.push({ code: "tables", message: `${plural(counts.tables, "table was", "tables were")} turned into ordinary paragraphs, one per cell.` });
  }
  if (counts.lists) {
    notes.push({ code: "lists", message: `${plural(counts.lists, "list item keeps", "list items keep")} its text, but bullets and numbering didn\u2019t come through.` });
  }
  if (counts.footnotes) {
    notes.push({ code: "footnotes", message: "Footnotes or endnotes came through as ordinary text. Upload the Word file instead to keep them as notes." });
  }
  return notes;
}
function cleanPastedHtml(html2, win = window) {
  const parsed = new win.DOMParser().parseFromString(html2, "text/html");
  const notes = notesFor(countDroppedContent(parsed));
  const css = [...parsed.querySelectorAll("style")].map((style) => cleanCss(style.textContent ?? "")).join("\n");
  parsed.querySelectorAll("style").forEach((style) => style.remove());
  const purifier = purify_default(win);
  purifier.addHook("uponSanitizeAttribute", (_node, data) => {
    if (data.attrName === "style") data.attrValue = cleanCss(data.attrValue);
    if (data.attrName === "href" && !SAFE_LINK.test(data.attrValue.trim())) data.keepAttr = false;
  });
  const body = purifier.sanitize(parsed.body?.innerHTML ?? "", {
    FORBID_TAGS,
    FORBID_ATTR,
    ALLOW_DATA_ATTR: false,
    KEEP_CONTENT: true,
    ALLOW_UNKNOWN_PROTOCOLS: false
  });
  purifier.removeAllHooks();
  const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>${css.replace(/<\/style/gi, "")}</style></head><body>${body}</body></html>`;
  return { page, notes };
}

// ../jupenut/jupenut/src/engine/fonts.ts
var KNOWN = {
  timesnewroman: "Times New Roman",
  timesnewromanps: "Times New Roman",
  arial: "Arial",
  arialmt: "Arial",
  helvetica: "Helvetica",
  helveticaneue: "Helvetica Neue",
  georgia: "Georgia",
  garamond: "Garamond",
  ebgaramond: "EB Garamond",
  couriernew: "Courier New",
  couriernewps: "Courier New",
  courier: "Courier",
  calibri: "Calibri",
  cambria: "Cambria",
  palatino: "Palatino",
  palatinolinotype: "Palatino Linotype",
  bookantiqua: "Book Antiqua",
  baskerville: "Baskerville",
  librebaskerville: "Libre Baskerville",
  sfpro: "SF Pro",
  sfprotext: "SF Pro Text",
  sfui: "SF UI",
  verdana: "Verdana",
  trebuchetms: "Trebuchet MS",
  comicsansms: "Comic Sans MS",
  lora: "Lora",
  merriweather: "Merriweather",
  robotoslab: "Roboto Slab",
  roboto: "Roboto",
  opensans: "Open Sans"
};
var GENERIC = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "-apple-system", "ui-serif", "ui-sans-serif", "ui-monospace"]);
var STYLE_WORDS = /^(?:(bold|semibold|demibold|heavy|black)?(italic|oblique)?|(regular|roman|book|medium|light|thin))(mt|ps)?$/i;
function firstFamily(cssFamily) {
  for (const part of cssFamily.split(",")) {
    const name = part.trim().replace(/^["']|["']$/g, "").trim();
    if (name) return name;
  }
  return "";
}
function splitWords(name) {
  return name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim();
}
function normaliseFont(rawName) {
  const name = rawName.trim();
  if (!name || GENERIC.has(name.toLowerCase())) return { family: "", italic: false, bold: false };
  if (/\s/.test(name)) return { family: name, italic: false, bold: false };
  let base = name;
  let style = "";
  const dash = name.indexOf("-");
  if (dash > 0) {
    base = name.slice(0, dash);
    style = name.slice(dash + 1);
  }
  const styleMatch = style ? STYLE_WORDS.exec(style) : null;
  if (style && !styleMatch) {
    return { family: name, italic: false, bold: false };
  }
  base = base.replace(/(?:PSMT|PS|MT)$/, "");
  const known = KNOWN[base.toLowerCase()];
  const family = known ?? splitWords(base);
  const italic = Boolean(styleMatch?.[2]);
  const bold = Boolean(styleMatch?.[1]);
  return { family, italic, bold };
}

// ../jupenut/jupenut/src/engine/model.ts
function sameFormatting(a, b) {
  return a.italic === b.italic && a.bold === b.bold && a.underline === b.underline && a.strike === b.strike && a.position === b.position && a.font === b.font && a.sizePt === b.sizePt && a.link === b.link && Boolean(a.locked) === Boolean(b.locked) && Boolean(a.tracked) === Boolean(b.tracked);
}
function mergeRuns(runs) {
  const merged = [];
  for (const run of runs) {
    if (!run.text) continue;
    const last = merged[merged.length - 1];
    if (last && sameFormatting(last, run)) last.text += run.text;
    else merged.push({ ...run });
  }
  return merged;
}
function plainRun(text2, font = "", sizePt = null) {
  return { text: text2, italic: false, bold: false, underline: false, strike: false, position: "normal", font, sizePt, link: null };
}

// ../jupenut/jupenut/src/engine/paste/read.ts
var PARAGRAPH_TAGS = /* @__PURE__ */ new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "PRE", "DT", "DD", "CAPTION", "FIGCAPTION"]);
var BLOCK_SELECTOR = "p,div,h1,h2,h3,h4,h5,h6,li,ul,ol,dl,blockquote,table,pre,section,article,header,footer,aside,nav,figure,hr,address,main";
var INLINE_DISPLAYS = /* @__PURE__ */ new Set(["inline", "inline-block", "contents", "ruby", "inline-flex", "inline-grid"]);
var toPt = (px) => {
  const value = parseFloat(px);
  return Number.isFinite(value) ? Math.round(value * 0.75 * 10) / 10 : 0;
};
function* readRendered(doc, styleOf) {
  const body = doc.body;
  const paragraphs = [];
  let sawPostScriptFonts = false;
  const styleCache = /* @__PURE__ */ new WeakMap();
  const style = (el) => {
    let s = styleCache.get(el);
    if (!s) {
      s = styleOf(el);
      styleCache.set(el, s);
    }
    return s;
  };
  const blockCache = /* @__PURE__ */ new WeakMap();
  const blockOf = (el) => {
    const cached = blockCache.get(el);
    if (cached) return cached;
    let found = body;
    for (let node = el; node && node !== body; node = node.parentElement) {
      if (!INLINE_DISPLAYS.has(style(node).display)) {
        found = node;
        break;
      }
    }
    blockCache.set(el, found);
    return found;
  };
  const leafCache = /* @__PURE__ */ new WeakMap();
  const isLeafBlock = (block) => {
    if (block === body) return false;
    let leaf = leafCache.get(block);
    if (leaf === void 0) {
      leaf = PARAGRAPH_TAGS.has(block.tagName) || !block.querySelector(BLOCK_SELECTOR);
      leafCache.set(block, leaf);
    }
    return leaf;
  };
  const formatCache = /* @__PURE__ */ new WeakMap();
  const formatOf = (el) => {
    const cached = formatCache.get(el);
    if (cached) return cached;
    const s = style(el);
    const block = blockOf(el);
    let underline = false;
    let strike = false;
    let position = "normal";
    let link = null;
    for (let node = el; node; node = node.parentElement) {
      const ns = style(node);
      const decoration = ns.textDecorationLine || ns.textDecoration || "";
      if (decoration.includes("underline")) underline = true;
      if (decoration.includes("line-through")) strike = true;
      if (position === "normal") {
        if (ns.verticalAlign === "super" || node.tagName === "SUP") position = "super";
        else if (ns.verticalAlign === "sub" || node.tagName === "SUB") position = "sub";
      }
      if (!link && node.tagName === "A") link = node.getAttribute("href");
      if (node === block || node === body) break;
    }
    const rawFont = firstFamily(s.fontFamily);
    const font = normaliseFont(rawFont);
    if (font.family && font.family !== rawFont && /(?:PS|MT)(?:-|$)|-(?:Bold|Italic)/.test(rawFont)) sawPostScriptFonts = true;
    const italic = s.fontStyle === "italic" || s.fontStyle.startsWith("oblique") || font.italic;
    const bold = (parseInt(s.fontWeight, 10) || 400) >= 600 || s.fontWeight === "bold" || font.bold;
    const format = {
      text: "",
      italic,
      bold,
      underline,
      strike,
      position,
      font: font.family,
      sizePt: toPt(s.fontSize) || null,
      link
    };
    formatCache.set(el, format);
    return format;
  };
  const hiddenCache = /* @__PURE__ */ new WeakMap();
  const isHidden = (el) => {
    const cached = hiddenCache.get(el);
    if (cached !== void 0) return cached;
    const s = style(el);
    const hidden = s.display === "none" || s.visibility === "hidden" || s.visibility === "collapse";
    hiddenCache.set(el, hidden);
    return hidden;
  };
  let current = null;
  let nextId = 0;
  const paragraphProps = (block, leaf) => {
    const s = style(block);
    const align = (() => {
      const a = s.textAlign.replace(/^-(?:webkit|moz)-/, "");
      if (a === "center") return "center";
      if (a === "right") return "right";
      if (a === "end") return s.direction === "rtl" ? "left" : "right";
      if (a === "justify") return "justify";
      return "left";
    })();
    const fontPx = parseFloat(s.fontSize);
    const linePx = parseFloat(s.lineHeight);
    const lineSpacing = Number.isFinite(linePx) && fontPx > 0 ? Math.round(linePx / fontPx * 100) / 100 : null;
    return {
      align,
      indentFirstPt: toPt(s.textIndent),
      indentLeftPt: leaf ? toPt(s.marginLeft) + toPt(s.paddingLeft) : 0,
      spaceBeforePt: leaf ? toPt(s.marginTop) : 0,
      spaceAfterPt: leaf ? toPt(s.marginBottom) : 0,
      lineSpacing,
      ...leaf && (s.breakBefore === "page" || s.pageBreakBefore === "always") ? { pageBreakBefore: true } : {}
    };
  };
  const flush = () => {
    if (!current) return;
    const group = current;
    current = null;
    const leaf = isLeafBlock(group.block);
    const runs = collapseWhitespace(group.pieces);
    const tag = group.block.tagName;
    const headingMatch = leaf ? /^H([1-6])$/.exec(tag) : null;
    const listItem = leaf && (tag === "LI" || style(group.block).display === "list-item" || group.block.parentElement?.closest("li") != null);
    paragraphs.push({
      id: nextId++,
      kind: headingMatch ? "heading" : listItem ? "list-item" : "paragraph",
      headingLevel: headingMatch ? Number(headingMatch[1]) : null,
      ...paragraphProps(group.block, leaf),
      runs
    });
  };
  const blankParagraph = (block) => {
    paragraphs.push({ id: nextId++, kind: "paragraph", headingLevel: null, ...paragraphProps(block, false), runs: [] });
  };
  const addPiece = (block, piece) => {
    if (!current || current.block !== block) {
      flush();
      current = { block, pieces: [] };
    }
    current.pieces.push(piece);
  };
  const total = Math.max(1, body.getElementsByTagName("*").length);
  let done = 0;
  let sinceYield = 0;
  const stack = [];
  for (let child2 = body.lastChild; child2; child2 = child2.previousSibling) stack.push(child2);
  while (stack.length) {
    const node = stack.pop();
    if (node.nodeType === 3) {
      const parent = node.parentElement ?? body;
      const text2 = node.data;
      if (!text2) continue;
      const block = blockOf(parent);
      const ws = style(parent).whiteSpace || "normal";
      const format = formatOf(parent);
      if (ws === "pre-line") {
        text2.split("\n").forEach((part, i) => {
          if (i > 0) addPiece(block, { text: "\n", format, collapsible: false, isBreak: true });
          if (part) addPiece(block, { text: part, format, collapsible: true, isBreak: false });
        });
      } else {
        const collapsible = !(ws.startsWith("pre") || ws === "break-spaces");
        if (collapsible && !/[^ \t\n\r\f]/.test(text2) && (!current || current.block !== block)) continue;
        addPiece(block, { text: text2, format, collapsible, isBreak: false });
      }
      continue;
    }
    if (node.nodeType !== 1) continue;
    const el = node;
    done++;
    if (++sinceYield >= 250) {
      sinceYield = 0;
      yield { done, total };
    }
    if (isHidden(el)) continue;
    const tag = el.tagName;
    if (tag === "BR") {
      if (el.classList.contains("Apple-interchange-newline")) continue;
      const block = blockOf(el.parentElement ?? body);
      if (isLeafBlock(block)) {
        addPiece(block, { text: "\n", format: formatOf(el.parentElement ?? body), collapsible: false, isBreak: true });
      } else if (current && current.block === block && current.pieces.length) {
        flush();
      } else {
        flush();
        blankParagraph(block);
      }
      continue;
    }
    if (tag === "HR") {
      flush();
      paragraphs.push({ id: nextId++, kind: "rule", headingLevel: null, ...paragraphProps(el, true), runs: [] });
      continue;
    }
    for (let child2 = el.lastChild; child2; child2 = child2.previousSibling) stack.push(child2);
  }
  flush();
  yield { done: total, total };
  return { paragraphs, sawPostScriptFonts };
}
function collapseWhitespace(pieces) {
  const out = [];
  const emit = (ch, format) => {
    const last2 = out[out.length - 1];
    if (last2 && sameFormatting(last2, format)) last2.text += ch;
    else out.push({ ...format, text: ch });
  };
  let atLineStart = true;
  let pending = null;
  for (const piece of pieces) {
    if (piece.isBreak) {
      pending = null;
      emit("\n", piece.format);
      atLineStart = true;
      continue;
    }
    if (piece.collapsible) {
      const text2 = piece.text.replace(/[ \t\n\r\f]+/g, " ");
      for (const ch of text2) {
        if (ch === " ") {
          if (!atLineStart && !pending) pending = piece.format;
          continue;
        }
        if (pending) {
          emit(" ", pending);
          pending = null;
        }
        emit(ch, piece.format);
        atLineStart = false;
      }
    } else {
      for (const ch of piece.text) {
        if (pending) {
          emit(" ", pending);
          pending = null;
        }
        emit(ch === "\r" ? "\n" : ch, piece.format);
        atLineStart = ch === "\n";
      }
    }
  }
  const last = out[out.length - 1];
  if (last && last.text.endsWith("\n")) {
    last.text = last.text.slice(0, -1);
  }
  return mergeRuns(out);
}

// ../jupenut/jupenut/src/engine/paste/assemble.ts
function fromPlainText(text2) {
  const lines = text2.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n");
  const paragraphs = lines.map((line, id) => ({
    id,
    kind: "paragraph",
    headingLevel: null,
    align: "left",
    indentFirstPt: 0,
    indentLeftPt: 0,
    spaceBeforePt: null,
    spaceAfterPt: 0,
    lineSpacing: null,
    runs: line ? [plainRun(line)] : []
  }));
  return {
    source: "paste",
    sourceApp: "plain-text",
    paragraphs,
    reliable: reliabilityFor("plain-text", { appleMobile: false, sawPostScriptFonts: false }),
    notes: [
      {
        code: "plain-text",
        message: "Only plain text arrived, with no formatting. Punctuation and spacing can still be checked, but indents, fonts and alignment can\u2019t. Copying from the app again, or uploading the Word file, usually keeps the formatting."
      }
    ]
  };
}
function buildManuscript(sourceApp, read, cleanNotes, hints) {
  const reliable = reliabilityFor(sourceApp, { ...hints, sawPostScriptFonts: read.sawPostScriptFonts });
  const paragraphs = reliable.spaceBefore ? read.paragraphs : read.paragraphs.map((p) => ({ ...p, spaceBeforePt: null }));
  const notes = [...cleanNotes];
  if (!reliable.fontSize || !reliable.spaceBefore) {
    notes.push({
      code: "iphone-paste",
      message: "Text pasted on an iPhone or iPad doesn\u2019t bring its font sizes or the space above paragraphs accurately, so those two aren\u2019t checked, and the text is shown at a standard size. To check them as well, open the Word file instead."
    });
  }
  if (!paragraphs.some((p) => p.runs.length)) {
    notes.push({ code: "empty", message: "No text came through." });
  }
  return { source: "paste", sourceApp, paragraphs, reliable, notes };
}

// ../jupenut/jupenut/src/lib/paste-import.ts
var ImportCancelled = class extends Error {
  constructor() {
    super("The import was cancelled.");
    this.name = "ImportCancelled";
  }
};
var SLICE_MS = 12;
var nextTask = () => new Promise((resolve2) => {
  const channel = new MessageChannel();
  channel.port1.onmessage = () => resolve2();
  channel.port2.postMessage(null);
});
function loadSealedFrame(page) {
  return new Promise((resolve2, reject) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.title = "Pasted text, being read";
    frame.className = "sealed-frame";
    frame.addEventListener("load", () => resolve2(frame), { once: true });
    frame.addEventListener("error", () => reject(new Error("The pasted text could not be read.")), { once: true });
    frame.srcdoc = page;
    document.body.append(frame);
  });
}
async function importClipboard(content, onProgress = () => {
}, signal) {
  if (!content.html.trim()) return fromPlainText(content.text);
  const sourceApp = detectSource(content.html);
  const { page, notes } = cleanPastedHtml(content.html);
  const frame = await loadSealedFrame(page);
  try {
    const doc = frame.contentDocument;
    const win = frame.contentWindow;
    if (!doc || !win || !doc.body) throw new Error("The pasted text could not be read.");
    const reader = readRendered(doc, (el) => win.getComputedStyle(el));
    let result;
    let sliceStart = performance.now();
    for (; ; ) {
      if (signal?.aborted) throw new ImportCancelled();
      result = reader.next();
      if (result.done) break;
      if (performance.now() - sliceStart > SLICE_MS) {
        onProgress(result.value.done / result.value.total);
        await nextTask();
        sliceStart = performance.now();
      }
    }
    onProgress(1);
    const manuscript = buildManuscript(sourceApp, result.value, notes, {
      appleMobile: isAppleMobile(navigator.userAgent, navigator.maxTouchPoints || 0)
    });
    if (!manuscript.paragraphs.some((p) => p.runs.length) && content.text.trim()) return fromPlainText(content.text);
    return manuscript;
  } finally {
    frame.remove();
  }
}

// ../jupenut/jupenut/src/engine/docx/zip.ts
var SIG_LOCAL = 67324752;
var SIG_CENTRAL = 33639248;
var SIG_END = 101010256;
var SIG_DESCRIPTOR = 134695760;
var ZipError = class extends Error {
};
var crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 4294967295;
  for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
  return (crc ^ 4294967295) >>> 0;
}
async function pipeBytes(bytes, transform) {
  const stream = new Blob([bytes]).stream().pipeThrough(transform);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
var inflateRaw = (bytes) => pipeBytes(bytes, new DecompressionStream("deflate-raw"));
var asBytes = (input) => input instanceof Uint8Array ? input : new Uint8Array(input);
function readZip(input) {
  const bytes = asBytes(input);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  const lowest = Math.max(0, bytes.length - 22 - 65535);
  for (let i = bytes.length - 22; i >= lowest; i--) {
    if (view.getUint32(i, true) === SIG_END) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new ZipError("This file is not a DOCX file (no ZIP directory was found).");
  const count = view.getUint16(end + 10, true);
  const directoryOffset = view.getUint32(end + 16, true);
  const commentLength = view.getUint16(end + 20, true);
  if (count === 65535 || directoryOffset === 4294967295) {
    throw new ZipError("Very large ZIP64 files are not supported yet.");
  }
  const entries2 = [];
  let p = directoryOffset;
  for (let i = 0; i < count; i++) {
    if (p + 46 > bytes.length || view.getUint32(p, true) !== SIG_CENTRAL) {
      throw new ZipError("The ZIP directory inside this file is damaged.");
    }
    const flags2 = view.getUint16(p + 8, true);
    const method = view.getUint16(p + 10, true);
    const crc = view.getUint32(p + 16, true);
    const compressedSize = view.getUint32(p + 20, true);
    const size = view.getUint32(p + 24, true);
    const nameLength = view.getUint16(p + 28, true);
    const extraLength = view.getUint16(p + 30, true);
    const entryCommentLength = view.getUint16(p + 32, true);
    const localOffset = view.getUint32(p + 42, true);
    const recordLength = 46 + nameLength + extraLength + entryCommentLength;
    const nameBytes = bytes.subarray(p + 46, p + 46 + nameLength);
    const name = new TextDecoder().decode(nameBytes);
    if (flags2 & 1) throw new ZipError("This file is password-protected, so it cannot be opened.");
    if (compressedSize === 4294967295 || size === 4294967295 || localOffset === 4294967295) {
      throw new ZipError("Very large ZIP64 files are not supported yet.");
    }
    entries2.push({
      name,
      nameBytes,
      flags: flags2,
      method,
      crc,
      compressedSize,
      size,
      localOffset,
      central: bytes.subarray(p, p + recordLength),
      dataStart: 0,
      local: new Uint8Array(0)
    });
    p += recordLength;
  }
  for (const entry of entries2) {
    const at = entry.localOffset;
    if (at + 30 > bytes.length || view.getUint32(at, true) !== SIG_LOCAL) {
      throw new ZipError(`Part ${entry.name} inside this file is damaged.`);
    }
    const nameLength = view.getUint16(at + 26, true);
    const extraLength = view.getUint16(at + 28, true);
    entry.dataStart = at + 30 + nameLength + extraLength;
    let localEnd = entry.dataStart + entry.compressedSize;
    if (entry.flags & 8) {
      localEnd += localEnd + 4 <= bytes.length && view.getUint32(localEnd, true) === SIG_DESCRIPTOR ? 16 : 12;
    }
    if (localEnd > bytes.length) throw new ZipError(`Part ${entry.name} inside this file is cut short.`);
    entry.local = bytes.subarray(at, localEnd);
  }
  return { bytes, entries: entries2, comment: bytes.subarray(end + 22, end + 22 + commentLength) };
}
async function extract(zip, entry) {
  const data = zip.bytes.subarray(entry.dataStart, entry.dataStart + entry.compressedSize);
  let out;
  if (entry.method === 0) out = data.slice();
  else if (entry.method === 8) out = await inflateRaw(data);
  else throw new ZipError(`Part ${entry.name} uses a compression method this app can't read.`);
  if (out.length !== entry.size || crc32(out) !== entry.crc) {
    throw new ZipError(`Part ${entry.name} failed its integrity check.`);
  }
  return out;
}

// ../jupenut/jupenut/src/engine/docx/xml.ts
var XmlError = class extends Error {
};
var ENTITY = /&(#x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g;
var NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decodeEntities(text2) {
  if (!text2.includes("&")) return text2;
  return text2.replace(ENTITY, (_m, code) => {
    if (code[0] !== "#") return NAMED[code];
    const n = code[1] === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return String.fromCodePoint(n);
  });
}
function tagEnd(xml2, lt) {
  const gt = xml2.indexOf(">", lt);
  if (gt < 0) return -1;
  const body = xml2.slice(lt, gt);
  if (!body.includes('"') && !body.includes("'")) return gt;
  let quote = null;
  for (let i = lt + 1; i < xml2.length; i++) {
    const ch = xml2[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === ">") return i;
  }
  return -1;
}
var ATTR = /([^\s=/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
function parseAttributes(tagBody) {
  const attrs = {};
  for (const m of tagBody.matchAll(ATTR)) attrs[m[1]] = decodeEntities(m[2] ?? m[3] ?? "");
  return attrs;
}
function parseXml(xml2) {
  const root = { name: "#document", attrs: {}, children: [] };
  const stack = [root];
  let pos = 0;
  let sawRoot = false;
  for (; ; ) {
    const lt = xml2.indexOf("<", pos);
    if (lt < 0) break;
    if (xml2.startsWith("<?", lt)) {
      const end = xml2.indexOf("?>", lt);
      if (end < 0) throw new XmlError("An XML declaration never ends.");
      pos = end + 2;
      continue;
    }
    if (xml2.startsWith("<!--", lt)) {
      const end = xml2.indexOf("-->", lt);
      if (end < 0) throw new XmlError("A comment never ends.");
      pos = end + 3;
      continue;
    }
    if (xml2.startsWith("<![CDATA[", lt)) {
      const end = xml2.indexOf("]]>", lt);
      if (end < 0) throw new XmlError("A CDATA section never ends.");
      pos = end + 3;
      continue;
    }
    if (xml2.startsWith("<!", lt)) {
      const end = xml2.indexOf(">", lt);
      pos = end + 1;
      continue;
    }
    const gt = tagEnd(xml2, lt);
    if (gt < 0) throw new XmlError("The XML ends in the middle of a tag.");
    const body = xml2.slice(lt + 1, gt);
    pos = gt + 1;
    if (body[0] === "/") {
      const name = body.slice(1).trim();
      const open = stack.pop();
      if (!open || open.name !== name || stack.length === 0) throw new XmlError(`A closing tag </${name}> doesn\u2019t match the open element.`);
      continue;
    }
    const selfClosing = body.endsWith("/");
    const nameMatch = /^[^\s/>]+/.exec(body);
    if (!nameMatch) throw new XmlError("A tag has no name.");
    if (stack.length === 1) {
      if (sawRoot) throw new XmlError("The XML has more than one root element.");
      sawRoot = true;
    }
    const element = { name: nameMatch[0], attrs: parseAttributes(body.slice(nameMatch[0].length)), children: [] };
    stack[stack.length - 1].children.push(element);
    if (!selfClosing) stack.push(element);
  }
  if (stack.length !== 1) throw new XmlError(`The XML ends with <${stack[stack.length - 1].name}> still open.`);
  if (!sawRoot) throw new XmlError("The XML has no root element.");
  return root;
}
var local = (name) => name.slice(name.indexOf(":") + 1);
function child(el, localName) {
  return el?.children.find((c) => local(c.name) === localName);
}
function children(el, localName) {
  return el ? el.children.filter((c) => local(c.name) === localName) : [];
}
function attr(el, localName) {
  if (!el) return void 0;
  for (const [key, value] of Object.entries(el.attrs)) if (local(key) === localName) return value;
  return void 0;
}
function parseFragment(xml2) {
  return parseXml(xml2).children[0];
}

// ../jupenut/jupenut/src/engine/docx/scan.ts
var W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
var MC_NS = "http://schemas.openxmlformats.org/markup-compatibility/2006";
function findPrefixes(xml2) {
  let at = 0;
  for (; ; ) {
    at = xml2.indexOf("<", at);
    if (at < 0) break;
    if (xml2.startsWith("<?", at) || xml2.startsWith("<!", at)) {
      at++;
      continue;
    }
    break;
  }
  const rootEnd = at < 0 ? -1 : tagEnd(xml2, at);
  const rootTag = at < 0 || rootEnd < 0 ? "" : xml2.slice(at, rootEnd);
  const prefixes = { w: "w", mc: "mc" };
  for (const m of rootTag.matchAll(/xmlns:([\w.-]+)\s*=\s*["']([^"']*)["']/g)) {
    if (m[2] === W_NS) prefixes.w = m[1];
    if (m[2] === MC_NS) prefixes.mc = m[1];
  }
  return prefixes;
}
function attribute(tagBody, name) {
  const m = new RegExp(`\\s${name.replace(/[.:]/g, "\\$&")}\\s*=\\s*["']([^"']*)["']`).exec(tagBody);
  return m ? m[1] : null;
}
var SKIPPED_NOTE_TYPES = /* @__PURE__ */ new Set(["separator", "continuationSeparator", "continuationNotice"]);
function scanPart(xml2) {
  const { w, mc } = findPrefixes(xml2);
  const n = (s) => `${w}:${s}`;
  const names = {
    p: n("p"),
    r: n("r"),
    t: n("t"),
    pPr: n("pPr"),
    rPr: n("rPr"),
    tab: n("tab"),
    br: n("br"),
    cr: n("cr"),
    sym: n("sym"),
    noBreakHyphen: n("noBreakHyphen"),
    softHyphen: n("softHyphen"),
    ins: n("ins"),
    del: n("del"),
    moveFrom: n("moveFrom"),
    moveTo: n("moveTo"),
    fldChar: n("fldChar"),
    fldSimple: n("fldSimple"),
    txbxContent: n("txbxContent"),
    sectPr: n("sectPr"),
    tbl: n("tbl"),
    hyperlink: n("hyperlink"),
    footnote: n("footnote"),
    endnote: n("endnote"),
    commentRangeStart: n("commentRangeStart"),
    fallback: `${mc}:Fallback`
  };
  const paragraphs = [];
  const found = { tracked: 0, textBoxes: 0, fields: 0, comments: 0 };
  let paragraph = null;
  let skipName = null;
  let skipDepth = 0;
  let pPrDepth = 0;
  let trackedDepth = 0;
  let fldSimpleDepth = 0;
  let tableDepth = 0;
  const links = [];
  const fields = [];
  let runIndex = -1;
  let runFormat = "";
  let rPrStart = -1;
  let rPrDepth = 0;
  let noteId = null;
  const add = (segment) => {
    if (!paragraph) return;
    paragraph.segments.push({
      ...segment,
      offset: 0,
      run: runIndex,
      rPr: runFormat,
      tracked: trackedDepth > 0,
      field: fldSimpleDepth > 0 || fields.length > 0,
      link: links.length ? links[links.length - 1] : null
    });
  };
  const noText = { tagStart: -1, tagEnd: -1, rawStart: -1, rawEnd: -1, preserve: false };
  let pos = 0;
  for (; ; ) {
    const lt = xml2.indexOf("<", pos);
    if (lt < 0) break;
    if (xml2.startsWith("<?", lt)) {
      pos = xml2.indexOf("?>", lt) + 2;
      continue;
    }
    if (xml2.startsWith("<!--", lt)) {
      pos = xml2.indexOf("-->", lt) + 3;
      continue;
    }
    if (xml2.startsWith("<![CDATA[", lt)) {
      pos = xml2.indexOf("]]>", lt) + 3;
      continue;
    }
    const gt = tagEnd(xml2, lt);
    if (gt < 0) throw new Error("The document XML ends in the middle of a tag.");
    const body = xml2.slice(lt + 1, gt);
    const closing = body[0] === "/";
    const selfClosing = !closing && body.endsWith("/");
    const name = closing ? body.slice(1).trim() : /^[^\s/>]+/.exec(body)[0];
    pos = gt + 1;
    if (skipName) {
      if (name === skipName && !selfClosing) skipDepth += closing ? -1 : 1;
      if (skipDepth === 0) skipName = null;
      continue;
    }
    if (!closing && !selfClosing && (name === names.fallback || name === names.txbxContent)) {
      if (name === names.txbxContent) found.textBoxes++;
      skipName = name;
      skipDepth = 1;
      continue;
    }
    switch (name) {
      case names.footnote:
      case names.endnote:
        if (!closing && !selfClosing) {
          const type = attribute(body, `${w}:type`);
          if (type && SKIPPED_NOTE_TYPES.has(type)) {
            skipName = name;
            skipDepth = 1;
          } else noteId = attribute(body, `${w}:id`);
        } else if (closing) noteId = null;
        break;
      case names.tbl:
        if (!selfClosing) tableDepth += closing ? -1 : 1;
        break;
      case names.p:
        if (closing) {
          if (paragraph) {
            let offset = 0;
            for (const s of paragraph.segments) {
              s.offset = offset;
              offset += s.text.length;
            }
            paragraph.text = paragraph.segments.map((s) => s.text).join("");
            paragraph.end = gt + 1;
            paragraphs.push(paragraph);
          }
          paragraph = null;
          pPrDepth = 0;
        } else {
          paragraph = {
            index: paragraphs.length,
            start: lt,
            openEnd: gt + 1,
            end: gt + 1,
            selfClosing,
            pPr: null,
            sectionBreak: false,
            inTable: tableDepth > 0,
            noteId,
            segments: [],
            text: "",
            tracked: 0,
            comments: 0
          };
          if (selfClosing) {
            paragraphs.push(paragraph);
            paragraph = null;
          }
        }
        break;
      case names.pPr:
        if (!paragraph) break;
        if (selfClosing) {
          if (pPrDepth === 0) paragraph.pPr = { start: lt, end: gt + 1 };
        } else if (!closing) {
          if (pPrDepth === 0) paragraph.pPr = { start: lt, end: -1 };
          pPrDepth++;
        } else {
          pPrDepth--;
          if (pPrDepth === 0 && paragraph.pPr) paragraph.pPr.end = gt + 1;
        }
        break;
      case names.sectPr:
        if (paragraph && pPrDepth > 0 && !closing) paragraph.sectionBreak = true;
        break;
      case names.r:
        if (!closing) {
          runIndex++;
          runFormat = "";
        }
        break;
      case names.rPr:
        if (pPrDepth > 0) break;
        if (selfClosing) {
          if (rPrDepth === 0) runFormat = "";
        } else if (!closing) {
          if (rPrDepth === 0) rPrStart = lt;
          rPrDepth++;
        } else {
          rPrDepth--;
          if (rPrDepth === 0 && rPrStart >= 0) {
            runFormat = xml2.slice(rPrStart, gt + 1);
            rPrStart = -1;
          }
        }
        break;
      case names.t: {
        if (closing) break;
        if (selfClosing) {
          add({ kind: "text", text: "", tagStart: lt, tagEnd: gt, rawStart: gt, rawEnd: gt, preserve: false, elementStart: lt, elementEnd: gt + 1 });
          break;
        }
        const contentEnd = xml2.indexOf("<", gt + 1);
        if (contentEnd < 0) throw new Error("The document XML ends inside a text element.");
        add({
          kind: "text",
          text: decodeEntities(xml2.slice(gt + 1, contentEnd)),
          tagStart: lt,
          tagEnd: gt,
          rawStart: gt + 1,
          rawEnd: contentEnd,
          preserve: attribute(body, "xml:space") === "preserve",
          elementStart: lt,
          elementEnd: -1
        });
        pos = contentEnd;
        break;
      }
      case names.tab:
        if (pPrDepth === 0 && !closing) {
          const end = selfClosing ? gt + 1 : xml2.indexOf(">", xml2.indexOf(`</${names.tab}`, gt)) + 1;
          add({ kind: "tab", text: "	", ...noText, elementStart: lt, elementEnd: end });
          if (!selfClosing) pos = end;
        }
        break;
      case names.br:
        if (!closing) {
          const type = attribute(body, `${w}:type`);
          add({ kind: "break", text: type === "page" || type === "column" ? "\f" : "\n", ...noText, elementStart: lt, elementEnd: gt + 1 });
        }
        break;
      case names.cr:
        if (!closing) add({ kind: "break", text: "\n", ...noText, elementStart: lt, elementEnd: gt + 1 });
        break;
      case names.sym:
        if (!closing) add({ kind: "symbol", text: "\uFFFC", ...noText, elementStart: lt, elementEnd: gt + 1 });
        break;
      case names.noBreakHyphen:
        if (!closing) add({ kind: "hyphen", text: "\u2011", ...noText, elementStart: lt, elementEnd: gt + 1 });
        break;
      case names.softHyphen:
        if (!closing) add({ kind: "hyphen", text: "\xAD", ...noText, elementStart: lt, elementEnd: gt + 1 });
        break;
      case names.ins:
      case names.del:
      case names.moveFrom:
      case names.moveTo:
        if (!selfClosing) {
          trackedDepth += closing ? -1 : 1;
          if (!closing) {
            found.tracked++;
            if (paragraph) paragraph.tracked++;
          }
        }
        break;
      case names.fldSimple:
        if (!selfClosing) {
          fldSimpleDepth += closing ? -1 : 1;
          if (!closing) found.fields++;
        }
        break;
      case names.fldChar: {
        if (closing) break;
        const type = attribute(body, `${w}:fldCharType`);
        if (type === "begin") {
          fields.push("code");
          found.fields++;
        } else if (type === "separate" && fields.length) fields[fields.length - 1] = "result";
        else if (type === "end") fields.pop();
        break;
      }
      case names.hyperlink:
        if (!selfClosing) {
          if (closing) links.pop();
          else links.push(attribute(body, "r:id") ?? attribute(body, `${w}:anchor`) ?? "link");
        }
        break;
      case names.commentRangeStart:
        if (!closing) {
          found.comments++;
          if (paragraph) paragraph.comments++;
        }
        break;
      default:
        break;
    }
  }
  return { prefix: w, paragraphs, found };
}

// ../jupenut/jupenut/src/engine/docx/styles.ts
var twipsToPt = (v) => v === void 0 ? void 0 : Number(v) / 20;
function onOff(el) {
  if (!el) return void 0;
  const v = attr(el, "val");
  return v === void 0 || !/^(0|false|off)$/i.test(v);
}
var StyleSheet = class {
  styles = /* @__PURE__ */ new Map();
  defaultParagraphStyle = null;
  defaultCharacterStyle = null;
  docPPr;
  docRPr;
  themeFonts = {};
  pPrCache = /* @__PURE__ */ new Map();
  rPrCache = /* @__PURE__ */ new Map();
  runCache = /* @__PURE__ */ new Map();
  constructor(stylesXml, themeXml) {
    if (themeXml) {
      try {
        const theme = parseXml(themeXml);
        const scheme = find(theme, "fontScheme");
        const major = child(child(scheme, "majorFont"), "latin");
        const minor = child(child(scheme, "minorFont"), "latin");
        if (major) this.themeFonts.major = attr(major, "typeface") ?? "";
        if (minor) this.themeFonts.minor = attr(minor, "typeface") ?? "";
      } catch {
      }
    }
    if (!stylesXml) return;
    const root = parseXml(stylesXml).children[0];
    const defaults = child(root, "docDefaults");
    this.docPPr = child(child(defaults, "pPrDefault"), "pPr");
    this.docRPr = child(child(defaults, "rPrDefault"), "rPr");
    for (const el of children(root, "style")) {
      const id = attr(el, "styleId");
      if (!id) continue;
      const type = attr(el, "type") ?? "paragraph";
      const style = {
        id,
        type,
        name: (attr(child(el, "name"), "val") ?? id).toLowerCase(),
        basedOn: attr(child(el, "basedOn"), "val") ?? null,
        pPr: child(el, "pPr"),
        rPr: child(el, "rPr")
      };
      this.styles.set(id, style);
      if (/^(1|true|on)$/i.test(attr(el, "default") ?? "")) {
        if (type === "paragraph") this.defaultParagraphStyle = id;
        if (type === "character") this.defaultCharacterStyle = id;
      }
    }
  }
  /** The style and every style it's based on, from the root down. */
  chain(id) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (let s = id ? this.styles.get(id) : void 0; s && !seen.has(s.id); s = s.basedOn ? this.styles.get(s.basedOn) : void 0) {
      seen.add(s.id);
      out.unshift(s);
    }
    return out;
  }
  parse(cache, xml2) {
    if (!xml2) return void 0;
    let el = cache.get(xml2);
    if (el === void 0 && !cache.has(xml2)) {
      try {
        el = parseFragment(xml2);
      } catch {
        el = void 0;
      }
      cache.set(xml2, el);
    }
    return el;
  }
  /** The paragraph style a paragraph uses, from its <w:pPr> XML. */
  paragraphStyleOf(pPrXml) {
    const pPr = this.parse(this.pPrCache, pPrXml);
    return attr(child(pPr, "pStyle"), "val") ?? this.defaultParagraphStyle;
  }
  paragraphFormat(pPrXml) {
    const pPr = this.parse(this.pPrCache, pPrXml);
    const styleId = attr(child(pPr, "pStyle"), "val") ?? this.defaultParagraphStyle;
    const chain = this.chain(styleId);
    const layers = [this.docPPr, ...chain.map((s) => s.pPr), pPr];
    const f = {
      align: "left",
      firstLine: 0,
      left: 0,
      before: 0,
      after: 0,
      line: null,
      lineRule: "auto",
      pageBreakBefore: false,
      outline: null,
      list: false
    };
    for (const layer of layers) {
      if (!layer) continue;
      const jc = attr(child(layer, "jc"), "val");
      if (jc) f.align = jc === "both" || jc === "distribute" || jc === "thaiDistribute" ? "justify" : jc === "center" ? "center" : jc === "right" || jc === "end" ? "right" : "left";
      const ind = child(layer, "ind");
      if (ind) {
        const firstLine = twipsToPt(attr(ind, "firstLine"));
        const hanging = twipsToPt(attr(ind, "hanging"));
        if (hanging !== void 0) f.firstLine = -hanging;
        else if (firstLine !== void 0) f.firstLine = firstLine;
        const left = twipsToPt(attr(ind, "start") ?? attr(ind, "left"));
        if (left !== void 0) f.left = left;
      }
      const spacing = child(layer, "spacing");
      if (spacing) {
        const before = twipsToPt(attr(spacing, "before"));
        const after = twipsToPt(attr(spacing, "after"));
        if (before !== void 0) f.before = before;
        if (after !== void 0) f.after = after;
        if (onOff(attrAsFlag(spacing, "beforeAutospacing"))) f.before = 14;
        if (onOff(attrAsFlag(spacing, "afterAutospacing"))) f.after = 14;
        const line = attr(spacing, "line");
        if (line !== void 0) {
          f.line = Number(line);
          f.lineRule = attr(spacing, "lineRule") ?? "auto";
        }
      }
      const pb = onOff(child(layer, "pageBreakBefore"));
      if (pb !== void 0) f.pageBreakBefore = pb;
      const outline = attr(child(layer, "outlineLvl"), "val");
      if (outline !== void 0) f.outline = Number(outline);
      if (child(layer, "numPr")) f.list = true;
    }
    let headingLevel = f.outline !== null && f.outline < 9 ? f.outline + 1 : null;
    if (headingLevel === null) {
      for (const s of chain) {
        const m = /^heading\s*([1-9])$/.exec(s.name) ?? /^heading([1-9])$/i.exec(s.id);
        if (m) headingLevel = Number(m[1]);
        else if (s.name === "title") headingLevel = 1;
      }
    }
    const run = this.runFormat("", pPrXml);
    let lineSpacing = null;
    if (f.line !== null) {
      lineSpacing = f.lineRule === "auto" ? f.line / 240 : run.sizePt > 0 ? f.line / 20 / run.sizePt : null;
      if (lineSpacing !== null) lineSpacing = Math.round(lineSpacing * 100) / 100;
    }
    return {
      styleId,
      align: f.align,
      indentFirstPt: f.firstLine,
      indentLeftPt: f.left,
      spaceBeforePt: f.before,
      spaceAfterPt: f.after,
      lineSpacing,
      pageBreakBefore: f.pageBreakBefore,
      headingLevel,
      listItem: f.list
    };
  }
  runFormat(rPrXml, pPrXml) {
    const key = `${pPrXml}\0${rPrXml}`;
    const cached = this.runCache.get(key);
    if (cached) return cached;
    const rPr = this.parse(this.rPrCache, rPrXml);
    const paragraphStyle = this.paragraphStyleOf(pPrXml);
    const characterStyle = attr(child(rPr, "rStyle"), "val") ?? this.defaultCharacterStyle;
    const pChain = this.chain(paragraphStyle);
    const cChain = this.chain(characterStyle);
    const layers = [this.docRPr, ...pChain.map((s) => s.rPr), ...cChain.map((s) => s.rPr), rPr];
    let font = "";
    let size = 20;
    let underline = false;
    let position = "normal";
    for (const layer of layers) {
      if (!layer) continue;
      const fonts = child(layer, "rFonts");
      if (fonts) {
        const direct = attr(fonts, "ascii") ?? attr(fonts, "hAnsi");
        const theme = attr(fonts, "asciiTheme") ?? attr(fonts, "hAnsiTheme");
        if (theme) font = (theme.startsWith("major") ? this.themeFonts.major : this.themeFonts.minor) ?? font;
        else if (direct) font = direct;
      }
      const sz = attr(child(layer, "sz"), "val");
      if (sz) size = Number(sz);
      const u = child(layer, "u");
      if (u) underline = (attr(u, "val") ?? "single") !== "none";
      const va = attr(child(layer, "vertAlign"), "val");
      if (va) position = va === "superscript" ? "super" : va === "subscript" ? "sub" : "normal";
    }
    const toggle = (name) => {
      const resolve2 = (chain) => {
        let v;
        for (const s of chain) {
          const value = onOff(child(s.rPr, name));
          if (value !== void 0) v = value;
        }
        return v ?? false;
      };
      const direct = onOff(child(rPr, name));
      if (direct !== void 0) return direct;
      const base = onOff(child(this.docRPr, name)) ?? false;
      return base !== resolve2(pChain) !== resolve2(cChain);
    };
    const format = {
      font: font || this.themeFonts.minor || "Times New Roman",
      sizePt: size / 2,
      italic: toggle("i"),
      bold: toggle("b"),
      underline,
      strike: toggle("strike") || toggle("dstrike"),
      position
    };
    this.runCache.set(key, format);
    return format;
  }
  /** True when the run is hidden text (Word's "vanish"). */
  hidden(rPrXml) {
    return onOff(child(this.parse(this.rPrCache, rPrXml), "vanish")) ?? false;
  }
};
function attrAsFlag(el, name) {
  const v = attr(el, name);
  return v === void 0 ? void 0 : { name, attrs: { "w:val": v }, children: [] };
}
function find(el, localName) {
  if (local(el.name) === localName) return el;
  for (const c of el.children) {
    const hit = find(c, localName);
    if (hit) return hit;
  }
  return void 0;
}

// ../jupenut/jupenut/src/engine/docx/read.ts
var DocxError = class extends Error {
};
var TEXT_PARTS = [
  { path: "word/document.xml", part: "body" },
  { path: "word/footnotes.xml", part: "footnote" },
  { path: "word/endnotes.xml", part: "endnote" }
];
var decoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
function identify(bytes, name) {
  const lower = name.toLowerCase();
  const isZip = bytes[0] === 80 && bytes[1] === 75;
  const isOle = bytes[0] === 208 && bytes[1] === 207 && bytes[2] === 17 && bytes[3] === 224;
  if (isOle) {
    if (lower.endsWith(".doc")) {
      throw new DocxError("This is an older Word file (.doc). Open it in Word or Google Docs and save or download it as .docx, then open that here.");
    }
    throw new DocxError("This Word file is password-protected, so it can\u2019t be opened. In Word, choose File > Info > Protect Document > Encrypt with Password, clear the password, save, and try again.");
  }
  if (lower.endsWith(".pages")) {
    throw new DocxError("Pages files can\u2019t be opened directly. In Pages, choose Export To > Word, then open the .docx file here.");
  }
  if (lower.endsWith(".odt")) {
    throw new DocxError("OpenDocument files (.odt) can\u2019t be opened yet. In LibreOffice, choose File > Save As and pick Word (.docx), then open that here.");
  }
  if (!isZip) {
    throw new DocxError("This doesn\u2019t look like a Word file. Choose a .docx file, or copy and paste the text instead.");
  }
}
function sourceAppOf(appXml) {
  if (!appXml) return "unknown";
  const app = /<(?:\w+:)?Application>([^<]*)</.exec(appXml)?.[1] ?? "";
  if (/word/i.test(app)) return "word";
  if (/libreoffice|openoffice/i.test(app)) return "libreoffice";
  if (/google/i.test(app)) return "google-docs";
  return "unknown";
}
async function readText(zip, path) {
  const entry = zip.entries.find((e) => e.name === path);
  if (!entry) return null;
  return decoder.decode(await extract(zip, entry));
}
function plural2(n, one, many) {
  return `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;
}
async function pageLayout(zip, bodyXml) {
  const sections = [...bodyXml.matchAll(/<(?:\w+:)?pgMar\b[^>]*>/g)];
  const tag = sections.length ? sections[sections.length - 1][0] : null;
  const twips = (name) => {
    const m = tag && new RegExp(`(?:\\w+:)?${name}\\s*=\\s*["'](-?\\d+)["']`).exec(tag);
    return m ? Math.abs(Number(m[1])) / 20 : null;
  };
  const [top, bottom, left, right] = ["top", "bottom", "left", "right"].map(twips);
  const margins = top != null && bottom != null && left != null && right != null ? { top, bottom, left, right } : null;
  let pageNumbers = false;
  for (const entry of zip.entries) {
    if (!/^word\/(header|footer)\d*\.xml$/.test(entry.name)) continue;
    const xml2 = await readText(zip, entry.name);
    if (xml2 && /(?:instrText[^>]*>[^<]*|instr\s*=\s*["'][^"']*)\bPAGE\b/.test(xml2)) pageNumbers = true;
  }
  return { margins, pageNumbers };
}
async function openDocx(input, fileName) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  identify(bytes, fileName);
  let zip;
  try {
    zip = readZip(bytes);
  } catch (error) {
    throw new DocxError(error instanceof ZipError ? error.message : "This file is damaged and can\u2019t be opened.");
  }
  if (!zip.entries.some((e) => e.name === "word/document.xml")) {
    if (zip.entries.some((e) => e.name === "mimetype" || e.name === "content.xml")) {
      throw new DocxError("This looks like an OpenDocument file. In LibreOffice, choose File > Save As and pick Word (.docx), then open that here.");
    }
    if (zip.entries.some((e) => e.name.startsWith("Index/") || e.name === "index.xml")) {
      throw new DocxError("This looks like a Pages file. In Pages, choose Export To > Word, then open the .docx file here.");
    }
    throw new DocxError("This file has no Word document inside, so it can\u2019t be opened.");
  }
  const styles = new StyleSheet(await readText(zip, "word/styles.xml"), await readText(zip, "word/theme/theme1.xml"));
  const appXml = await readText(zip, "docProps/app.xml");
  const parts = [];
  for (const { path, part } of TEXT_PARTS) {
    const xml2 = await readText(zip, path);
    if (xml2 === null) continue;
    let scanned;
    try {
      scanned = scanPart(xml2);
    } catch (error) {
      throw new DocxError(`Part of this file (${path}) is damaged: ${error instanceof Error ? error.message : String(error)}`);
    }
    parts.push({ path, part, xml: xml2, scanned });
  }
  const paragraphs = [];
  const index = [];
  const noteNumbers = /* @__PURE__ */ new Map();
  parts.forEach((opened, partNumber) => {
    opened.scanned.paragraphs.forEach((sp, local2) => {
      const pPrXml = sp.pPr ? opened.xml.slice(sp.pPr.start, sp.pPr.end) : "";
      const format = styles.paragraphFormat(pPrXml);
      const runs = [];
      for (const segment of sp.segments) {
        const f = styles.runFormat(segment.rPr, pPrXml);
        runs.push({
          text: segment.text,
          italic: f.italic,
          bold: f.bold,
          underline: f.underline,
          strike: f.strike,
          position: f.position,
          font: f.font,
          sizePt: f.sizePt,
          link: segment.link,
          ...segment.tracked || segment.field || segment.kind === "symbol" ? { locked: true } : {},
          ...segment.tracked ? { tracked: true } : {}
        });
      }
      let noteNumber;
      if (opened.part !== "body" && sp.noteId) {
        const key = `${opened.part}:${sp.noteId}`;
        if (!noteNumbers.has(key)) noteNumbers.set(key, [...noteNumbers.keys()].filter((k) => k.startsWith(opened.part)).length + 1);
        noteNumber = noteNumbers.get(key);
      }
      const part = opened.part === "body" ? sp.inTable ? "table" : "body" : opened.part;
      const heading = format.headingLevel !== null && format.headingLevel <= 6 && opened.part === "body";
      paragraphs.push({
        id: paragraphs.length,
        kind: heading ? "heading" : format.listItem ? "list-item" : "paragraph",
        headingLevel: heading ? format.headingLevel : null,
        align: format.align,
        indentFirstPt: format.indentFirstPt,
        indentLeftPt: format.indentLeftPt,
        spaceBeforePt: format.spaceBeforePt,
        spaceAfterPt: format.spaceAfterPt,
        lineSpacing: format.lineSpacing,
        ...format.pageBreakBefore ? { pageBreakBefore: true } : {},
        ...part !== "body" ? { part } : {},
        ...noteNumber !== void 0 ? { noteNumber } : {},
        ...sp.sectionBreak ? { sectionBreak: true } : {},
        ...sp.tracked ? { tracked: sp.tracked } : {},
        ...sp.comments ? { comments: sp.comments } : {},
        runs: mergeRuns(runs)
      });
      index.push([partNumber, local2]);
    });
  });
  const notes = [];
  const found = parts.reduce(
    (sum, p) => ({
      tracked: sum.tracked + p.scanned.found.tracked,
      textBoxes: sum.textBoxes + p.scanned.found.textBoxes,
      comments: sum.comments + p.scanned.found.comments
    }),
    { tracked: 0, textBoxes: 0, comments: 0 }
  );
  if (found.tracked) {
    notes.push({ code: "tracked", message: `This file has ${plural2(found.tracked, "tracked change", "tracked changes")}. Text inside them is checked but never changed automatically. Accepting or rejecting them in Word first gives the cleanest result.` });
  }
  if (found.textBoxes) {
    notes.push({ code: "text-boxes", message: `${plural2(found.textBoxes, "text box isn\u2019t", "text boxes aren\u2019t")} checked, and stay exactly as they are.` });
  }
  if (found.comments) {
    notes.push({ code: "comments", message: `${plural2(found.comments, "comment stays", "comments stay")} in the file untouched.` });
  }
  if (zip.entries.some((e) => /^word\/(header|footer)\d*\.xml$/.test(e.name))) {
    notes.push({ code: "headers", message: "Headers and footers aren\u2019t checked, and stay exactly as they are." });
  }
  const page = await pageLayout(zip, parts.find((p) => p.part === "body")?.xml ?? "");
  const manuscript = {
    source: "docx",
    fileName,
    sourceApp: sourceAppOf(appXml),
    paragraphs,
    reliable: { fontSize: true, spaceBefore: true },
    notes,
    page
  };
  return { zip, parts, index, manuscript };
}

// book.js
var BREAK = /^[\s*#•·~_=⁂❦◆\-–—.]{1,15}$/;
var HEAD = /^(chapter|part|prologue|epilogue|interlude|foreword|preface|afterword|acknowledge?ments)\b/i;
var textOf = (b) => (b.r || []).map((r) => r[0]).join("");
var isBreak = (b) => b.t === "rule" || b.t === "p" && !b.h && BREAK.test(textOf(b)) && !/^[.…\s]+$/.test(textOf(b));
var wordsIn = (blocks) => blocks.reduce((n, b) => n + (textOf(b).match(/[\p{L}\p{N}][\p{L}\p{N}’'\-]*/gu) || []).length, 0);
function flags(run) {
  return (run.italic ? "i" : "") + (run.bold ? "b" : "") + (run.underline && !run.link ? "u" : "") + (run.strike ? "s" : "") + (run.position === "super" ? "^" : run.position === "sub" ? "_" : "");
}
function toBlocks(paragraphs) {
  const out = [];
  for (const p of paragraphs) {
    if (p.kind === "rule") {
      out.push({ t: "rule" });
      continue;
    }
    const runs = [];
    for (const r of p.runs) {
      const f = flags(r);
      const last = runs[runs.length - 1];
      if (last && last[1] === f) last[0] += r.text;
      else runs.push([r.text, f]);
    }
    let typedIndent = false;
    while (runs.length) {
      const lead = /^[\s\u00a0]+/.exec(runs[0][0]);
      if (!lead) break;
      if (/\t|[ \u00a0]{2,}/.test(lead[0])) typedIndent = true;
      runs[0][0] = runs[0][0].slice(lead[0].length);
      if (runs[0][0]) break;
      runs.shift();
    }
    if (!runs.some((r) => r[0].trim())) {
      out.push({ t: "blank" });
      continue;
    }
    const b = { t: "p", r: runs };
    if (p.align === "center" || p.align === "right") b.a = p.align;
    if (p.indentFirstPt > 2 || typedIndent) b.i = true;
    if (p.indentLeftPt > 6) b.l = Math.min(72, Math.round(p.indentLeftPt));
    if (p.kind === "heading") b.h = p.headingLevel || 1;
    out.push(b);
  }
  return trim(out);
}
function trim(blocks) {
  let a = 0, z = blocks.length;
  while (a < z && blocks[a].t === "blank") a++;
  while (z > a && blocks[z - 1].t === "blank") z--;
  return blocks.slice(a, z);
}
var allBold = (b) => b.r.every((r) => r[1].includes("b") || !r[0].trim());
function isChapterLine(b) {
  if (b.t !== "p") return false;
  const s = textOf(b).trim();
  if (!s || s.length > 90) return false;
  if (b.h && b.h <= 2) return true;
  if (!HEAD.test(s) || /[.,;”"]$/.test(s)) return false;
  return /^(chapter|part)\s+([\divxlc]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen|(twen|thir|for|fif|six|seven|eigh|nine)ty([\s-]\w+)?)\s*($|[:.\-–—])/i.test(s) || !/^(chapter|part)/i.test(s) && (s.split(/\s+/).length <= 1 || /^\w+\s*[:\-–—]/.test(s));
}
function looksLikeTitle(b) {
  if (!b || b.t !== "p" || isBreak(b)) return false;
  const s = textOf(b).trim();
  if (!s || s.length > 80) return false;
  if (b.h) return true;
  return (b.a === "center" || allBold(b)) && !/[,;:”"]$/.test(s);
}
var clean = (b) => textOf(b).replace(/\s+/g, " ").trim();
function takeTitle(blocks) {
  const first = blocks[0];
  if (!first || !(isChapterLine(first) || looksLikeTitle(first))) return { title: "", subtitle: "", blocks };
  let next = 1;
  while (blocks[next]?.t === "blank") next++;
  if (looksLikeTitle(blocks[next]) || blocks[next] && isChapterLine(blocks[next])) {
    return { title: clean(first), subtitle: clean(blocks[next]), blocks: trim(blocks.slice(next + 1)) };
  }
  return { title: clean(first), subtitle: "", blocks: trim(blocks.slice(1)) };
}
function splitChapters(blocks) {
  const starts = [];
  let lastHead = -9;
  blocks.forEach((b, i) => {
    if (b.t === "blank") {
      if (lastHead === i - 1) lastHead = i;
      return;
    }
    if (!isChapterLine(b)) return;
    if (lastHead !== i - 1) starts.push(i);
    lastHead = i;
  });
  if (starts.length < 2) return [blocks];
  if (starts[0] > 0) starts.unshift(0);
  return starts.map((s, n) => trim(blocks.slice(s, starts[n + 1]))).filter((c) => c.length);
}

// files.ts
var FileError = class extends Error {
};
async function openFile(file, progress = () => {
}) {
  if (file.size > 150 * 1024 * 1024) throw new FileError("That file is over 150 MB, which is too big to open here.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const name = file.name.toLowerCase();
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 1024));
  if (head.includes("%PDF-")) return openPdf(bytes, progress);
  if (/\.(mobi|azw3?|kfx|prc)$/.test(name)) throw new FileError("Kindle files can\u2019t be opened here. Use the Word or EPUB version instead.");
  if (name.endsWith(".txt") || name.endsWith(".md")) return openText(bytes);
  if (head.startsWith("PK") && (name.endsWith(".epub") || head.includes("application/epub+zip"))) return openEpub(bytes, progress);
  if (name.endsWith(".pdf") || name.endsWith(".epub")) throw new FileError("That file is damaged, or isn\u2019t what its name says. Try downloading it again.");
  let m;
  try {
    m = (await openDocx(bytes, file.name)).manuscript;
  } catch (e) {
    throw new FileError(/doesn’t look like a Word file/.test(e.message) ? "That type of file can\u2019t be opened here. Use Word (.docx), EPUB, PDF or plain text." : e.message);
  }
  const body = m.paragraphs.filter((p) => p.part !== "footnote" && p.part !== "endnote");
  const notes = [];
  if (body.length < m.paragraphs.length) notes.push("Footnotes were left out.");
  if (m.notes.some((n) => n.code === "tracked")) notes.push("This file has tracked changes. Accept or reject them in Word first for the cleanest text.");
  const blocks = toBlocks(body);
  return { kind: "docx", blocks, parts: splitChapters(blocks).map(takeTitle), notes };
}
async function openText(bytes) {
  let text2;
  try {
    text2 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    text2 = new TextDecoder("windows-1252").decode(bytes);
  }
  const blocks = toBlocks((await importClipboard({ html: "", text: text2 })).paragraphs);
  return { kind: "txt", blocks, parts: splitChapters(blocks).map(takeTitle), notes: ["Plain text files don\u2019t hold italics or other formatting."] };
}
var LOCKED = "This book is locked with copy protection, so it can\u2019t be opened here. Use the original file you made it from.";
function resolve(base, href) {
  const out = base.split("/").slice(0, -1);
  let path = href.split("#")[0].split("?")[0];
  try {
    path = decodeURIComponent(path);
  } catch {
  }
  for (const bit of path.split("/")) {
    if (bit === "..") out.pop();
    else if (bit && bit !== ".") out.push(bit);
  }
  return out.join("/");
}
var all = (root, tag) => [...root.getElementsByTagNameNS("*", tag)];
async function openEpub(bytes, progress) {
  let zip;
  try {
    zip = readZip(bytes);
  } catch {
    throw new FileError("This EPUB is damaged and can\u2019t be opened. Try downloading it again.");
  }
  const read = async (path) => {
    const e = zip.entries.find((x) => x.name === path) ?? zip.entries.find((x) => x.name.toLowerCase() === path.toLowerCase());
    return e ? new TextDecoder().decode(await extract(zip, e)) : null;
  };
  const xml2 = (s) => new DOMParser().parseFromString(s ?? "<x/>", "application/xml");
  const opfPath = all(xml2(await read("META-INF/container.xml")), "rootfile")[0]?.getAttribute("full-path");
  const opf = opfPath ? await read(opfPath) : null;
  if (!opfPath || !opf) throw new FileError("This EPUB is missing its contents, so it can\u2019t be opened.");
  const pack = xml2(opf);
  const items = new Map(all(pack, "item").map((i) => [i.getAttribute("id"), { path: resolve(opfPath, i.getAttribute("href") ?? ""), type: i.getAttribute("media-type") ?? "", props: i.getAttribute("properties") ?? "" }]));
  const spineEl = all(pack, "spine")[0];
  const spine = all(pack, "itemref").filter((r) => r.getAttribute("linear") !== "no").map((r) => items.get(r.getAttribute("idref"))).filter((i) => !!i);
  const scrambled = new Set(all(xml2(await read("META-INF/encryption.xml")), "CipherReference").map((c) => resolve("", c.getAttribute("URI") ?? "")));
  if (spine.some((i) => scrambled.has(i.path))) throw new FileError(LOCKED);
  const names = /* @__PURE__ */ new Map();
  const nav = [...items.values()].find((i) => i.props.split(" ").includes("nav"));
  const ncx = items.get(spineEl?.getAttribute("toc") ?? "") ?? [...items.values()].find((i) => i.type === "application/x-dtbncx+xml");
  const note = (path, label) => {
    const t = label.replace(/\s+/g, " ").trim();
    if (t && !names.has(path)) names.set(path, t);
  };
  if (nav) {
    const d = xml2(await read(nav.path));
    const toc = all(d, "nav").find((n) => /toc/.test(n.getAttribute("epub:type") ?? n.getAttribute("role") ?? "")) ?? all(d, "nav")[0];
    if (toc) for (const a of all(toc, "a")) note(resolve(nav.path, a.getAttribute("href") ?? ""), a.textContent ?? "");
  }
  if (!names.size && ncx) {
    for (const p of all(xml2(await read(ncx.path)), "navPoint")) note(resolve(ncx.path, all(p, "content")[0]?.getAttribute("src") ?? ""), all(p, "text")[0]?.textContent ?? "");
  }
  const css = /* @__PURE__ */ new Map();
  const parts = [];
  const everything = [];
  let pictures = false;
  for (const [n, item] of spine.entries()) {
    progress(n / spine.length);
    if (item === nav) continue;
    const src = await read(item.path);
    if (!src) continue;
    let doc = new DOMParser().parseFromString(src, "application/xhtml+xml");
    if (doc.getElementsByTagName("parsererror").length) doc = new DOMParser().parseFromString(src, "text/html");
    const body = all(doc, "body")[0];
    if (!body) continue;
    const type = [body, ...body.children].map((e) => e.getAttribute("epub:type") ?? "").join(" ");
    if (/\b(cover|titlepage|halftitlepage|copyright-page|toc|landmarks)\b/.test(type)) continue;
    let styles = "";
    for (const l of all(doc, "link")) {
      if (!/stylesheet/i.test(l.getAttribute("rel") ?? "")) continue;
      const path = resolve(item.path, l.getAttribute("href") ?? "");
      if (!css.has(path)) css.set(path, await read(path) ?? "");
      styles += css.get(path) + "\n";
    }
    for (const s of all(doc, "style")) styles += (s.textContent ?? "") + "\n";
    const page = document.implementation.createHTMLDocument("");
    const box = page.createElement("div");
    for (const c of [...body.childNodes]) box.append(page.importNode(c, true));
    if (box.querySelector("img,svg,image")) pictures = true;
    const style = page.createElement("style");
    style.textContent = styles;
    const m = await importClipboard({ html: style.outerHTML + box.innerHTML, text: "" });
    const blocks = toBlocks(m.paragraphs);
    if (!wordsIn(blocks)) continue;
    everything.push(...everything.length ? [{ t: "blank" }] : [], ...blocks);
    splitChapters(blocks).forEach((piece, i) => {
      const got = takeTitle(piece);
      if (!got.title && i === 0) {
        const label = names.get(item.path);
        if (!label && parts.length) {
          parts[parts.length - 1].blocks.push(...got.blocks);
          return;
        }
        got.title = label ?? "";
      }
      parts.push(got);
    });
  }
  if (!parts.length) throw new FileError("No text was found in this EPUB. It may be made of pictures of pages.");
  return { kind: "epub", parts, blocks: everything, notes: pictures ? ["Pictures were left out."] : [] };
}
var median = (a) => {
  const s = [...a].sort((p, q) => p - q);
  return s[s.length >> 1] ?? 0;
};
function usual(a) {
  const n = /* @__PURE__ */ new Map();
  for (const v of a) n.set(Math.round(v / 2), (n.get(Math.round(v / 2)) ?? 0) + 1);
  const top = [...n].sort((p, q) => q[1] - p[1] || p[0] - q[0])[0];
  return top ? top[0] * 2 : 0;
}
async function openPdf(bytes, progress) {
  const at = new URL("./pdf/", import.meta.url).href;
  let lib;
  try {
    lib = await import(
      /* @vite-ignore */
      at + "pdf.min.mjs"
    );
  } catch {
    throw new FileError("The PDF reader couldn\u2019t load. Connect to the internet and try again.");
  }
  lib.GlobalWorkerOptions.workerSrc = at + "pdf.worker.min.mjs";
  const task = lib.getDocument({ data: bytes, isEvalSupported: false, useWasm: false, disableFontFace: true, useSystemFonts: false, verbosity: 0 });
  let pdf;
  try {
    pdf = await task.promise;
  } catch (e) {
    await task.destroy().catch(() => {
    });
    if (e.name === "PasswordException") throw new FileError("This PDF is locked with a password. Save a copy without the password, then upload that.");
    throw new FileError("This PDF is damaged and can\u2019t be opened. Try downloading it again.");
  }
  try {
    const allowed = await pdf.getPermissions();
    if (allowed && ![...allowed].includes(lib.PermissionFlag.COPY)) throw new FileError("This PDF is locked against copying its text, so it can\u2019t be opened here. Use the original Word or EPUB file.");
    const pages = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const content = await page.getTextContent();
      await page.getOperatorList().catch(() => null);
      const style = /* @__PURE__ */ new Map();
      const styleOf = (id) => {
        if (!style.has(id)) {
          let f = null;
          try {
            f = page.commonObjs.has(id) ? page.commonObjs.get(id) : null;
          } catch {
          }
          const nm = f?.name ?? "";
          style.set(id, (f?.italic || /ital|obliq/i.test(nm) ? "i" : "") + (f?.bold || f?.black || /bold|black|heavy/i.test(nm) ? "b" : ""));
        }
        return style.get(id);
      };
      const rows = [];
      for (const it of content.items) {
        if (typeof it.str !== "string" || !it.str) continue;
        const [a, b, , , x, y] = it.transform;
        if (Math.abs(b) > Math.abs(a)) continue;
        const size = Math.hypot(a, b) || it.height;
        let row = rows[rows.length - 1];
        if (!row || Math.abs(row.y - y) > Math.max(row.size, size) * 0.45) row = rows.find((r) => Math.abs(r.y - y) < size * 0.3);
        if (!row) rows.push(row = { y, size, bits: [] });
        if (it.str.trim()) row.size = Math.max(row.size, size);
        row.bits.push({ x, w: it.width, s: it.str, f: styleOf(it.fontName), size });
      }
      const lines = [];
      for (const r of rows.sort((p, q) => q.y - p.y)) {
        r.bits.sort((p, q) => p.x - q.x);
        const runs = [];
        let edge = null;
        for (const bit of r.bits) {
          const last = runs[runs.length - 1];
          const space = edge !== null && bit.x - edge > bit.size * 0.16 && last && !/\s$/.test(last[0]) && !/^\s/.test(bit.s);
          const s = (space ? " " : "") + bit.s;
          if (last && (last[1] === bit.f || !s.trim())) last[0] += s;
          else runs.push([s, bit.f]);
          edge = bit.x + bit.w;
        }
        const solid = r.bits.filter((b) => b.s.trim());
        const text2 = runs.map((q) => q[0]).join("").trim();
        if (text2) lines.push({ x: solid[0].x, right: Math.max(...solid.map((b) => b.x + b.w)), y: r.y, size: r.size, runs, text: text2 });
      }
      pages.push({ lines, h: page.view[3] - page.view[1] });
      page.cleanup();
      progress(n / pdf.numPages);
    }
    const blocks = reflow(pages);
    if (wordsIn(blocks) < 5) throw new FileError("No text was found in this PDF. It\u2019s probably a scan, which is a picture of each page.");
    return { kind: "pdf", blocks, parts: splitChapters(blocks).map(takeTitle), notes: ["PDFs don\u2019t record where paragraphs begin, so this is worked out from the layout. Check it reads properly. A Word or EPUB file gives a better result."] };
  } finally {
    await task.destroy().catch(() => {
    });
  }
}
function reflow(pages) {
  const plain = (s) => s.replace(/\d+/g, "#").replace(/\s+/g, " ").toLowerCase();
  const seen = /* @__PURE__ */ new Map();
  const edges = (p) => [...new Set([p.lines[0], p.lines[1], p.lines[p.lines.length - 1]].filter((l) => !!l))];
  for (const p of pages) for (const l of edges(p)) seen.set(plain(l.text), (seen.get(plain(l.text)) ?? 0) + 1);
  const everyLine = pages.flatMap((p) => p.lines);
  const size = median(everyLine.map((l) => l.size));
  const kept = pages.map((p) => {
    const drop = /* @__PURE__ */ new Set();
    for (const l of edges(p)) {
      const first = l === p.lines[0], last = l === p.lines[p.lines.length - 1];
      const number = /^[-–—\s]*(page\s+)?(\d{1,4}|[ivxlc]{1,7})([-–—\s]*|\s+of\s+\d+)$/i.test(l.text) && (first || last);
      if (number || (seen.get(plain(l.text)) ?? 0) >= Math.max(3, pages.length * 0.25) && l.text.length < 90 && /[a-z#]/i.test(plain(l.text))) drop.add(l);
    }
    return p.lines.filter((l) => !drop.has(l));
  });
  const gaps = [];
  for (const ls of kept) for (let i = 1; i < ls.length; i++) {
    const g = ls[i - 1].y - ls[i].y;
    if (g > 0 && g < size * 4) gaps.push(g);
  }
  const gap = usual(gaps) || size * 1.3;
  const hyphened = new Set(everyLine.map((l) => l.text).join(" ").toLowerCase().match(/[\p{L}’']+-[\p{L}’']+/gu) ?? []);
  const marginOf = (ls) => {
    const bodyLines = ls.filter((l) => Math.abs(l.size - size) < size * 0.12);
    return {
      left: bodyLines.length > 3 ? usual(bodyLines.map((l) => l.x)) : Math.min(...ls.map((l) => l.x)),
      right: Math.max(...(bodyLines.length ? bodyLines : ls).map((l) => l.right))
    };
  };
  const insets = kept.flatMap((ls) => {
    if (!ls.length) return [];
    const { left } = marginOf(ls);
    return ls.map((l) => l.x - left).filter((x) => x > size * 0.6 && x < size * 5);
  });
  const usualIndent = insets.length > 5 ? usual(insets) : 0;
  const out = [];
  let cur = null, before = null, beforeRight = 0;
  const close = () => {
    if (cur) {
      delete cur.y;
      out.push(cur);
    }
    cur = null;
  };
  for (const ls of kept) {
    if (!ls.length) continue;
    const { left, right } = marginOf(ls);
    ls.forEach((l, i) => {
      const top = i === 0;
      const space = top || !before ? 0 : before.y - l.y;
      const inset = l.x - left, short = right - l.right;
      const centred = !(usualIndent && Math.abs(inset - usualIndent) < 2.5) && inset > size * 1.2 && short > size * 1.2 && Math.abs(inset - short) < Math.max(size * 1.4, (right - left) * 0.05);
      const big = l.size > size * 1.14;
      const indent = !centred && inset > size * 0.6;
      const endedShort = before ? beforeRight - before.right > (beforeRight - left) * 0.12 : false;
      const ended = before ? /[.!?…:”’"'*)—–-]$/.test(before.text) : true;
      const kind = big ? "big" : centred ? "centre" : "body";
      const fresh = !cur || cur.kind !== kind || kind === "centre" || kind === "body" && indent || space > gap * 1.45 || endedShort && ended || top && cur.kind !== "body";
      if (fresh && !(kind === "big" && cur?.kind === "big" && space < l.size * 1.9)) {
        close();
        if (!top && space > gap * 1.7 && out.length && !out[out.length - 1].h && kind === "body") out.push({ t: "blank" });
        cur = { t: "p", r: [], kind };
        if (centred) cur.a = "center";
        if (indent) cur.i = true;
        if (big) cur.h = l.size > size * 1.3 || /^(chapter|part|prologue|epilogue)\b/i.test(l.text) ? 1 : 2;
      }
      const runs = l.runs.map((r) => [r[0].replace(/\s+/g, " "), r[1]]);
      if (runs.length) {
        runs[0][0] = runs[0][0].replace(/^ /, "");
        runs[runs.length - 1][0] = runs[runs.length - 1][0].replace(/ $/, "");
      }
      const tail = cur.r[cur.r.length - 1];
      if (tail) {
        const a = /([\p{L}’']+)[-\u00ad]$/u.exec(tail[0]), b = /^[\p{Ll}][\p{L}’']*/u.exec(l.text);
        if (a && b) {
          if (/\u00ad$/.test(tail[0]) || !hyphened.has(`${a[1]}-${b[0]}`.toLowerCase())) tail[0] = tail[0].slice(0, -1);
        } else if (!(/\S[—–]$/.test(tail[0]) && /^[\p{L}“‘]/u.test(l.text)) && !/^[—–]\S/.test(l.text)) tail[0] += " ";
      }
      for (const r of runs) {
        const e = cur.r[cur.r.length - 1];
        if (e && e[1] === r[1]) e[0] += r[0];
        else if (r[0]) cur.r.push([...r]);
      }
      before = l;
      beforeRight = right;
    });
  }
  close();
  for (const b of out) {
    delete b.kind;
    (b.r ?? []).forEach((r, i) => {
      const next = b.r[i + 1];
      if (r[1] && next && /\s$/.test(r[0])) {
        r[0] = r[0].replace(/\s+$/, "");
        if (!/^\s/.test(next[0])) next[0] = ` ${next[0]}`;
      }
    });
    if (b.r) b.r = b.r.filter((r) => r[0]);
  }
  return out;
}
export {
  FileError,
  openFile,
  reflow
};
