function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { return function () { var Super = _getPrototypeOf(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (typeof call === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"], {
  /***/
  "./$$_lazy_route_resource lazy recursive":
  /*!******************************************************!*\
    !*** ./$$_lazy_route_resource lazy namespace object ***!
    \******************************************************/

  /*! no static exports found */

  /***/
  function $$_lazy_route_resourceLazyRecursive(module, exports) {
    function webpackEmptyAsyncContext(req) {
      // Here Promise.resolve().then() is used instead of new Promise() to prevent
      // uncaught exception popping up in devtools
      return Promise.resolve().then(function () {
        var e = new Error("Cannot find module '" + req + "'");
        e.code = 'MODULE_NOT_FOUND';
        throw e;
      });
    }

    webpackEmptyAsyncContext.keys = function () {
      return [];
    };

    webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
    module.exports = webpackEmptyAsyncContext;
    webpackEmptyAsyncContext.id = "./$$_lazy_route_resource lazy recursive";
    /***/
  },

  /***/
  "./node_modules/moment/locale sync recursive ^\\.\\/.*$":
  /*!**************************************************!*\
    !*** ./node_modules/moment/locale sync ^\.\/.*$ ***!
    \**************************************************/

  /*! no static exports found */

  /***/
  function node_modulesMomentLocaleSyncRecursive$(module, exports, __webpack_require__) {
    var map = {
      "./af": "./node_modules/moment/locale/af.js",
      "./af.js": "./node_modules/moment/locale/af.js",
      "./ar": "./node_modules/moment/locale/ar.js",
      "./ar-dz": "./node_modules/moment/locale/ar-dz.js",
      "./ar-dz.js": "./node_modules/moment/locale/ar-dz.js",
      "./ar-kw": "./node_modules/moment/locale/ar-kw.js",
      "./ar-kw.js": "./node_modules/moment/locale/ar-kw.js",
      "./ar-ly": "./node_modules/moment/locale/ar-ly.js",
      "./ar-ly.js": "./node_modules/moment/locale/ar-ly.js",
      "./ar-ma": "./node_modules/moment/locale/ar-ma.js",
      "./ar-ma.js": "./node_modules/moment/locale/ar-ma.js",
      "./ar-sa": "./node_modules/moment/locale/ar-sa.js",
      "./ar-sa.js": "./node_modules/moment/locale/ar-sa.js",
      "./ar-tn": "./node_modules/moment/locale/ar-tn.js",
      "./ar-tn.js": "./node_modules/moment/locale/ar-tn.js",
      "./ar.js": "./node_modules/moment/locale/ar.js",
      "./az": "./node_modules/moment/locale/az.js",
      "./az.js": "./node_modules/moment/locale/az.js",
      "./be": "./node_modules/moment/locale/be.js",
      "./be.js": "./node_modules/moment/locale/be.js",
      "./bg": "./node_modules/moment/locale/bg.js",
      "./bg.js": "./node_modules/moment/locale/bg.js",
      "./bm": "./node_modules/moment/locale/bm.js",
      "./bm.js": "./node_modules/moment/locale/bm.js",
      "./bn": "./node_modules/moment/locale/bn.js",
      "./bn.js": "./node_modules/moment/locale/bn.js",
      "./bo": "./node_modules/moment/locale/bo.js",
      "./bo.js": "./node_modules/moment/locale/bo.js",
      "./br": "./node_modules/moment/locale/br.js",
      "./br.js": "./node_modules/moment/locale/br.js",
      "./bs": "./node_modules/moment/locale/bs.js",
      "./bs.js": "./node_modules/moment/locale/bs.js",
      "./ca": "./node_modules/moment/locale/ca.js",
      "./ca.js": "./node_modules/moment/locale/ca.js",
      "./cs": "./node_modules/moment/locale/cs.js",
      "./cs.js": "./node_modules/moment/locale/cs.js",
      "./cv": "./node_modules/moment/locale/cv.js",
      "./cv.js": "./node_modules/moment/locale/cv.js",
      "./cy": "./node_modules/moment/locale/cy.js",
      "./cy.js": "./node_modules/moment/locale/cy.js",
      "./da": "./node_modules/moment/locale/da.js",
      "./da.js": "./node_modules/moment/locale/da.js",
      "./de": "./node_modules/moment/locale/de.js",
      "./de-at": "./node_modules/moment/locale/de-at.js",
      "./de-at.js": "./node_modules/moment/locale/de-at.js",
      "./de-ch": "./node_modules/moment/locale/de-ch.js",
      "./de-ch.js": "./node_modules/moment/locale/de-ch.js",
      "./de.js": "./node_modules/moment/locale/de.js",
      "./dv": "./node_modules/moment/locale/dv.js",
      "./dv.js": "./node_modules/moment/locale/dv.js",
      "./el": "./node_modules/moment/locale/el.js",
      "./el.js": "./node_modules/moment/locale/el.js",
      "./en-SG": "./node_modules/moment/locale/en-SG.js",
      "./en-SG.js": "./node_modules/moment/locale/en-SG.js",
      "./en-au": "./node_modules/moment/locale/en-au.js",
      "./en-au.js": "./node_modules/moment/locale/en-au.js",
      "./en-ca": "./node_modules/moment/locale/en-ca.js",
      "./en-ca.js": "./node_modules/moment/locale/en-ca.js",
      "./en-gb": "./node_modules/moment/locale/en-gb.js",
      "./en-gb.js": "./node_modules/moment/locale/en-gb.js",
      "./en-ie": "./node_modules/moment/locale/en-ie.js",
      "./en-ie.js": "./node_modules/moment/locale/en-ie.js",
      "./en-il": "./node_modules/moment/locale/en-il.js",
      "./en-il.js": "./node_modules/moment/locale/en-il.js",
      "./en-nz": "./node_modules/moment/locale/en-nz.js",
      "./en-nz.js": "./node_modules/moment/locale/en-nz.js",
      "./eo": "./node_modules/moment/locale/eo.js",
      "./eo.js": "./node_modules/moment/locale/eo.js",
      "./es": "./node_modules/moment/locale/es.js",
      "./es-do": "./node_modules/moment/locale/es-do.js",
      "./es-do.js": "./node_modules/moment/locale/es-do.js",
      "./es-us": "./node_modules/moment/locale/es-us.js",
      "./es-us.js": "./node_modules/moment/locale/es-us.js",
      "./es.js": "./node_modules/moment/locale/es.js",
      "./et": "./node_modules/moment/locale/et.js",
      "./et.js": "./node_modules/moment/locale/et.js",
      "./eu": "./node_modules/moment/locale/eu.js",
      "./eu.js": "./node_modules/moment/locale/eu.js",
      "./fa": "./node_modules/moment/locale/fa.js",
      "./fa.js": "./node_modules/moment/locale/fa.js",
      "./fi": "./node_modules/moment/locale/fi.js",
      "./fi.js": "./node_modules/moment/locale/fi.js",
      "./fo": "./node_modules/moment/locale/fo.js",
      "./fo.js": "./node_modules/moment/locale/fo.js",
      "./fr": "./node_modules/moment/locale/fr.js",
      "./fr-ca": "./node_modules/moment/locale/fr-ca.js",
      "./fr-ca.js": "./node_modules/moment/locale/fr-ca.js",
      "./fr-ch": "./node_modules/moment/locale/fr-ch.js",
      "./fr-ch.js": "./node_modules/moment/locale/fr-ch.js",
      "./fr.js": "./node_modules/moment/locale/fr.js",
      "./fy": "./node_modules/moment/locale/fy.js",
      "./fy.js": "./node_modules/moment/locale/fy.js",
      "./ga": "./node_modules/moment/locale/ga.js",
      "./ga.js": "./node_modules/moment/locale/ga.js",
      "./gd": "./node_modules/moment/locale/gd.js",
      "./gd.js": "./node_modules/moment/locale/gd.js",
      "./gl": "./node_modules/moment/locale/gl.js",
      "./gl.js": "./node_modules/moment/locale/gl.js",
      "./gom-latn": "./node_modules/moment/locale/gom-latn.js",
      "./gom-latn.js": "./node_modules/moment/locale/gom-latn.js",
      "./gu": "./node_modules/moment/locale/gu.js",
      "./gu.js": "./node_modules/moment/locale/gu.js",
      "./he": "./node_modules/moment/locale/he.js",
      "./he.js": "./node_modules/moment/locale/he.js",
      "./hi": "./node_modules/moment/locale/hi.js",
      "./hi.js": "./node_modules/moment/locale/hi.js",
      "./hr": "./node_modules/moment/locale/hr.js",
      "./hr.js": "./node_modules/moment/locale/hr.js",
      "./hu": "./node_modules/moment/locale/hu.js",
      "./hu.js": "./node_modules/moment/locale/hu.js",
      "./hy-am": "./node_modules/moment/locale/hy-am.js",
      "./hy-am.js": "./node_modules/moment/locale/hy-am.js",
      "./id": "./node_modules/moment/locale/id.js",
      "./id.js": "./node_modules/moment/locale/id.js",
      "./is": "./node_modules/moment/locale/is.js",
      "./is.js": "./node_modules/moment/locale/is.js",
      "./it": "./node_modules/moment/locale/it.js",
      "./it-ch": "./node_modules/moment/locale/it-ch.js",
      "./it-ch.js": "./node_modules/moment/locale/it-ch.js",
      "./it.js": "./node_modules/moment/locale/it.js",
      "./ja": "./node_modules/moment/locale/ja.js",
      "./ja.js": "./node_modules/moment/locale/ja.js",
      "./jv": "./node_modules/moment/locale/jv.js",
      "./jv.js": "./node_modules/moment/locale/jv.js",
      "./ka": "./node_modules/moment/locale/ka.js",
      "./ka.js": "./node_modules/moment/locale/ka.js",
      "./kk": "./node_modules/moment/locale/kk.js",
      "./kk.js": "./node_modules/moment/locale/kk.js",
      "./km": "./node_modules/moment/locale/km.js",
      "./km.js": "./node_modules/moment/locale/km.js",
      "./kn": "./node_modules/moment/locale/kn.js",
      "./kn.js": "./node_modules/moment/locale/kn.js",
      "./ko": "./node_modules/moment/locale/ko.js",
      "./ko.js": "./node_modules/moment/locale/ko.js",
      "./ku": "./node_modules/moment/locale/ku.js",
      "./ku.js": "./node_modules/moment/locale/ku.js",
      "./ky": "./node_modules/moment/locale/ky.js",
      "./ky.js": "./node_modules/moment/locale/ky.js",
      "./lb": "./node_modules/moment/locale/lb.js",
      "./lb.js": "./node_modules/moment/locale/lb.js",
      "./lo": "./node_modules/moment/locale/lo.js",
      "./lo.js": "./node_modules/moment/locale/lo.js",
      "./lt": "./node_modules/moment/locale/lt.js",
      "./lt.js": "./node_modules/moment/locale/lt.js",
      "./lv": "./node_modules/moment/locale/lv.js",
      "./lv.js": "./node_modules/moment/locale/lv.js",
      "./me": "./node_modules/moment/locale/me.js",
      "./me.js": "./node_modules/moment/locale/me.js",
      "./mi": "./node_modules/moment/locale/mi.js",
      "./mi.js": "./node_modules/moment/locale/mi.js",
      "./mk": "./node_modules/moment/locale/mk.js",
      "./mk.js": "./node_modules/moment/locale/mk.js",
      "./ml": "./node_modules/moment/locale/ml.js",
      "./ml.js": "./node_modules/moment/locale/ml.js",
      "./mn": "./node_modules/moment/locale/mn.js",
      "./mn.js": "./node_modules/moment/locale/mn.js",
      "./mr": "./node_modules/moment/locale/mr.js",
      "./mr.js": "./node_modules/moment/locale/mr.js",
      "./ms": "./node_modules/moment/locale/ms.js",
      "./ms-my": "./node_modules/moment/locale/ms-my.js",
      "./ms-my.js": "./node_modules/moment/locale/ms-my.js",
      "./ms.js": "./node_modules/moment/locale/ms.js",
      "./mt": "./node_modules/moment/locale/mt.js",
      "./mt.js": "./node_modules/moment/locale/mt.js",
      "./my": "./node_modules/moment/locale/my.js",
      "./my.js": "./node_modules/moment/locale/my.js",
      "./nb": "./node_modules/moment/locale/nb.js",
      "./nb.js": "./node_modules/moment/locale/nb.js",
      "./ne": "./node_modules/moment/locale/ne.js",
      "./ne.js": "./node_modules/moment/locale/ne.js",
      "./nl": "./node_modules/moment/locale/nl.js",
      "./nl-be": "./node_modules/moment/locale/nl-be.js",
      "./nl-be.js": "./node_modules/moment/locale/nl-be.js",
      "./nl.js": "./node_modules/moment/locale/nl.js",
      "./nn": "./node_modules/moment/locale/nn.js",
      "./nn.js": "./node_modules/moment/locale/nn.js",
      "./pa-in": "./node_modules/moment/locale/pa-in.js",
      "./pa-in.js": "./node_modules/moment/locale/pa-in.js",
      "./pl": "./node_modules/moment/locale/pl.js",
      "./pl.js": "./node_modules/moment/locale/pl.js",
      "./pt": "./node_modules/moment/locale/pt.js",
      "./pt-br": "./node_modules/moment/locale/pt-br.js",
      "./pt-br.js": "./node_modules/moment/locale/pt-br.js",
      "./pt.js": "./node_modules/moment/locale/pt.js",
      "./ro": "./node_modules/moment/locale/ro.js",
      "./ro.js": "./node_modules/moment/locale/ro.js",
      "./ru": "./node_modules/moment/locale/ru.js",
      "./ru.js": "./node_modules/moment/locale/ru.js",
      "./sd": "./node_modules/moment/locale/sd.js",
      "./sd.js": "./node_modules/moment/locale/sd.js",
      "./se": "./node_modules/moment/locale/se.js",
      "./se.js": "./node_modules/moment/locale/se.js",
      "./si": "./node_modules/moment/locale/si.js",
      "./si.js": "./node_modules/moment/locale/si.js",
      "./sk": "./node_modules/moment/locale/sk.js",
      "./sk.js": "./node_modules/moment/locale/sk.js",
      "./sl": "./node_modules/moment/locale/sl.js",
      "./sl.js": "./node_modules/moment/locale/sl.js",
      "./sq": "./node_modules/moment/locale/sq.js",
      "./sq.js": "./node_modules/moment/locale/sq.js",
      "./sr": "./node_modules/moment/locale/sr.js",
      "./sr-cyrl": "./node_modules/moment/locale/sr-cyrl.js",
      "./sr-cyrl.js": "./node_modules/moment/locale/sr-cyrl.js",
      "./sr.js": "./node_modules/moment/locale/sr.js",
      "./ss": "./node_modules/moment/locale/ss.js",
      "./ss.js": "./node_modules/moment/locale/ss.js",
      "./sv": "./node_modules/moment/locale/sv.js",
      "./sv.js": "./node_modules/moment/locale/sv.js",
      "./sw": "./node_modules/moment/locale/sw.js",
      "./sw.js": "./node_modules/moment/locale/sw.js",
      "./ta": "./node_modules/moment/locale/ta.js",
      "./ta.js": "./node_modules/moment/locale/ta.js",
      "./te": "./node_modules/moment/locale/te.js",
      "./te.js": "./node_modules/moment/locale/te.js",
      "./tet": "./node_modules/moment/locale/tet.js",
      "./tet.js": "./node_modules/moment/locale/tet.js",
      "./tg": "./node_modules/moment/locale/tg.js",
      "./tg.js": "./node_modules/moment/locale/tg.js",
      "./th": "./node_modules/moment/locale/th.js",
      "./th.js": "./node_modules/moment/locale/th.js",
      "./tl-ph": "./node_modules/moment/locale/tl-ph.js",
      "./tl-ph.js": "./node_modules/moment/locale/tl-ph.js",
      "./tlh": "./node_modules/moment/locale/tlh.js",
      "./tlh.js": "./node_modules/moment/locale/tlh.js",
      "./tr": "./node_modules/moment/locale/tr.js",
      "./tr.js": "./node_modules/moment/locale/tr.js",
      "./tzl": "./node_modules/moment/locale/tzl.js",
      "./tzl.js": "./node_modules/moment/locale/tzl.js",
      "./tzm": "./node_modules/moment/locale/tzm.js",
      "./tzm-latn": "./node_modules/moment/locale/tzm-latn.js",
      "./tzm-latn.js": "./node_modules/moment/locale/tzm-latn.js",
      "./tzm.js": "./node_modules/moment/locale/tzm.js",
      "./ug-cn": "./node_modules/moment/locale/ug-cn.js",
      "./ug-cn.js": "./node_modules/moment/locale/ug-cn.js",
      "./uk": "./node_modules/moment/locale/uk.js",
      "./uk.js": "./node_modules/moment/locale/uk.js",
      "./ur": "./node_modules/moment/locale/ur.js",
      "./ur.js": "./node_modules/moment/locale/ur.js",
      "./uz": "./node_modules/moment/locale/uz.js",
      "./uz-latn": "./node_modules/moment/locale/uz-latn.js",
      "./uz-latn.js": "./node_modules/moment/locale/uz-latn.js",
      "./uz.js": "./node_modules/moment/locale/uz.js",
      "./vi": "./node_modules/moment/locale/vi.js",
      "./vi.js": "./node_modules/moment/locale/vi.js",
      "./x-pseudo": "./node_modules/moment/locale/x-pseudo.js",
      "./x-pseudo.js": "./node_modules/moment/locale/x-pseudo.js",
      "./yo": "./node_modules/moment/locale/yo.js",
      "./yo.js": "./node_modules/moment/locale/yo.js",
      "./zh-cn": "./node_modules/moment/locale/zh-cn.js",
      "./zh-cn.js": "./node_modules/moment/locale/zh-cn.js",
      "./zh-hk": "./node_modules/moment/locale/zh-hk.js",
      "./zh-hk.js": "./node_modules/moment/locale/zh-hk.js",
      "./zh-tw": "./node_modules/moment/locale/zh-tw.js",
      "./zh-tw.js": "./node_modules/moment/locale/zh-tw.js"
    };

    function webpackContext(req) {
      var id = webpackContextResolve(req);
      return __webpack_require__(id);
    }

    function webpackContextResolve(req) {
      if (!__webpack_require__.o(map, req)) {
        var e = new Error("Cannot find module '" + req + "'");
        e.code = 'MODULE_NOT_FOUND';
        throw e;
      }

      return map[req];
    }

    webpackContext.keys = function webpackContextKeys() {
      return Object.keys(map);
    };

    webpackContext.resolve = webpackContextResolve;
    module.exports = webpackContext;
    webpackContext.id = "./node_modules/moment/locale sync recursive ^\\.\\/.*$";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/header/header.component.html":
  /*!************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/header/header.component.html ***!
    \************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreComponentsHeaderHeaderComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<nav class=\"navbar fixed-top navbar-expand-lg navbar-dark bg-dark fixed-top\">\n  <div class=\"container\">\n    <a [routerLink]=\"'/'\" class=\"navbar-brand\">\n      <img alt=\"stk-icon\" height=\"40\" src=\"assets/stk-icon.png\">\n    </a>\n    <button aria-controls=\"navbarResponsive\" aria-expanded=\"false\" aria-label=\"Toggle navigation\"\n            class=\"navbar-toggler navbar-toggler-right\" data-target=\"#navbarResponsive\" data-toggle=\"collapse\"\n            type=\"button\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"collapse navbar-collapse\" id=\"navbarResponsive\">\n      <ul class=\"navbar-nav ml-auto\">\n        <li class=\"nav-item\">\n          <a [routerLink]=\"'/about'\" class=\"nav-link mb-0 h5\" routerLinkActive=\"active\">O portálu</a>\n        </li>\n        <li class=\"nav-item\">\n          <a [routerLink]=\"'/stations'\" class=\"nav-link mb-0 h5\" routerLinkActive=\"active\">Stanice</a>\n        </li>\n        <li class=\"nav-item\">\n          <a [routerLink]=\"'/statistics'\" class=\"nav-link mb-0 h5\" routerLinkActive=\"active\">Statistiky</a>\n        </li>\n        <li class=\"nav-item\">\n          <a [routerLink]=\"'/suspicious'\" class=\"nav-link mb-0 h5\" routerLinkActive=\"active\">Anomálie</a>\n        </li>\n      </ul>\n    </div>\n  </div>\n</nav>\n\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/layout/layout.component.html":
  /*!************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/layout/layout.component.html ***!
    \************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreComponentsLayoutLayoutComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<app-header></app-header>\n\n<div class=\"content\" id=\"content\">\n  <router-outlet></router-outlet>\n</div>\n\n<footer>\n  <p id=\"footer_text\">Portál byl vypracován v rámci bakalářské práce na <a href=\"https://fit.cvut.cz/cs\">Fakultě informačních technologií ČVUT</a>\n    ve spolupráci s <a href=\"https://opendatalab.cz/\">OpenDataLabem</a> © 2020</p>\n</footer>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/about/about.component.html":
  /*!*****************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/about/about.component.html ***!
    \*****************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesAboutAboutComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"container\">\n\n  <h1 class=\"my-4\">O portálu</h1>\n  <p id=\"uvod\" class=\"my-4\">Portál obsahuje výsledky analýzy <a\n    href=\"https://data.gov.cz/datov%C3%A1-sada?iri=https%3A%2F%2Fdata.gov.cz%2Fzdroj%2Fdatov%C3%A9-sady%2Fhttps---un7pp4qfr5.execute-api.eu-west-1.amazonaws.com-prod-package_show-id-stk_md_2018\">dat</a>\n    a další informace o stanicích technické kontroly a byl vypracován v rámci bakalářské práce na Fakultě informačních\n    technologií ČVUT v roce 2020.\n    Účelem tohoto portálu je nejen popisovat stanice a statistiky kontrol a takže upozorňovat na\n    podezřelé chování na stanicích.</p>\n  <br>\n  <div id=\"info\">\n    <p><a\n      href=\"https://data.gov.cz/datov%C3%A1-sada?iri=https%3A%2F%2Fdata.gov.cz%2Fzdroj%2Fdatov%C3%A9-sady%2Fhttps---un7pp4qfr5.execute-api.eu-west-1.amazonaws.com-prod-package_show-id-stk_md_2018\">Dataset</a>,\n      který je středem pozornosti tohoto portálu, je úplný seznam jednotlivých kontrol\n      na stanicích technické kontroly v roce 2018.\n      Je evidován v národním katalogu otevřených dat a byl získán od ministerstva dopravy\n      podle zákona o svobodném přístupu k informacím č. 106/1999 Sb.\n    <p>\n\n    <p>Datová sada je ke stažení ve formátu XML a obsahuje 3 728 369 záznamů o jednotlivých prohlídkách\n      na stanicích technické kontroly v celé České republice a zahrnuje jak údaje o výsledcích kontroly,\n      tak i údaje o vozidle samotném:</p>\n  </div>\n  <img id=\"stk_icon\" src=\"assets/stk-sme.png\" alt=\"stk_icon\">\n  <img id=\"xml\" src=\"assets/xml.png\" alt=\"xml\">\n  <div id=\"section1\">\n    <h3>Sekce <a [routerLink]=\"'/stations'\"><i>Stanice</i></a></h3>\n    <p>Tato sekce obsahuje seznam stanic technické kontroly, ve kterém se lze vyhledávat pomocí zadání dotazu do\n      políčka \"Hledat\". Stanice jsou seřazené podle ceny kontroly. Kliknutím na ID jednotlivé stanice budete\n      přesměrováni na stránku věnovanou příslušné stanice. Na ní uvidíte podrobnější informace o stanice a\n      statistiky kontrol v roce 2018.</p>\n  </div>\n\n  <div id=\"section2\">\n    <h3>Sekce <a [routerLink]=\"'/statistics'\"><i>Statistiky</i></a></h3>\n    <p>Tato sekce obsahuje grafy, znazorňující hromadné statistiky kontrol na stanicích\n      technické kontroly v roce 2018.</p>\n  </div>\n\n  <div id=\"section3\">\n    <h3>Sekce <a [routerLink]=\"'/suspicious'\"><i>Anomálie</i></a></h3>\n    <p>Tato sekce obsahuje grafy a další informace o příznaky podezřelého chování na stanicích technické kontroly,\n      které byly odhalené v rámci analýzy datasetu STK2018.</p>\n  </div>\n\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/home/home.component.html":
  /*!***************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/home/home.component.html ***!
    \***************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesHomeHomeComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"container\">\n\n  <h1 class=\"my-4\">STK portál</h1>\n  <p class=\"my-4\">Vítejte v portálu výsledků analýzy <a\n    href=\"https://data.gov.cz/datov%C3%A1-sada?iri=https%3A%2F%2Fdata.gov.cz%2Fzdroj%2Fdatov%C3%A9-sady%2Fhttps---un7pp4qfr5.execute-api.eu-west-1.amazonaws.com-prod-package_show-id-stk_md_2018\">dat</a>\n    a dalších informací o stanicích technické kontroly!</p>\n  <br>\n  <img id=\"stk_icon\" src=\"assets/map.png\" alt=\"stk_icon\">\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/single-station/single-station.component.html":
  /*!***********************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/single-station/single-station.component.html ***!
    \***********************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesSingleStationSingleStationComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n  <meta charset=\"UTF-8\">\r\n  <title>Stanice</title>\r\n</head>\r\n<body>\r\n<div *ngIf=\"station\" id=\"info\">\r\n  <h1><b>{{station.operator}}</b>\r\n  </h1>\r\n  <div id=\"card\">\r\n    <table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n      <tr>\r\n        <td><b>ID</b></td>\r\n        <td>{{station.stationId.toString().length == 3 ? station.stationId * 10 : station.stationId}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td><b>Město</b></td>\r\n        <td>{{station.city}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td><b>Adresa</b></td>\r\n        <td>{{station.street + \" PSČ: \" + station.postalCode}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td><b>Telefonní číslo</b></td>\r\n        <td>{{station.telephoneNumber}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td><b>E-mail</b></td>\r\n        <td><a href=\"mailto:{{station.email}}\">{{station.email}}</a></td>\r\n      </tr>\r\n      <tr>\r\n        <td><b>Rozsah oprávnění</b></td>\r\n        <td>{{station.scopeOfApproval}}</td>\r\n      </tr>\r\n    </table>\r\n  </div>\r\n  <div id=\"price\" *ngIf=\"station.inspectionPrice\">\r\n    <table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n      <tr>\r\n        <td><b>Technická kontrola</b></td>\r\n        <td><b>Evidenční kontrola</b></td>\r\n        <td><b>Emise (benzín)</b></td>\r\n        <td><b>Emise (nafta)</b></td>\r\n      </tr>\r\n      <tr>\r\n        <td>{{station.inspectionPrice | zeroToDash}}</td>\r\n        <td>{{station.evInspectionPrice | zeroToDash}} </td>\r\n        <td>{{station.emissionPriceB | zeroToDash}} </td>\r\n        <td>{{station.emissionPriceN | zeroToDash}} </td>\r\n      </tr>\r\n    </table>\r\n  </div>\r\n\r\n  <div id=\"note\" *ngIf=\"station.workingHours != 0\">\r\n    <h4 id=\"hours\"><span class=\"material-icons\">date_range</span> Provozní doba:</h4>\r\n    <table id=\"workingHoursTable\" [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n      <tr *ngFor=\"let day of workingHours\" class=\"row-data\">\r\n        <td>{{day.key}}</td>\r\n        <td>{{day.value}}</td>\r\n      </tr>\r\n    </table>\r\n  </div>\r\n\r\n  <div id=\"suspiciousTable\">\r\n    <h4 id=\"anomaly\"><span class=\"material-icons\">error_outline</span> Anomálie:</h4>\r\n    <table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n      <tr *ngIf=\"(station.workingHours != 0) && (inspections.length != 0)\">\r\n        <td>\r\n          <b>Počet kontrol mimo provozní dobu:</b>\r\n        </td>\r\n        <td>{{outOfWorkingHours}}</td>\r\n        <td>\r\n          <span class=\"material-icons\" id=\"hoursVerified\" *ngIf=\"(outOfWorkingHours == 0)\">verified</span>\r\n          <span class=\"material-icons\" id=\"hoursWarning\"\r\n                *ngIf=\"((outOfWorkingHours > 0) && (outOfWorkingHours <= 100))\">warning</span>\r\n          <span class=\"material-icons\" id=\"hoursError\" *ngIf=\"(outOfWorkingHours > 100)\">error</span>\r\n        </td>\r\n      </tr>\r\n      <tr *ngIf=\"inspections.length != 0\">\r\n        <td>\r\n          <b>Počet chybně zadaných kontrol:</b>\r\n        </td>\r\n        <td>{{invalidDates}}</td>\r\n        <td>\r\n          <span class=\"material-icons\" id=\"datesVerified\" *ngIf=\"(invalidDates == 0)\">verified</span>\r\n          <span class=\"material-icons\" id=\"datesWarning\"\r\n                *ngIf=\"((invalidDates > 0) && (invalidDates <= 15))\">warning</span>\r\n          <span class=\"material-icons\" id=\"datesError\" *ngIf=\"(invalidDates > 15)\">error</span>\r\n        </td>\r\n      </tr>\r\n      <tr *ngIf=\"inspections.length != 0\">\r\n        <td>\r\n          <b>Počet dnů s anomálně vysokým počtem kontrol:</b>\r\n        </td>\r\n        <td>{{suspiciousDays.length}}</td>\r\n        <td>\r\n          <span class=\"material-icons\" id=\"densVerified\" *ngIf=\"(suspiciousDays.length == 0)\">verified</span>\r\n          <span class=\"material-icons\" id=\"densWarning\"\r\n                *ngIf=\"((suspiciousDays.length > 0) && (suspiciousDays.length <= 15))\">warning</span>\r\n          <span class=\"material-icons\" id=\"densError\" *ngIf=\"(suspiciousDays.length > 15)\">error</span>\r\n        </td>\r\n      </tr>\r\n    </table>\r\n  </div>\r\n\r\n  <div id=\"pie_chart_brand\" *ngIf=\"popularBrands.length != 0\">\r\n    <h5>Nejčastější značky automobilů:</h5>\r\n    <apx-chart\r\n      [chart]=\"brandOptions.chart\"\r\n      [labels]=\"brandOptions.labels\"\r\n      [responsive]=\"brandOptions.responsive\"\r\n      [series]=\"brandOptions.series\"\r\n      [dataLabels]=\"brandOptions.dataLabels\"\r\n    ></apx-chart>\r\n  </div>\r\n\r\n</div>\r\n<div *ngIf=\"inspections.length != 0\" id=\"stat\">\r\n  <h2>Statistiky kontrol v roce 2018</h2>\r\n  <p id=\"total\">Celkem kontrol: <b>{{inspections.length}}</b></p>\r\n  <div id=\"pie_chart\">\r\n    <h5>Výsledky prohlídek:</h5>\r\n    <apx-chart\r\n      [chart]=\"pieOptions.chart\"\r\n      [labels]=\"pieOptions.labels\"\r\n      [responsive]=\"pieOptions.responsive\"\r\n      [series]=\"pieOptions.series\"\r\n    ></apx-chart>\r\n  </div>\r\n  <div id=\"column_chart\">\r\n    <h5 class=\"table_header\">Počet kontrol podle měsíce:</h5>\r\n    <apx-chart\r\n      [chart]=\"monthOptions.chart\"\r\n      [dataLabels]=\"monthOptions.dataLabels\"\r\n      [fill]=\"monthOptions.fill\"\r\n      [plotOptions]=\"monthOptions.plotOptions\"\r\n      [series]=\"monthOptions.series\"\r\n      [xaxis]=\"monthOptions.xaxis\"\r\n      [yaxis]=\"monthOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n  <div id=\"bar_chart\">\r\n    <h5 class=\"table_header\">Počet kontrol podle dne v týdnu:</h5>\r\n    <apx-chart\r\n      [chart]=\"dayOptions.chart\"\r\n      [dataLabels]=\"dayOptions.dataLabels\"\r\n      [fill]=\"dayOptions.fill\"\r\n      [plotOptions]=\"dayOptions.plotOptions\"\r\n      [series]=\"dayOptions.series\"\r\n      [xaxis]=\"dayOptions.xaxis\"\r\n      [yaxis]=\"dayOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n\r\n  <div id=\"bar_chart_hour\">\r\n    <h5 class=\"table_header\">Počet kontrol podle času:</h5>\r\n    <apx-chart\r\n      [chart]=\"hourOptions.chart\"\r\n      [dataLabels]=\"hourOptions.dataLabels\"\r\n      [fill]=\"hourOptions.fill\"\r\n      [plotOptions]=\"hourOptions.plotOptions\"\r\n      [series]=\"hourOptions.series\"\r\n      [xaxis]=\"hourOptions.xaxis\"\r\n      [yaxis]=\"hourOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n</div>\r\n</body>\r\n</html>\r\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/stations/stations.component.html":
  /*!***********************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/stations/stations.component.html ***!
    \***********************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesStationsStationsComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n  <meta charset=\"UTF-8\">\r\n  <title>Stanice</title>\r\n</head>\r\n<body>\r\n\r\n<form>\r\n  <div class=\"form-group form-inline\">\r\n    Hledat: <input [formControl]=\"filter\" class=\"form-control ml-2\" type=\"text\"/>\r\n  </div>\r\n</form>\r\n\r\n<table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n  <col width=\"150px\"/>\r\n  <col width=\"350px\"/>\r\n  <col width=\"250px\"/>\r\n  <col width=\"200px\"/>\r\n  <tr class=\"table-info\">\r\n    <td>STK ID</td>\r\n    <td>Provozovatel</td>\r\n    <td>Město</td>\r\n    <td>Adresa</td>\r\n    <td>Cena prohlídky</td>\r\n  </tr>\r\n\r\n  <tr *ngFor=\"let station of stations$| async\" class=\"row-data\">\r\n    <td>\r\n      <a [routerLink]=\"[station.stationId]\">\r\n        <button color=\"primary\" mat-raised-button>\r\n          {{station.stationId}}\r\n        </button>\r\n      </a>\r\n    </td>\r\n    <td>\r\n      {{station.operator}}\r\n    </td>\r\n    <td>\r\n      {{station.city}}\r\n    </td>\r\n    <td>\r\n      {{station.street}}<br>{{station.postalCode}}\r\n    </td>\r\n    <td>\r\n      {{station.inspectionPrice | zeroToDash}}\r\n    </td>\r\n  </tr>\r\n</table>\r\n\r\n</body>\r\n</html>\r\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/statistics/statistics.component.html":
  /*!***************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/statistics/statistics.component.html ***!
    \***************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesStatisticsStatisticsComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n  <meta charset=\"UTF-8\">\r\n  <title>Statistiky</title>\r\n</head>\r\n<body>\r\n<h2 id=\"header\">Celkové statistiky kontrol v roce 2018</h2>\r\n<div id=\"pie_chart_res\" *ngIf=\"results.length != 0\">\r\n  <h5>Výsledky prohlídek:</h5>\r\n  <apx-chart\r\n    [chart]=\"pieOptions.chart\"\r\n    [labels]=\"pieOptions.labels\"\r\n    [responsive]=\"pieOptions.responsive\"\r\n    [series]=\"pieOptions.series\"\r\n  ></apx-chart>\r\n</div>\r\n<div id=\"pie_chart_emission\" *ngIf=\"resultsEmission.length != 0\">\r\n  <h5>Výsledky měření emisí:</h5>\r\n  <apx-chart\r\n    [chart]=\"pieOptionsEmission.chart\"\r\n    [labels]=\"pieOptionsEmission.labels\"\r\n    [responsive]=\"pieOptionsEmission.responsive\"\r\n    [series]=\"pieOptionsEmission.series\"\r\n  ></apx-chart>\r\n</div>\r\n<div id=\"column_chart\">\r\n  <h5>Počet kontrol podle měsíce:</h5>\r\n  <apx-chart\r\n    [chart]=\"columnOptions.chart\"\r\n    [dataLabels]=\"columnOptions.dataLabels\"\r\n    [fill]=\"columnOptions.fill\"\r\n    [plotOptions]=\"columnOptions.plotOptions\"\r\n    [series]=\"columnOptions.series\"\r\n    [xaxis]=\"columnOptions.xaxis\"\r\n    [yaxis]=\"columnOptions.yaxis\"\r\n  ></apx-chart>\r\n</div>\r\n<div *ngIf=\"stations.length != 0\" id=\"prices_chart\">\r\n  <h5>Střendí cena pravidelné prohlídky podle kraje:</h5>\r\n  <apx-chart\r\n    [chart]=\"pricesOptions.chart\"\r\n    [dataLabels]=\"pricesOptions.dataLabels\"\r\n    [fill]=\"pricesOptions.fill\"\r\n    [plotOptions]=\"pricesOptions.plotOptions\"\r\n    [series]=\"pricesOptions.series\"\r\n    [xaxis]=\"pricesOptions.xaxis\"\r\n    [yaxis]=\"pricesOptions.yaxis\"\r\n  ></apx-chart>\r\n</div>\r\n<div *ngIf=\"stations.length != 0\" id=\"prices_chart_ev\">\r\n  <h5>Střendí cena evidenční kontroly podle kraje:</h5>\r\n  <apx-chart\r\n    [chart]=\"pricesOptionsEv.chart\"\r\n    [dataLabels]=\"pricesOptionsEv.dataLabels\"\r\n    [fill]=\"pricesOptionsEv.fill\"\r\n    [plotOptions]=\"pricesOptionsEv.plotOptions\"\r\n    [series]=\"pricesOptionsEv.series\"\r\n    [xaxis]=\"pricesOptionsEv.xaxis\"\r\n    [yaxis]=\"pricesOptionsEv.yaxis\"\r\n  ></apx-chart>\r\n</div>\r\n<div *ngIf=\"stations.length != 0\" id=\"region_chart\">\r\n  <h5>Výsledky kontrol podle kraje:</h5>\r\n  <apx-chart\r\n    [chart]=\"resultByRegionOptions.chart\"\r\n    [dataLabels]=\"resultByRegionOptions.dataLabels\"\r\n    [fill]=\"resultByRegionOptions.fill\"\r\n    [plotOptions]=\"resultByRegionOptions.plotOptions\"\r\n    [series]=\"resultByRegionOptions.series\"\r\n    [xaxis]=\"resultByRegionOptions.xaxis\"\r\n    [yaxis]=\"resultByRegionOptions.yaxis\"\r\n  ></apx-chart>\r\n</div>\r\n</body>\r\n</html>\r\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/suspicious-behaviour/suspicious-behavior.component.html":
  /*!**********************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/suspicious-behaviour/suspicious-behavior.component.html ***!
    \**********************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCorePagesSuspiciousBehaviourSuspiciousBehaviorComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n  <meta charset=\"UTF-8\">\r\n  <title>Anomálie</title>\r\n</head>\r\n<body>\r\n<h2 id=\"header\">Anomálie zjištěné v průběhu analýzy <a\r\n  href=\"https://data.gov.cz/datov%C3%A1-sada?iri=https%3A%2F%2Fdata.gov.cz%2Fzdroj%2Fdatov%C3%A9-sady%2Fhttps---un7pp4qfr5.execute-api.eu-west-1.amazonaws.com-prod-package_show-id-stk_md_2018\">dat</a>\r\n</h2>\r\n\r\n<div id=\"working_hours\">\r\n  <h4>Kontroly mimo pracovní dobu</h4><br>\r\n  <p>Jednou ze základních věcí, kterou je možné zjistit z dat, která jsou již k dispozici, je\r\n    množství kontrol, provedených mimo pracovní dobu stanic, tj. po zavírací době nebo mimo\r\n    pracovní den. </p><br>\r\n\r\n  <div id=\"hours_chart\">\r\n    <h5>Počet kontrol, provedených v podezřelých hodinách:</h5>\r\n    <apx-chart\r\n      [chart]=\"hourOptions.chart\"\r\n      [dataLabels]=\"hourOptions.dataLabels\"\r\n      [fill]=\"hourOptions.fill\"\r\n      [plotOptions]=\"hourOptions.plotOptions\"\r\n      [series]=\"hourOptions.series\"\r\n      [xaxis]=\"hourOptions.xaxis\"\r\n      [yaxis]=\"hourOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n\r\n  <p>Většina prohlídek mezi 1:00 a 5:00 byly provedené na stanicích:\r\n    <a [routerLink]=\"[6711]\">\r\n      <button color=\"primary\" mat-raised-button>\r\n        {{6711}}\r\n      </button>\r\n    </a> a\r\n    <a [routerLink]=\"[3311]\">\r\n      <button color=\"primary\" mat-raised-button>\r\n        {{3311}}\r\n      </button>\r\n    </a>\r\n  </p>\r\n\r\n  <p>Většina prohlídek mezi 23:00 a 0:00 byly provedené na stanice:&nbsp;\r\n    <a [routerLink]=\"[6732]\">\r\n      <button color=\"primary\" mat-raised-button>\r\n        {{6732}}\r\n      </button>\r\n    </a>\r\n  </p>\r\n\r\n  <p>Prohlídky mimo pracovní dobu byly zaznamenaný u\r\n    <b>229</b> z 247 zkoumaných stanic a <b>43</b> stanic provádělo kontroly mimo pracovní den.</p>\r\n</div>\r\n\r\n<div id=\"capacity\">\r\n  <h4>Anomální hustota prohlídek</h4><br>\r\n  <p>Součástí datasetu STK2018 bohužel není doba trvání prohlídky, ale jenom datum a čas\r\n    zápisu do systému. Stejně tak není součástí seznamu stanic dostupného na stránkách\r\n    Ministerstva dopravy ani počet kontrolních linek. Ale na se každý rok zveřejňuje časové\r\n    pracnosti kontrol a některé stanice na svých webových stránkách uvádějí počet kontrolních\r\n    linek. Z toho lze odhadnout průměrný počet prohlídek, které stanice provede během určitého\r\n    časového intervalu, a následně lze tento počet porovnat se skutečným počtem.</p>\r\n\r\n  <p *ngIf=\"capacity.length != 0\">\r\n    Stanice, pro které byly zjištěné počty kontrolních linek:\r\n  </p>\r\n  <table *ngIf=\"capacity.length != 0\" id=\"table_capacity\" [cellPadding]=\"10\"\r\n         class=\"fixed table table-striped table-responsive-md btn-table\">\r\n    <tr class=\"table-info\">\r\n      <td>STK ID</td>\r\n      <td>Počet linek</td>\r\n      <td>Odhad pracnosti v minutách</td>\r\n      <td>Celkový počet pracovních minut</td>\r\n      <td></td>\r\n    </tr>\r\n    <tr *ngFor=\"let station of capacity\" class=\"row-data\">\r\n      <td>\r\n        <a [routerLink]=\"[station.key]\">\r\n          <button color=\"primary\" mat-raised-button>\r\n            {{station.key}}\r\n          </button>\r\n        </a>\r\n      </td>\r\n      <td>{{station.value}}</td>\r\n      <td>{{station.est}}</td>\r\n      <td>{{station.total}}</td>\r\n      <td>\r\n        <span class=\"material-icons\" id=\"capWarning\" *ngIf=\"station.est > station.total\">warning</span>\r\n        <span class=\"material-icons\" id=\"capVerified\" *ngIf=\"station.est < station.total\">verified</span>\r\n      </td>\r\n  </table>\r\n\r\n  <div *ngIf=\"(inspectionsByStation[3851].length != 0) && (inspectionsByStation[3234].length != 0)\" id=\"capacity_chart\">\r\n    <h5>Střední počty kontrol na stanicích 3851 a 3234 podle dne v týdnu</h5>\r\n    <apx-chart\r\n      [chart]=\"capacityOptions.chart\"\r\n      [dataLabels]=\"capacityOptions.dataLabels\"\r\n      [fill]=\"capacityOptions.fill\"\r\n      [plotOptions]=\"capacityOptions.plotOptions\"\r\n      [series]=\"capacityOptions.series\"\r\n      [xaxis]=\"capacityOptions.xaxis\"\r\n      [yaxis]=\"capacityOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n\r\n  <div id=\"pie_chart_cap\" *ngIf=\"typesOfInspection.length > 1\">\r\n    <h5>Počet kontrol na stanice 3851 podle druhu:</h5>\r\n    <apx-chart\r\n      [chart]=\"capacityPieOptions.chart\"\r\n      [labels]=\"capacityPieOptions.labels\"\r\n      [responsive]=\"capacityPieOptions.responsive\"\r\n      [series]=\"capacityPieOptions.series\"\r\n      [title]=\"capacityPieOptions.title\"\r\n      [dataLabels]=\"capacityPieOptions.dataLabels\"\r\n    ></apx-chart>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"invalid_date\">\r\n  <h4>Chybně zadané záznamy</h4><br>\r\n  <p>Nejstarší datum registrace vozidla v datasetu je 1. ledna 1753, což je jednoduše\r\n    minimální možný datum v sloupci datetime na SQL serveru. Dalšími jsou\r\n    automobily registrované v roce 1900, mezi kterými jsou například vozidla modelu Škoda Favorit,\r\n    vyráběných v letech 1988 až 1995, což opět vypovídá o nesprávně zadaných záznamech.\r\n    Mimo tato chybná data prohlídek je nejstarší datum registrace osobního vozidla\r\n    31. prosince 1917.</p><br>\r\n\r\n  <p *ngIf=\"invalidDates.length != 0\">\r\n    Celkem chybně zadaných kontrol: <b>{{invalidDates.length}}</b>\r\n  </p>\r\n\r\n  <p *ngIf=\"invalidDates.length != 0\">\r\n    Stanice s největšími počty chybně zadaných kontrol:\r\n  </p>\r\n  <table *ngIf=\"invalidDatesStations.length !=0\" id=\"table_invalid_stations\" [cellPadding]=\"10\"\r\n         class=\"fixed table table-striped table-responsive-md btn-table\">\r\n    <tr *ngFor=\"let station of invalidDatesStations\" class=\"row-data\">\r\n      <td>\r\n        <a [routerLink]=\"[station[0]]\">\r\n          <button color=\"primary\" mat-raised-button>\r\n            {{station[0]}}\r\n          </button>\r\n        </a>\r\n      </td>\r\n      <td>{{station[1]}}</td>\r\n    </tr>\r\n  </table>\r\n\r\n  <div *ngIf=\"popularBrands.length != 0\" id=\"column_chart\">\r\n    <h5>Nejčastější značky automobilů s chybně zadaným datem registrace:</h5>\r\n    <apx-chart\r\n      [chart]=\"brandOptions.chart\"\r\n      [dataLabels]=\"brandOptions.dataLabels\"\r\n      [fill]=\"brandOptions.fill\"\r\n      [plotOptions]=\"brandOptions.plotOptions\"\r\n      [series]=\"brandOptions.series\"\r\n      [xaxis]=\"brandOptions.xaxis\"\r\n      [yaxis]=\"brandOptions.yaxis\"\r\n    ></apx-chart>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"conjun\">\r\n  <h4>Časové souběhy kontrol</h4><br>\r\n  <p>Pro zachycení anomálního chování pro každou dvojici značek byla proto vypočtena velmi\r\n    naivní pravděpodobnost, že se potkají, na základě počtu automobilů příslušné značky\r\n    v datasetu. Následně byl vypočten odhad počtu setkání na základě pravděpodobnosti\r\n    a procentuální rozdíl mezi odhadem a skutečným počtem.</p>\r\n\r\n  <p>Nejčastější dvojice značek jsou samozřejmě kombinace Škody a dalších nejpopulárnějších v České republice\r\n    značek:</p>\r\n\r\n  <table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n    <tr class=\"row-data\">\r\n      <td>Škoda</td>\r\n      <td>Ford</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Škoda</td>\r\n      <td>Renault</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Škoda</td>\r\n      <td>Peugeot</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Škoda</td>\r\n      <td>Volkswagen</td>\r\n    </tr>\r\n  </table>\r\n\r\n  <p>Dvojice značek obsobních automobilů s největším procentuálním rozdílem a počtem setkání větším, než 100, jsou:</p>\r\n\r\n  <table [cellPadding]=\"10\" class=\"fixed table table-striped table-responsive-md btn-table\">\r\n    <tr class=\"row-data\">\r\n      <td>Ferrari</td>\r\n      <td>BMW</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Lexus</td>\r\n      <td>Mercedes-Benz</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Volvo</td>\r\n      <td>Lexus</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>Mercedes-Benz</td>\r\n      <td>Porsche</td>\r\n    </tr>\r\n    <tr class=\"row-data\">\r\n      <td>BMW</td>\r\n      <td>Porsche</td>\r\n    </tr>\r\n  </table>\r\n\r\n  <p>Výsledky této analýzy poukázaly na přítomnost příznaků podezřelého chování,\r\n    tj. anomálně častých souběhů značek automobilů, na <b>46</b> z 419 zkoumaných stanic.</p>\r\n</div>\r\n</body>\r\n</html>\r\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-cell/mat-cell.component.html":
  /*!********************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-cell/mat-cell.component.html ***!
    \********************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatCellMatCellComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.html":
  /*!********************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.html ***!
    \********************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatColumnDefMatColumnDefComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.html":
  /*!**********************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.html ***!
    \**********************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatHeaderCellMatHeaderCellComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.html":
  /*!********************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.html ***!
    \********************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatHeaderRowMatHeaderRowComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.html":
  /*!******************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.html ***!
    \******************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatPaginatorMatPaginatorComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-row/mat-row.component.html":
  /*!******************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-row/mat-row.component.html ***!
    \******************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatRowMatRowComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-table/mat-table.component.html":
  /*!**********************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-table/mat-table.component.html ***!
    \**********************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMatTableMatTableComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"mat-elevation-z8\">\n  <table aria-label=\"Elements\" class=\"full-width-table\" mat-table matSort>\n    <!-- Id Column -->\n    <ng-container matColumnDef=\"id\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Id</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.id}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th *matHeaderCellDef mat-header-cell mat-sort-header>Name</th>\n      <td *matCellDef=\"let row\" mat-cell>{{row.name}}</td>\n    </ng-container>\n\n    <tr *matHeaderRowDef=\"displayedColumns\" mat-header-row></tr>\n    <tr *matRowDef=\"let row; columns: displayedColumns;\" mat-row></tr>\n  </table>\n\n  <mat-paginator #paginator\n                 [length]=\"dataSource?.data.length\"\n                 [pageIndex]=\"0\"\n                 [pageSizeOptions]=\"[25, 50, 100, 250]\"\n                 [pageSize]=\"50\">\n  </mat-paginator>\n</div>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/material-header/material-header.component.html":
  /*!**********************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/material-header/material-header.component.html ***!
    \**********************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMaterialHeaderMaterialHeaderComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<mat-sidenav-container class=\"sidenav-container\">\n  <mat-sidenav #drawer [attr.role]=\"(isHandset$ | async) ? 'dialog' : 'navigation'\" [mode]=\"(isHandset$ | async) ? 'over' : 'side'\"\n               [opened]=\"(isHandset$ | async) === false\"\n               class=\"sidenav\"\n               fixedInViewport>\n    <mat-toolbar>Menu</mat-toolbar>\n    <mat-nav-list>\n      <a href=\"#\" mat-list-item>Link 1</a>\n      <a href=\"#\" mat-list-item>Link 2</a>\n      <a href=\"#\" mat-list-item>Link 3</a>\n    </mat-nav-list>\n  </mat-sidenav>\n  <mat-sidenav-content>\n    <mat-toolbar color=\"primary\">\n      <button\n        (click)=\"drawer.toggle()\"\n        *ngIf=\"isHandset$ | async\"\n        aria-label=\"Toggle sidenav\"\n        mat-icon-button\n        type=\"button\">\n        <mat-icon aria-label=\"Side nav toggle icon\">menu</mat-icon>\n      </button>\n      <span>client</span>\n    </mat-toolbar>\n    <!-- Add Content Here -->\n  </mat-sidenav-content>\n</mat-sidenav-container>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.html":
  /*!******************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.html ***!
    \******************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMdbBtnMdbBtnComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<form (ngSubmit)=\"onSubmit()\" [formGroup]=\"addressForm\" novalidate>\n  <mat-card class=\"shipping-card\">\n    <mat-card-header>\n      <mat-card-title>Shipping Information</mat-card-title>\n    </mat-card-header>\n    <mat-card-content>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"company\" matInput placeholder=\"Company\">\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"firstName\" matInput placeholder=\"First name\">\n            <mat-error *ngIf=\"addressForm.controls['firstName'].hasError('required')\">\n              First name is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"lastName\" matInput placeholder=\"Last name\">\n            <mat-error *ngIf=\"addressForm.controls['lastName'].hasError('required')\">\n              Last name is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <textarea formControlName=\"address\" matInput placeholder=\"Address\"></textarea>\n            <mat-error *ngIf=\"addressForm.controls['address'].hasError('required')\">\n              Address is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div *ngIf=\"!hasUnitNumber\" class=\"row\">\n        <div class=\"col\">\n          <button (click)=\"hasUnitNumber = !hasUnitNumber\" mat-button type=\"button\">\n            + Add C/O, Apt, Suite, Unit\n          </button>\n        </div>\n      </div>\n      <div *ngIf=\"hasUnitNumber\" class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <textarea formControlName=\"address2\" matInput placeholder=\"Address 2\"></textarea>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"city\" matInput placeholder=\"City\">\n            <mat-error *ngIf=\"addressForm.controls['city'].hasError('required')\">\n              City is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <mat-select formControlName=\"state\" placeholder=\"State\">\n              <mat-option *ngFor=\"let state of states\" [value]=\"state.abbreviation\">\n                {{ state.name }}\n              </mat-option>\n            </mat-select>\n            <mat-error *ngIf=\"addressForm.controls['state'].hasError('required')\">\n              State is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input #postalCode formControlName=\"postalCode\" matInput maxlength=\"5\" placeholder=\"Postal Code\"\n                   type=\"number\">\n            <mat-hint align=\"end\">{{postalCode.value.length}} / 5</mat-hint>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-radio-group formControlName=\"shipping\">\n            <mat-radio-button value=\"free\">Free Shipping</mat-radio-button>\n            <mat-radio-button value=\"priority\">Priority Shipping</mat-radio-button>\n            <mat-radio-button value=\"nextday\">Next Day Shipping</mat-radio-button>\n          </mat-radio-group>\n        </div>\n      </div>\n    </mat-card-content>\n    <mat-card-actions>\n      <button color=\"primary\" mat-raised-button type=\"submit\">Submit</button>\n    </mat-card-actions>\n  </mat-card>\n</form>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.html":
  /*!************************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.html ***!
    \************************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialMdbWavesEffectMdbWavesEffectComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<form (ngSubmit)=\"onSubmit()\" [formGroup]=\"addressForm\" novalidate>\n  <mat-card class=\"shipping-card\">\n    <mat-card-header>\n      <mat-card-title>Shipping Information</mat-card-title>\n    </mat-card-header>\n    <mat-card-content>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"company\" matInput placeholder=\"Company\">\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"firstName\" matInput placeholder=\"First name\">\n            <mat-error *ngIf=\"addressForm.controls['firstName'].hasError('required')\">\n              First name is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"lastName\" matInput placeholder=\"Last name\">\n            <mat-error *ngIf=\"addressForm.controls['lastName'].hasError('required')\">\n              Last name is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <textarea formControlName=\"address\" matInput placeholder=\"Address\"></textarea>\n            <mat-error *ngIf=\"addressForm.controls['address'].hasError('required')\">\n              Address is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div *ngIf=\"!hasUnitNumber\" class=\"row\">\n        <div class=\"col\">\n          <button (click)=\"hasUnitNumber = !hasUnitNumber\" mat-button type=\"button\">\n            + Add C/O, Apt, Suite, Unit\n          </button>\n        </div>\n      </div>\n      <div *ngIf=\"hasUnitNumber\" class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <textarea formControlName=\"address2\" matInput placeholder=\"Address 2\"></textarea>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input formControlName=\"city\" matInput placeholder=\"City\">\n            <mat-error *ngIf=\"addressForm.controls['city'].hasError('required')\">\n              City is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <mat-select formControlName=\"state\" placeholder=\"State\">\n              <mat-option *ngFor=\"let state of states\" [value]=\"state.abbreviation\">\n                {{ state.name }}\n              </mat-option>\n            </mat-select>\n            <mat-error *ngIf=\"addressForm.controls['state'].hasError('required')\">\n              State is <strong>required</strong>\n            </mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-form-field class=\"full-width\">\n            <input #postalCode formControlName=\"postalCode\" matInput maxlength=\"5\" placeholder=\"Postal Code\"\n                   type=\"number\">\n            <mat-hint align=\"end\">{{postalCode.value.length}} / 5</mat-hint>\n          </mat-form-field>\n        </div>\n      </div>\n      <div class=\"row\">\n        <div class=\"col\">\n          <mat-radio-group formControlName=\"shipping\">\n            <mat-radio-button value=\"free\">Free Shipping</mat-radio-button>\n            <mat-radio-button value=\"priority\">Priority Shipping</mat-radio-button>\n            <mat-radio-button value=\"nextday\">Next Day Shipping</mat-radio-button>\n          </mat-radio-group>\n        </div>\n      </div>\n    </mat-card-content>\n    <mat-card-actions>\n      <button color=\"primary\" mat-raised-button type=\"submit\">Submit</button>\n    </mat-card-actions>\n  </mat-card>\n</form>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/nav/nav.component.html":
  /*!**********************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/nav/nav.component.html ***!
    \**********************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppModulesCoreTypesMaterialNavNavComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<mat-sidenav-container class=\"sidenav-container\">\n  <mat-sidenav #drawer [attr.role]=\"(isHandset$ | async) ? 'dialog' : 'navigation'\" [mode]=\"(isHandset$ | async) ? 'over' : 'side'\"\n               [opened]=\"(isHandset$ | async) === false\"\n               class=\"sidenav\"\n               fixedInViewport>\n    <mat-toolbar>Menu</mat-toolbar>\n    <mat-nav-list>\n      <a href=\"#\" mat-list-item>Link 1</a>\n      <a href=\"#\" mat-list-item>Link 2</a>\n      <a href=\"#\" mat-list-item>Link 3</a>\n    </mat-nav-list>\n  </mat-sidenav>\n  <mat-sidenav-content>\n    <mat-toolbar color=\"primary\">\n      <button\n        (click)=\"drawer.toggle()\"\n        *ngIf=\"isHandset$ | async\"\n        aria-label=\"Toggle sidenav\"\n        mat-icon-button\n        type=\"button\">\n        <mat-icon aria-label=\"Side nav toggle icon\">menu</mat-icon>\n      </button>\n      <span>client</span>\n    </mat-toolbar>\n    <!-- Add Content Here -->\n  </mat-sidenav-content>\n</mat-sidenav-container>\n";
    /***/
  },

  /***/
  "./node_modules/tslib/tslib.es6.js":
  /*!*****************************************!*\
    !*** ./node_modules/tslib/tslib.es6.js ***!
    \*****************************************/

  /*! exports provided: __extends, __assign, __rest, __decorate, __param, __metadata, __awaiter, __generator, __exportStar, __values, __read, __spread, __spreadArrays, __await, __asyncGenerator, __asyncDelegator, __asyncValues, __makeTemplateObject, __importStar, __importDefault, __classPrivateFieldGet, __classPrivateFieldSet */

  /***/
  function node_modulesTslibTslibEs6Js(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__extends", function () {
      return __extends;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__assign", function () {
      return _assign;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__rest", function () {
      return __rest;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__decorate", function () {
      return __decorate;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__param", function () {
      return __param;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__metadata", function () {
      return __metadata;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__awaiter", function () {
      return __awaiter;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__generator", function () {
      return __generator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__exportStar", function () {
      return __exportStar;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__values", function () {
      return __values;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__read", function () {
      return __read;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__spread", function () {
      return __spread;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__spreadArrays", function () {
      return __spreadArrays;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__await", function () {
      return __await;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncGenerator", function () {
      return __asyncGenerator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncDelegator", function () {
      return __asyncDelegator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncValues", function () {
      return __asyncValues;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__makeTemplateObject", function () {
      return __makeTemplateObject;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__importStar", function () {
      return __importStar;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__importDefault", function () {
      return __importDefault;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__classPrivateFieldGet", function () {
      return __classPrivateFieldGet;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__classPrivateFieldSet", function () {
      return __classPrivateFieldSet;
    });
    /*! *****************************************************************************
    Copyright (c) Microsoft Corporation. All rights reserved.
    Licensed under the Apache License, Version 2.0 (the "License"); you may not use
    this file except in compliance with the License. You may obtain a copy of the
    License at http://www.apache.org/licenses/LICENSE-2.0
    
    THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
    WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
    MERCHANTABLITY OR NON-INFRINGEMENT.
    
    See the Apache Version 2.0 License for specific language governing permissions
    and limitations under the License.
    ***************************************************************************** */

    /* global Reflect, Promise */


    var _extendStatics = function extendStatics(d, b) {
      _extendStatics = Object.setPrototypeOf || {
        __proto__: []
      } instanceof Array && function (d, b) {
        d.__proto__ = b;
      } || function (d, b) {
        for (var p in b) {
          if (b.hasOwnProperty(p)) d[p] = b[p];
        }
      };

      return _extendStatics(d, b);
    };

    function __extends(d, b) {
      _extendStatics(d, b);

      function __() {
        this.constructor = d;
      }

      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    }

    var _assign = function __assign() {
      _assign = Object.assign || function __assign(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];

          for (var p in s) {
            if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
        }

        return t;
      };

      return _assign.apply(this, arguments);
    };

    function __rest(s, e) {
      var t = {};

      for (var p in s) {
        if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
      }

      if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
      }
      return t;
    }

    function __decorate(decorators, target, key, desc) {
      var c = arguments.length,
          r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
          d;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) {
        if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
      }
      return c > 3 && r && Object.defineProperty(target, key, r), r;
    }

    function __param(paramIndex, decorator) {
      return function (target, key) {
        decorator(target, key, paramIndex);
      };
    }

    function __metadata(metadataKey, metadataValue) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
    }

    function __awaiter(thisArg, _arguments, P, generator) {
      function adopt(value) {
        return value instanceof P ? value : new P(function (resolve) {
          resolve(value);
        });
      }

      return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject(e);
          }
        }

        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject(e);
          }
        }

        function step(result) {
          result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }

        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    }

    function __generator(thisArg, body) {
      var _ = {
        label: 0,
        sent: function sent() {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: []
      },
          f,
          y,
          t,
          g;
      return g = {
        next: verb(0),
        "throw": verb(1),
        "return": verb(2)
      }, typeof Symbol === "function" && (g[Symbol.iterator] = function () {
        return this;
      }), g;

      function verb(n) {
        return function (v) {
          return step([n, v]);
        };
      }

      function step(op) {
        if (f) throw new TypeError("Generator is already executing.");

        while (_) {
          try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];

            switch (op[0]) {
              case 0:
              case 1:
                t = op;
                break;

              case 4:
                _.label++;
                return {
                  value: op[1],
                  done: false
                };

              case 5:
                _.label++;
                y = op[1];
                op = [0];
                continue;

              case 7:
                op = _.ops.pop();

                _.trys.pop();

                continue;

              default:
                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                  _ = 0;
                  continue;
                }

                if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                  _.label = op[1];
                  break;
                }

                if (op[0] === 6 && _.label < t[1]) {
                  _.label = t[1];
                  t = op;
                  break;
                }

                if (t && _.label < t[2]) {
                  _.label = t[2];

                  _.ops.push(op);

                  break;
                }

                if (t[2]) _.ops.pop();

                _.trys.pop();

                continue;
            }

            op = body.call(thisArg, _);
          } catch (e) {
            op = [6, e];
            y = 0;
          } finally {
            f = t = 0;
          }
        }

        if (op[0] & 5) throw op[1];
        return {
          value: op[0] ? op[1] : void 0,
          done: true
        };
      }
    }

    function __exportStar(m, exports) {
      for (var p in m) {
        if (!exports.hasOwnProperty(p)) exports[p] = m[p];
      }
    }

    function __values(o) {
      var s = typeof Symbol === "function" && Symbol.iterator,
          m = s && o[s],
          i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function next() {
          if (o && i >= o.length) o = void 0;
          return {
            value: o && o[i++],
            done: !o
          };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    }

    function __read(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o),
          r,
          ar = [],
          e;

      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) {
          ar.push(r.value);
        }
      } catch (error) {
        e = {
          error: error
        };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }

      return ar;
    }

    function __spread() {
      for (var ar = [], i = 0; i < arguments.length; i++) {
        ar = ar.concat(__read(arguments[i]));
      }

      return ar;
    }

    function __spreadArrays() {
      for (var s = 0, i = 0, il = arguments.length; i < il; i++) {
        s += arguments[i].length;
      }

      for (var r = Array(s), k = 0, i = 0; i < il; i++) {
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) {
          r[k] = a[j];
        }
      }

      return r;
    }

    ;

    function __await(v) {
      return this instanceof __await ? (this.v = v, this) : new __await(v);
    }

    function __asyncGenerator(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g = generator.apply(thisArg, _arguments || []),
          i,
          q = [];
      return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () {
        return this;
      }, i;

      function verb(n) {
        if (g[n]) i[n] = function (v) {
          return new Promise(function (a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
      }

      function resume(n, v) {
        try {
          step(g[n](v));
        } catch (e) {
          settle(q[0][3], e);
        }
      }

      function step(r) {
        r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
      }

      function fulfill(value) {
        resume("next", value);
      }

      function reject(value) {
        resume("throw", value);
      }

      function settle(f, v) {
        if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
      }
    }

    function __asyncDelegator(o) {
      var i, p;
      return i = {}, verb("next"), verb("throw", function (e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function () {
        return this;
      }, i;

      function verb(n, f) {
        i[n] = o[n] ? function (v) {
          return (p = !p) ? {
            value: __await(o[n](v)),
            done: n === "return"
          } : f ? f(v) : v;
        } : f;
      }
    }

    function __asyncValues(o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m = o[Symbol.asyncIterator],
          i;
      return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () {
        return this;
      }, i);

      function verb(n) {
        i[n] = o[n] && function (v) {
          return new Promise(function (resolve, reject) {
            v = o[n](v), settle(resolve, reject, v.done, v.value);
          });
        };
      }

      function settle(resolve, reject, d, v) {
        Promise.resolve(v).then(function (v) {
          resolve({
            value: v,
            done: d
          });
        }, reject);
      }
    }

    function __makeTemplateObject(cooked, raw) {
      if (Object.defineProperty) {
        Object.defineProperty(cooked, "raw", {
          value: raw
        });
      } else {
        cooked.raw = raw;
      }

      return cooked;
    }

    ;

    function __importStar(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) for (var k in mod) {
        if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result["default"] = mod;
      return result;
    }

    function __importDefault(mod) {
      return mod && mod.__esModule ? mod : {
        "default": mod
      };
    }

    function __classPrivateFieldGet(receiver, privateMap) {
      if (!privateMap.has(receiver)) {
        throw new TypeError("attempted to get private field on non-instance");
      }

      return privateMap.get(receiver);
    }

    function __classPrivateFieldSet(receiver, privateMap, value) {
      if (!privateMap.has(receiver)) {
        throw new TypeError("attempted to set private field on non-instance");
      }

      privateMap.set(receiver, value);
      return value;
    }
    /***/

  },

  /***/
  "./src/app/_shared/globals.ts":
  /*!************************************!*\
    !*** ./src/app/_shared/globals.ts ***!
    \************************************/

  /*! exports provided: BACKEND_URL */

  /***/
  function srcApp_sharedGlobalsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "BACKEND_URL", function () {
      return BACKEND_URL;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var BACKEND_URL = "http://localhost:8080/api/";
    /***/
  },

  /***/
  "./src/app/app-routing.module.ts":
  /*!***************************************!*\
    !*** ./src/app/app-routing.module.ts ***!
    \***************************************/

  /*! exports provided: AppRoutingModule */

  /***/
  function srcAppAppRoutingModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function () {
      return AppRoutingModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/router */
    "./node_modules/@angular/router/fesm2015/router.js");
    /* harmony import */


    var _modules_core_pages_home_home_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./modules/core/pages/home/home.component */
    "./src/app/modules/core/pages/home/home.component.ts");
    /* harmony import */


    var _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./modules/core/components/layout/layout.component */
    "./src/app/modules/core/components/layout/layout.component.ts");
    /* harmony import */


    var _modules_core_pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./modules/core/pages/stations/stations.component */
    "./src/app/modules/core/pages/stations/stations.component.ts");
    /* harmony import */


    var _modules_core_pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./modules/core/pages/single-station/single-station.component */
    "./src/app/modules/core/pages/single-station/single-station.component.ts");
    /* harmony import */


    var _modules_core_pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ./modules/core/pages/statistics/statistics.component */
    "./src/app/modules/core/pages/statistics/statistics.component.ts");
    /* harmony import */


    var _modules_core_pages_about_about_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ./modules/core/pages/about/about.component */
    "./src/app/modules/core/pages/about/about.component.ts");

    var routes = [{
      path: "",
      component: _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _modules_core_pages_home_home_component__WEBPACK_IMPORTED_MODULE_3__["HomeComponent"]
      }]
    }, {
      path: "about",
      component: _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _modules_core_pages_about_about_component__WEBPACK_IMPORTED_MODULE_8__["AboutComponent"]
      }]
    }, {
      path: "stations",
      component: _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _modules_core_pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__["StationsComponent"]
      }, {
        path: ":stationId",
        component: _modules_core_pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }]
    }, {
      path: ":stationId",
      component: _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _modules_core_pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }]
    }, {
      path: "statistics",
      component: _modules_core_components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _modules_core_pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_7__["StatisticsComponent"]
      }, {
        path: "stations",
        component: _modules_core_pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__["StationsComponent"]
      }, {
        path: ":stationId",
        component: _modules_core_pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }]
    }];

    var AppRoutingModule = function AppRoutingModule() {
      _classCallCheck(this, AppRoutingModule);
    };

    AppRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes, {
        preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__["PreloadAllModules"]
      })],
      exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
    })], AppRoutingModule);
    /***/
  },

  /***/
  "./src/app/app.component.ts":
  /*!**********************************!*\
    !*** ./src/app/app.component.ts ***!
    \**********************************/

  /*! exports provided: AppComponent */

  /***/
  function srcAppAppComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppComponent", function () {
      return AppComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var AppComponent = function AppComponent() {
      _classCallCheck(this, AppComponent);
    };

    AppComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-root",
      template: "\n    <router-outlet></router-outlet>"
    })], AppComponent);
    /***/
  },

  /***/
  "./src/app/app.module.ts":
  /*!*******************************!*\
    !*** ./src/app/app.module.ts ***!
    \*******************************/

  /*! exports provided: AppModule */

  /***/
  function srcAppAppModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppModule", function () {
      return AppModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./app.component */
    "./src/app/app.component.ts");
    /* harmony import */


    var _app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./app-routing.module */
    "./src/app/app-routing.module.ts");
    /* harmony import */


    var _modules_core_core_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./modules/core/core.module */
    "./src/app/modules/core/core.module.ts");
    /* harmony import */


    var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/platform-browser */
    "./node_modules/@angular/platform-browser/fesm2015/platform-browser.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! @angular/platform-browser/animations */
    "./node_modules/@angular/platform-browser/fesm2015/animations.js");
    /* harmony import */


    var _angular_material_input__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! @angular/material/input */
    "./node_modules/@angular/material/esm2015/input.js");
    /* harmony import */


    var _angular_material_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @angular/material/button */
    "./node_modules/@angular/material/esm2015/button.js");
    /* harmony import */


    var _angular_material_select__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! @angular/material/select */
    "./node_modules/@angular/material/esm2015/select.js");
    /* harmony import */


    var _angular_material_radio__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! @angular/material/radio */
    "./node_modules/@angular/material/esm2015/radio.js");
    /* harmony import */


    var _angular_material_card__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! @angular/material/card */
    "./node_modules/@angular/material/esm2015/card.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/fesm2015/forms.js");

    var AppModule = function AppModule() {
      _classCallCheck(this, AppModule);
    };

    AppModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_5__["NgModule"])({
      declarations: [_app_component__WEBPACK_IMPORTED_MODULE_1__["AppComponent"]],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["BrowserModule"], _modules_core_core_module__WEBPACK_IMPORTED_MODULE_3__["CoreModule"], _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"], _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_6__["BrowserAnimationsModule"], _angular_material_input__WEBPACK_IMPORTED_MODULE_7__["MatInputModule"], _angular_material_button__WEBPACK_IMPORTED_MODULE_8__["MatButtonModule"], _angular_material_select__WEBPACK_IMPORTED_MODULE_9__["MatSelectModule"], _angular_material_radio__WEBPACK_IMPORTED_MODULE_10__["MatRadioModule"], _angular_material_card__WEBPACK_IMPORTED_MODULE_11__["MatCardModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_12__["ReactiveFormsModule"]],
      providers: [],
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_1__["AppComponent"]]
    })], AppModule);
    /***/
  },

  /***/
  "./src/app/modules/core/components/header/header.component.scss":
  /*!**********************************************************************!*\
    !*** ./src/app/modules/core/components/header/header.component.scss ***!
    \**********************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreComponentsHeaderHeaderComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#navbarResponsive {\n  font-size: 30px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL2NvbXBvbmVudHMvaGVhZGVyL0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxcY29tcG9uZW50c1xcaGVhZGVyXFxoZWFkZXIuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxlQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9tb2R1bGVzL2NvcmUvY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiI25hdmJhclJlc3BvbnNpdmUge1xyXG4gIGZvbnQtc2l6ZTogMzBweDtcclxufVxyXG4iLCIjbmF2YmFyUmVzcG9uc2l2ZSB7XG4gIGZvbnQtc2l6ZTogMzBweDtcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/modules/core/components/header/header.component.ts":
  /*!********************************************************************!*\
    !*** ./src/app/modules/core/components/header/header.component.ts ***!
    \********************************************************************/

  /*! exports provided: CoreHeaderComponent */

  /***/
  function srcAppModulesCoreComponentsHeaderHeaderComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CoreHeaderComponent", function () {
      return CoreHeaderComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var CoreHeaderComponent = function CoreHeaderComponent() {
      _classCallCheck(this, CoreHeaderComponent);
    };

    CoreHeaderComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-header",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./header.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/header/header.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./header.component.scss */
      "./src/app/modules/core/components/header/header.component.scss"))["default"]]
    })], CoreHeaderComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/components/layout/layout.component.scss":
  /*!**********************************************************************!*\
    !*** ./src/app/modules/core/components/layout/layout.component.scss ***!
    \**********************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreComponentsLayoutLayoutComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#content {\n  min-height: 300px;\n  margin: 110px 200px 200px;\n}\n\n#footer_text {\n  text-align: center;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL2NvbXBvbmVudHMvbGF5b3V0L0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxcY29tcG9uZW50c1xcbGF5b3V0XFxsYXlvdXQuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS9jb21wb25lbnRzL2xheW91dC9sYXlvdXQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBQTtFQUNBLHlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxrQkFBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL2NvbXBvbmVudHMvbGF5b3V0L2xheW91dC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIiNjb250ZW50IHtcclxuICBtaW4taGVpZ2h0OiAzMDBweDtcclxuICBtYXJnaW46IDExMHB4IDIwMHB4IDIwMHB4O1xyXG59XHJcblxyXG4jZm9vdGVyX3RleHQge1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG4iLCIjY29udGVudCB7XG4gIG1pbi1oZWlnaHQ6IDMwMHB4O1xuICBtYXJnaW46IDExMHB4IDIwMHB4IDIwMHB4O1xufVxuXG4jZm9vdGVyX3RleHQge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/components/layout/layout.component.ts":
  /*!********************************************************************!*\
    !*** ./src/app/modules/core/components/layout/layout.component.ts ***!
    \********************************************************************/

  /*! exports provided: CoreLayoutComponent */

  /***/
  function srcAppModulesCoreComponentsLayoutLayoutComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CoreLayoutComponent", function () {
      return CoreLayoutComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var CoreLayoutComponent = function CoreLayoutComponent() {
      _classCallCheck(this, CoreLayoutComponent);
    };

    CoreLayoutComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-layout",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./layout.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/components/layout/layout.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./layout.component.scss */
      "./src/app/modules/core/components/layout/layout.component.scss"))["default"]]
    })], CoreLayoutComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/core-routing.module.ts":
  /*!*****************************************************!*\
    !*** ./src/app/modules/core/core-routing.module.ts ***!
    \*****************************************************/

  /*! exports provided: CoreRoutingModule */

  /***/
  function srcAppModulesCoreCoreRoutingModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CoreRoutingModule", function () {
      return CoreRoutingModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/router */
    "./node_modules/@angular/router/fesm2015/router.js");
    /* harmony import */


    var _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./components/layout/layout.component */
    "./src/app/modules/core/components/layout/layout.component.ts");
    /* harmony import */


    var _pages_home_home_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./pages/home/home.component */
    "./src/app/modules/core/pages/home/home.component.ts");
    /* harmony import */


    var _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./pages/stations/stations.component */
    "./src/app/modules/core/pages/stations/stations.component.ts");
    /* harmony import */


    var _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./pages/single-station/single-station.component */
    "./src/app/modules/core/pages/single-station/single-station.component.ts");
    /* harmony import */


    var _pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ./pages/statistics/statistics.component */
    "./src/app/modules/core/pages/statistics/statistics.component.ts");
    /* harmony import */


    var _pages_about_about_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ./pages/about/about.component */
    "./src/app/modules/core/pages/about/about.component.ts");
    /* harmony import */


    var _pages_suspicious_behaviour_suspicious_behaviour_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! ./pages/suspicious-behaviour/suspicious-behaviour.component */
    "./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.ts");

    var routes = [{
      path: "",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_home_home_component__WEBPACK_IMPORTED_MODULE_4__["HomeComponent"]
      }]
    }, {
      path: "statistics",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_7__["StatisticsComponent"]
      }]
    }, {
      path: "suspicious",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_suspicious_behaviour_suspicious_behaviour_component__WEBPACK_IMPORTED_MODULE_9__["SuspiciousBehaviourComponent"]
      }, {
        path: ":stationId",
        component: _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }, {
        path: "stations",
        component: _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__["StationsComponent"]
      }]
    }, {
      path: "about",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_about_about_component__WEBPACK_IMPORTED_MODULE_8__["AboutComponent"]
      }]
    }, {
      path: "stations",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_5__["StationsComponent"]
      }, {
        path: ":stationId",
        component: _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }]
    }, {
      path: ":stationId",
      component: _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_3__["CoreLayoutComponent"],
      children: [{
        path: "",
        component: _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_6__["SingleStationComponent"]
      }]
    }];

    var CoreRoutingModule = function CoreRoutingModule() {
      _classCallCheck(this, CoreRoutingModule);
    };

    CoreRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes)],
      exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
    })], CoreRoutingModule);
    /***/
  },

  /***/
  "./src/app/modules/core/core.module.ts":
  /*!*********************************************!*\
    !*** ./src/app/modules/core/core.module.ts ***!
    \*********************************************/

  /*! exports provided: CoreModule */

  /***/
  function srcAppModulesCoreCoreModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CoreModule", function () {
      return CoreModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _pages_home_home_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./pages/home/home.component */
    "./src/app/modules/core/pages/home/home.component.ts");
    /* harmony import */


    var _core_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./core-routing.module */
    "./src/app/modules/core/core-routing.module.ts");
    /* harmony import */


    var _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./components/layout/layout.component */
    "./src/app/modules/core/components/layout/layout.component.ts");
    /* harmony import */


    var _components_header_header_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./components/header/header.component */
    "./src/app/modules/core/components/header/header.component.ts");
    /* harmony import */


    var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! @angular/common */
    "./node_modules/@angular/common/fesm2015/common.js");
    /* harmony import */


    var _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ./pages/stations/stations.component */
    "./src/app/modules/core/pages/stations/stations.component.ts");
    /* harmony import */


    var _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ./services/stationsAPIservice */
    "./src/app/modules/core/services/stationsAPIservice.ts");
    /* harmony import */


    var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! @angular/common/http */
    "./node_modules/@angular/common/fesm2015/http.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/fesm2015/forms.js");
    /* harmony import */


    var _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! ./services/inspectionsAPIservice */
    "./src/app/modules/core/services/inspectionsAPIservice.ts");
    /* harmony import */


    var _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! ./pages/single-station/single-station.component */
    "./src/app/modules/core/pages/single-station/single-station.component.ts");
    /* harmony import */


    var _material_angular_material_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
    /*! ../material/angular-material.module */
    "./src/app/modules/material/angular-material.module.ts");
    /* harmony import */


    var _types_material_nav_nav_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
    /*! ./types/material/nav/nav.component */
    "./src/app/modules/core/types/material/nav/nav.component.ts");
    /* harmony import */


    var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
    /*! @angular/cdk/layout */
    "./node_modules/@angular/cdk/esm2015/layout.js");
    /* harmony import */


    var _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
    /*! @angular/material/toolbar */
    "./node_modules/@angular/material/esm2015/toolbar.js");
    /* harmony import */


    var _angular_material_button__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
    /*! @angular/material/button */
    "./node_modules/@angular/material/esm2015/button.js");
    /* harmony import */


    var _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
    /*! @angular/material/sidenav */
    "./node_modules/@angular/material/esm2015/sidenav.js");
    /* harmony import */


    var _angular_material_icon__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
    /*! @angular/material/icon */
    "./node_modules/@angular/material/esm2015/icon.js");
    /* harmony import */


    var _angular_material_list__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
    /*! @angular/material/list */
    "./node_modules/@angular/material/esm2015/list.js");
    /* harmony import */


    var _types_material_mdb_btn_mdb_btn_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
    /*! ./types/material/mdb-btn/mdb-btn.component */
    "./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.ts");
    /* harmony import */


    var _angular_material_input__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
    /*! @angular/material/input */
    "./node_modules/@angular/material/esm2015/input.js");
    /* harmony import */


    var _angular_material_select__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
    /*! @angular/material/select */
    "./node_modules/@angular/material/esm2015/select.js");
    /* harmony import */


    var _angular_material_radio__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
    /*! @angular/material/radio */
    "./node_modules/@angular/material/esm2015/radio.js");
    /* harmony import */


    var _angular_material_card__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(
    /*! @angular/material/card */
    "./node_modules/@angular/material/esm2015/card.js");
    /* harmony import */


    var _types_material_mdb_waves_effect_mdb_waves_effect_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(
    /*! ./types/material/mdb-waves-effect/mdb-waves-effect.component */
    "./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.ts");
    /* harmony import */


    var _pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(
    /*! ./pages/statistics/statistics.component */
    "./src/app/modules/core/pages/statistics/statistics.component.ts");
    /* harmony import */


    var _types_material_material_header_material_header_component__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(
    /*! ./types/material/material-header/material-header.component */
    "./src/app/modules/core/types/material/material-header/material-header.component.ts");
    /* harmony import */


    var _pages_about_about_component__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(
    /*! ./pages/about/about.component */
    "./src/app/modules/core/pages/about/about.component.ts");
    /* harmony import */


    var _types_material_mat_paginator_mat_paginator_component__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(
    /*! ./types/material/mat-paginator/mat-paginator.component */
    "./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.ts");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _types_material_mat_table_mat_table_component__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(
    /*! ./types/material/mat-table/mat-table.component */
    "./src/app/modules/core/types/material/mat-table/mat-table.component.ts");
    /* harmony import */


    var _types_material_mat_header_cell_mat_header_cell_component__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(
    /*! ./types/material/mat-header-cell/mat-header-cell.component */
    "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.ts");
    /* harmony import */


    var _types_material_mat_cell_mat_cell_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(
    /*! ./types/material/mat-cell/mat-cell.component */
    "./src/app/modules/core/types/material/mat-cell/mat-cell.component.ts");
    /* harmony import */


    var _types_material_mat_column_def_mat_column_def_component__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(
    /*! ./types/material/mat-column-def/mat-column-def.component */
    "./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.ts");
    /* harmony import */


    var _types_material_mat_header_row_mat_header_row_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(
    /*! ./types/material/mat-header-row/mat-header-row.component */
    "./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.ts");
    /* harmony import */


    var _types_material_mat_row_mat_row_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(
    /*! ./types/material/mat-row/mat-row.component */
    "./src/app/modules/core/types/material/mat-row/mat-row.component.ts");
    /* harmony import */


    var ng_apexcharts__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(
    /*! ng-apexcharts */
    "./node_modules/ng-apexcharts/fesm2015/ng-apexcharts.js");
    /* harmony import */


    var _pages_suspicious_behaviour_suspicious_behaviour_component__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(
    /*! ./pages/suspicious-behaviour/suspicious-behaviour.component */
    "./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.ts");
    /* harmony import */


    var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(
    /*! @angular/material/progress-spinner */
    "./node_modules/@angular/material/esm2015/progress-spinner.js");
    /* harmony import */


    var _types_pipes_ZeroToDash_pipe__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(
    /*! ./types/pipes/ZeroToDash.pipe */
    "./src/app/modules/core/types/pipes/ZeroToDash.pipe.ts");

    var CoreModule = function CoreModule() {
      _classCallCheck(this, CoreModule);
    };

    CoreModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_pages_home_home_component__WEBPACK_IMPORTED_MODULE_2__["HomeComponent"], _components_layout_layout_component__WEBPACK_IMPORTED_MODULE_4__["CoreLayoutComponent"], _components_header_header_component__WEBPACK_IMPORTED_MODULE_5__["CoreHeaderComponent"], _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_7__["StationsComponent"], _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_12__["SingleStationComponent"], _types_material_nav_nav_component__WEBPACK_IMPORTED_MODULE_14__["NavComponent"], _types_pipes_ZeroToDash_pipe__WEBPACK_IMPORTED_MODULE_43__["ZeroToDashPipe"], _types_material_mdb_btn_mdb_btn_component__WEBPACK_IMPORTED_MODULE_21__["MdbBtnComponent"], _types_material_mdb_waves_effect_mdb_waves_effect_component__WEBPACK_IMPORTED_MODULE_26__["MdbWavesEffectComponent"], _pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_27__["StatisticsComponent"], _types_material_material_header_material_header_component__WEBPACK_IMPORTED_MODULE_28__["MaterialHeaderComponent"], _pages_about_about_component__WEBPACK_IMPORTED_MODULE_29__["AboutComponent"], _types_material_mat_paginator_mat_paginator_component__WEBPACK_IMPORTED_MODULE_30__["MatPaginatorComponent"], _types_material_mat_table_mat_table_component__WEBPACK_IMPORTED_MODULE_34__["MatTableComponent"], _types_material_mat_header_cell_mat_header_cell_component__WEBPACK_IMPORTED_MODULE_35__["MatHeaderCellComponent"], _types_material_mat_cell_mat_cell_component__WEBPACK_IMPORTED_MODULE_36__["MatCellComponent"], _types_material_mat_column_def_mat_column_def_component__WEBPACK_IMPORTED_MODULE_37__["MatColumnDefComponent"], _types_material_mat_header_row_mat_header_row_component__WEBPACK_IMPORTED_MODULE_38__["MatHeaderRowComponent"], _types_material_mat_row_mat_row_component__WEBPACK_IMPORTED_MODULE_39__["MatRowComponent"], _pages_suspicious_behaviour_suspicious_behaviour_component__WEBPACK_IMPORTED_MODULE_41__["SuspiciousBehaviourComponent"]],
      imports: [_core_routing_module__WEBPACK_IMPORTED_MODULE_3__["CoreRoutingModule"], _angular_common__WEBPACK_IMPORTED_MODULE_6__["CommonModule"], _angular_common_http__WEBPACK_IMPORTED_MODULE_9__["HttpClientModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__["ReactiveFormsModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__["FormsModule"], _material_angular_material_module__WEBPACK_IMPORTED_MODULE_13__["AngularMaterialModule"], _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_15__["LayoutModule"], _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_16__["MatToolbarModule"], _angular_material_button__WEBPACK_IMPORTED_MODULE_17__["MatButtonModule"], _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_18__["MatSidenavModule"], _angular_material_icon__WEBPACK_IMPORTED_MODULE_19__["MatIconModule"], _angular_material_list__WEBPACK_IMPORTED_MODULE_20__["MatListModule"], _angular_material_input__WEBPACK_IMPORTED_MODULE_22__["MatInputModule"], _angular_material_select__WEBPACK_IMPORTED_MODULE_23__["MatSelectModule"], _angular_material_radio__WEBPACK_IMPORTED_MODULE_24__["MatRadioModule"], _angular_material_card__WEBPACK_IMPORTED_MODULE_25__["MatCardModule"], _angular_material_table__WEBPACK_IMPORTED_MODULE_31__["MatTableModule"], _angular_material_paginator__WEBPACK_IMPORTED_MODULE_32__["MatPaginatorModule"], _angular_material_sort__WEBPACK_IMPORTED_MODULE_33__["MatSortModule"], ng_apexcharts__WEBPACK_IMPORTED_MODULE_40__["NgApexchartsModule"], _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_42__["MatProgressSpinnerModule"]],
      providers: [{
        provide: "StationsAPIService",
        useClass: _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_8__["StationsAPIService"]
      }, {
        provide: "InspectionsAPIService",
        useClass: _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_11__["InspectionsAPIService"]
      }],
      bootstrap: [_pages_home_home_component__WEBPACK_IMPORTED_MODULE_2__["HomeComponent"], _pages_stations_stations_component__WEBPACK_IMPORTED_MODULE_7__["StationsComponent"], _pages_about_about_component__WEBPACK_IMPORTED_MODULE_29__["AboutComponent"], _pages_single_station_single_station_component__WEBPACK_IMPORTED_MODULE_12__["SingleStationComponent"], _pages_statistics_statistics_component__WEBPACK_IMPORTED_MODULE_27__["StatisticsComponent"], _pages_suspicious_behaviour_suspicious_behaviour_component__WEBPACK_IMPORTED_MODULE_41__["SuspiciousBehaviourComponent"]]
    })], CoreModule);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/about/about.component.scss":
  /*!***************************************************************!*\
    !*** ./src/app/modules/core/pages/about/about.component.scss ***!
    \***************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesAboutAboutComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#section1 {\n  padding-top: 50px;\n  width: 700px;\n}\n\n#section2 {\n  padding-top: 50px;\n  width: 700px;\n}\n\n#section3 {\n  padding-top: 50px;\n  width: 700px;\n}\n\n#uvod {\n  width: 900px;\n}\n\n#info {\n  width: 600px;\n  float: left;\n}\n\n#xml {\n  width: 400px;\n}\n\n#stk_icon {\n  overflow: hidden;\n  padding-left: 50px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL2Fib3V0L0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxccGFnZXNcXGFib3V0XFxhYm91dC5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL2Fib3V0L2Fib3V0LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsaUJBQUE7RUFDQSxZQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtFQUNBLFlBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLFlBQUE7QUNDRjs7QURFQTtFQUNFLGdCQUFBO0VBQ0Esa0JBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS9wYWdlcy9hYm91dC9hYm91dC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIiNzZWN0aW9uMSB7XHJcbiAgcGFkZGluZy10b3A6IDUwcHg7XHJcbiAgd2lkdGg6IDcwMHB4O1xyXG59XHJcblxyXG4jc2VjdGlvbjIge1xyXG4gIHBhZGRpbmctdG9wOiA1MHB4O1xyXG4gIHdpZHRoOiA3MDBweDtcclxufVxyXG5cclxuI3NlY3Rpb24zIHtcclxuICBwYWRkaW5nLXRvcDogNTBweDtcclxuICB3aWR0aDogNzAwcHg7XHJcbn1cclxuXHJcbiN1dm9kIHtcclxuICB3aWR0aDogOTAwcHg7XHJcbn1cclxuXHJcbiNpbmZvIHtcclxuICB3aWR0aDogNjAwcHg7XHJcbiAgZmxvYXQ6IGxlZnQ7XHJcbn1cclxuXHJcbiN4bWwge1xyXG4gIHdpZHRoOiA0MDBweDtcclxufVxyXG5cclxuI3N0a19pY29uIHtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gIHBhZGRpbmctbGVmdDogNTBweDtcclxufVxyXG4iLCIjc2VjdGlvbjEge1xuICBwYWRkaW5nLXRvcDogNTBweDtcbiAgd2lkdGg6IDcwMHB4O1xufVxuXG4jc2VjdGlvbjIge1xuICBwYWRkaW5nLXRvcDogNTBweDtcbiAgd2lkdGg6IDcwMHB4O1xufVxuXG4jc2VjdGlvbjMge1xuICBwYWRkaW5nLXRvcDogNTBweDtcbiAgd2lkdGg6IDcwMHB4O1xufVxuXG4jdXZvZCB7XG4gIHdpZHRoOiA5MDBweDtcbn1cblxuI2luZm8ge1xuICB3aWR0aDogNjAwcHg7XG4gIGZsb2F0OiBsZWZ0O1xufVxuXG4jeG1sIHtcbiAgd2lkdGg6IDQwMHB4O1xufVxuXG4jc3RrX2ljb24ge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBwYWRkaW5nLWxlZnQ6IDUwcHg7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/about/about.component.ts":
  /*!*************************************************************!*\
    !*** ./src/app/modules/core/pages/about/about.component.ts ***!
    \*************************************************************/

  /*! exports provided: AboutComponent */

  /***/
  function srcAppModulesCorePagesAboutAboutComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AboutComponent", function () {
      return AboutComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var AboutComponent = function AboutComponent() {
      _classCallCheck(this, AboutComponent);
    };

    AboutComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-about",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./about.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/about/about.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./about.component.scss */
      "./src/app/modules/core/pages/about/about.component.scss"))["default"]]
    })], AboutComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/home/home.component.scss":
  /*!*************************************************************!*\
    !*** ./src/app/modules/core/pages/home/home.component.scss ***!
    \*************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesHomeHomeComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "table.fixed {\n  table-layout: fixed;\n}\n\ntable.fixed td {\n  overflow: hidden;\n}\n\n#info {\n  width: 600px;\n  float: left;\n}\n\n#xml {\n  width: 400px;\n}\n\n#stk_icon {\n  overflow: hidden;\n  padding-left: 50px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL2hvbWUvQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFxwYWdlc1xcaG9tZVxcaG9tZS5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL2hvbWUvaG9tZS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLG1CQUFBO0FDQ0Y7O0FERUE7RUFDRSxnQkFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLFlBQUE7QUNDRjs7QURFQTtFQUNFLGdCQUFBO0VBQ0Esa0JBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS9wYWdlcy9ob21lL2hvbWUuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJ0YWJsZS5maXhlZCB7XHJcbiAgdGFibGUtbGF5b3V0OiBmaXhlZDtcclxufVxyXG5cclxudGFibGUuZml4ZWQgdGQge1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbn1cclxuXHJcbiNpbmZvIHtcclxuICB3aWR0aDogNjAwcHg7XHJcbiAgZmxvYXQ6IGxlZnQ7XHJcbn1cclxuXHJcbiN4bWwge1xyXG4gIHdpZHRoOiA0MDBweDtcclxufVxyXG5cclxuI3N0a19pY29uIHtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gIHBhZGRpbmctbGVmdDogNTBweDtcclxufVxyXG4iLCJ0YWJsZS5maXhlZCB7XG4gIHRhYmxlLWxheW91dDogZml4ZWQ7XG59XG5cbnRhYmxlLmZpeGVkIHRkIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuI2luZm8ge1xuICB3aWR0aDogNjAwcHg7XG4gIGZsb2F0OiBsZWZ0O1xufVxuXG4jeG1sIHtcbiAgd2lkdGg6IDQwMHB4O1xufVxuXG4jc3RrX2ljb24ge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBwYWRkaW5nLWxlZnQ6IDUwcHg7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/home/home.component.ts":
  /*!***********************************************************!*\
    !*** ./src/app/modules/core/pages/home/home.component.ts ***!
    \***********************************************************/

  /*! exports provided: HomeComponent */

  /***/
  function srcAppModulesCorePagesHomeHomeComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "HomeComponent", function () {
      return HomeComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var HomeComponent = function HomeComponent() {
      _classCallCheck(this, HomeComponent);
    };

    HomeComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-home",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./home.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/home/home.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./home.component.scss */
      "./src/app/modules/core/pages/home/home.component.scss"))["default"]]
    })], HomeComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/single-station/single-station.component.scss":
  /*!*********************************************************************************!*\
    !*** ./src/app/modules/core/pages/single-station/single-station.component.scss ***!
    \*********************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesSingleStationSingleStationComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#info {\n  width: 500px;\n  float: left;\n}\n\n#stat {\n  overflow: hidden;\n  padding-left: 50px;\n}\n\n#card {\n  padding-top: 20px;\n}\n\n#total {\n  padding-top: 20px;\n  padding-bottom: 20px;\n}\n\n#column_chart {\n  padding-top: 80px;\n}\n\n#bar_chart {\n  padding-top: 80px;\n}\n\n#price {\n  padding-top: 80px;\n}\n\n#note {\n  padding-top: 80px;\n  width: 200px;\n}\n\n#hours {\n  padding-left: 10px;\n  padding-bottom: 30px;\n}\n\n#suspiciousTable {\n  padding-top: 80px;\n}\n\n#pie_chart_brand {\n  padding-top: 80px;\n}\n\n#hoursVerified {\n  color: #20bf20;\n}\n\n#datesVerified {\n  color: #20bf20;\n}\n\n#densVerified {\n  color: #20bf20;\n}\n\n#hoursWarning {\n  color: #ec922e;\n}\n\n#datesWarning {\n  color: #ec922e;\n}\n\n#densWarning {\n  color: #ec922e;\n}\n\n#hoursError {\n  color: #900a0a;\n}\n\n#datesError {\n  color: #900a0a;\n}\n\n#densError {\n  color: #900a0a;\n}\n\n#anomaly {\n  padding-bottom: 30px;\n}\n\n.table_header {\n  padding-left: 35px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3NpbmdsZS1zdGF0aW9uL0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxccGFnZXNcXHNpbmdsZS1zdGF0aW9uXFxzaW5nbGUtc3RhdGlvbi5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3NpbmdsZS1zdGF0aW9uL3NpbmdsZS1zdGF0aW9uLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsWUFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLGdCQUFBO0VBQ0Esa0JBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtFQUNBLG9CQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsaUJBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtFQUNBLFlBQUE7QUNDRjs7QURFQTtFQUNFLGtCQUFBO0VBQ0Esb0JBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0Usb0JBQUE7QUNDRjs7QURFQTtFQUNFLGtCQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9tb2R1bGVzL2NvcmUvcGFnZXMvc2luZ2xlLXN0YXRpb24vc2luZ2xlLXN0YXRpb24uY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIjaW5mbyB7XHJcbiAgd2lkdGg6IDUwMHB4O1xyXG4gIGZsb2F0OiBsZWZ0O1xyXG59XHJcblxyXG4jc3RhdCB7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICBwYWRkaW5nLWxlZnQ6IDUwcHg7XHJcbn1cclxuXHJcbiNjYXJkIHtcclxuICBwYWRkaW5nLXRvcDogMjBweDtcclxufVxyXG5cclxuI3RvdGFsIHtcclxuICBwYWRkaW5nLXRvcDogMjBweDtcclxuICBwYWRkaW5nLWJvdHRvbTogMjBweDtcclxufVxyXG5cclxuI2NvbHVtbl9jaGFydCB7XHJcbiAgcGFkZGluZy10b3A6IDgwcHg7XHJcbn1cclxuXHJcbiNiYXJfY2hhcnQge1xyXG4gIHBhZGRpbmctdG9wOiA4MHB4O1xyXG59XHJcblxyXG4jcHJpY2Uge1xyXG4gIHBhZGRpbmctdG9wOiA4MHB4O1xyXG59XHJcblxyXG4jbm90ZSB7XHJcbiAgcGFkZGluZy10b3A6IDgwcHg7XHJcbiAgd2lkdGg6IDIwMHB4O1xyXG59XHJcblxyXG4jaG91cnMge1xyXG4gIHBhZGRpbmctbGVmdDogMTBweDtcclxuICBwYWRkaW5nLWJvdHRvbTogMzBweDtcclxufVxyXG5cclxuI3N1c3BpY2lvdXNUYWJsZSB7XHJcbiAgcGFkZGluZy10b3A6IDgwcHg7XHJcbn1cclxuXHJcbiNwaWVfY2hhcnRfYnJhbmQge1xyXG4gIHBhZGRpbmctdG9wOiA4MHB4O1xyXG59XHJcblxyXG4jaG91cnNWZXJpZmllZCB7XHJcbiAgY29sb3I6IHJnYigzMiwgMTkxLCAzMik7XHJcbn1cclxuXHJcbiNkYXRlc1ZlcmlmaWVkIHtcclxuICBjb2xvcjogcmdiKDMyLCAxOTEsIDMyKTtcclxufVxyXG5cclxuI2RlbnNWZXJpZmllZCB7XHJcbiAgY29sb3I6IHJnYigzMiwgMTkxLCAzMik7XHJcbn1cclxuXHJcbiNob3Vyc1dhcm5pbmcge1xyXG4gIGNvbG9yOiByZ2IoMjM2LCAxNDYsIDQ2KTtcclxufVxyXG5cclxuI2RhdGVzV2FybmluZyB7XHJcbiAgY29sb3I6IHJnYigyMzYsIDE0NiwgNDYpO1xyXG59XHJcblxyXG4jZGVuc1dhcm5pbmcge1xyXG4gIGNvbG9yOiByZ2IoMjM2LCAxNDYsIDQ2KTtcclxufVxyXG5cclxuI2hvdXJzRXJyb3Ige1xyXG4gIGNvbG9yOiByZ2IoMTQ0LCAxMCwgMTApO1xyXG59XHJcblxyXG4jZGF0ZXNFcnJvciB7XHJcbiAgY29sb3I6IHJnYigxNDQsIDEwLCAxMCk7XHJcbn1cclxuXHJcbiNkZW5zRXJyb3Ige1xyXG4gIGNvbG9yOiByZ2IoMTQ0LCAxMCwgMTApO1xyXG59XHJcblxyXG4jYW5vbWFseSB7XHJcbiAgcGFkZGluZy1ib3R0b206IDMwcHg7XHJcbn1cclxuXHJcbi50YWJsZV9oZWFkZXJ7XHJcbiAgcGFkZGluZy1sZWZ0OiAzNXB4O1xyXG59XHJcbiIsIiNpbmZvIHtcbiAgd2lkdGg6IDUwMHB4O1xuICBmbG9hdDogbGVmdDtcbn1cblxuI3N0YXQge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBwYWRkaW5nLWxlZnQ6IDUwcHg7XG59XG5cbiNjYXJkIHtcbiAgcGFkZGluZy10b3A6IDIwcHg7XG59XG5cbiN0b3RhbCB7XG4gIHBhZGRpbmctdG9wOiAyMHB4O1xuICBwYWRkaW5nLWJvdHRvbTogMjBweDtcbn1cblxuI2NvbHVtbl9jaGFydCB7XG4gIHBhZGRpbmctdG9wOiA4MHB4O1xufVxuXG4jYmFyX2NoYXJ0IHtcbiAgcGFkZGluZy10b3A6IDgwcHg7XG59XG5cbiNwcmljZSB7XG4gIHBhZGRpbmctdG9wOiA4MHB4O1xufVxuXG4jbm90ZSB7XG4gIHBhZGRpbmctdG9wOiA4MHB4O1xuICB3aWR0aDogMjAwcHg7XG59XG5cbiNob3VycyB7XG4gIHBhZGRpbmctbGVmdDogMTBweDtcbiAgcGFkZGluZy1ib3R0b206IDMwcHg7XG59XG5cbiNzdXNwaWNpb3VzVGFibGUge1xuICBwYWRkaW5nLXRvcDogODBweDtcbn1cblxuI3BpZV9jaGFydF9icmFuZCB7XG4gIHBhZGRpbmctdG9wOiA4MHB4O1xufVxuXG4jaG91cnNWZXJpZmllZCB7XG4gIGNvbG9yOiAjMjBiZjIwO1xufVxuXG4jZGF0ZXNWZXJpZmllZCB7XG4gIGNvbG9yOiAjMjBiZjIwO1xufVxuXG4jZGVuc1ZlcmlmaWVkIHtcbiAgY29sb3I6ICMyMGJmMjA7XG59XG5cbiNob3Vyc1dhcm5pbmcge1xuICBjb2xvcjogI2VjOTIyZTtcbn1cblxuI2RhdGVzV2FybmluZyB7XG4gIGNvbG9yOiAjZWM5MjJlO1xufVxuXG4jZGVuc1dhcm5pbmcge1xuICBjb2xvcjogI2VjOTIyZTtcbn1cblxuI2hvdXJzRXJyb3Ige1xuICBjb2xvcjogIzkwMGEwYTtcbn1cblxuI2RhdGVzRXJyb3Ige1xuICBjb2xvcjogIzkwMGEwYTtcbn1cblxuI2RlbnNFcnJvciB7XG4gIGNvbG9yOiAjOTAwYTBhO1xufVxuXG4jYW5vbWFseSB7XG4gIHBhZGRpbmctYm90dG9tOiAzMHB4O1xufVxuXG4udGFibGVfaGVhZGVyIHtcbiAgcGFkZGluZy1sZWZ0OiAzNXB4O1xufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/single-station/single-station.component.ts":
  /*!*******************************************************************************!*\
    !*** ./src/app/modules/core/pages/single-station/single-station.component.ts ***!
    \*******************************************************************************/

  /*! exports provided: SingleStationComponent */

  /***/
  function srcAppModulesCorePagesSingleStationSingleStationComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "SingleStationComponent", function () {
      return SingleStationComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../../services/stationsAPIservice */
    "./src/app/modules/core/services/stationsAPIservice.ts");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/router */
    "./node_modules/@angular/router/fesm2015/router.js");
    /* harmony import */


    var _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../types/inspectionsInterface */
    "./src/app/modules/core/types/inspectionsInterface.ts");
    /* harmony import */


    var _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../../services/inspectionsAPIservice */
    "./src/app/modules/core/services/inspectionsAPIservice.ts");
    /* harmony import */


    var _types_stationsForm__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../../types/stationsForm */
    "./src/app/modules/core/types/stationsForm.ts");

    function parseWorkingHours(workingHoursString) {
      var workingHours = [];
      workingHoursString.split(', ').forEach(function (day) {
        workingHours.push({
          key: day.split(' ')[0],
          value: day.split(' ')[1]
        });
      });
      return workingHours;
    }

    function compare(a, b) {
      if (new Date(a.inspectionDate).getHours() > new Date(b.inspectionDate).getHours()) return 1;
      if (new Date(b.inspectionDate).getHours() > new Date(a.inspectionDate).getHours()) return -1;
      return 0;
    }

    function countSuspiciousDays(inspections) {
      var aprxCountByWeekday = {};
      var result = [];
      var res = [];

      var _loop = function _loop(i) {
        aprxCountByWeekday[i] = inspections.filter(function (inspection) {
          return new Date(inspection.inspectionDate).getDay() == i;
        }).length / 52;
      };

      for (var i = 0; i <= 6; i++) {
        _loop(i);
      }

      inspections.forEach(function (inspection) {
        var date = new Date(inspection.inspectionDate);
        result.push(new Date(date.getFullYear(), date.getMonth(), date.getDate()));
      });
      var days = result.reduce(function (a, c) {
        return a[c] = (a[c] || 0) + 1, a;
      }, Object.create(null));
      var items = Object.keys(days).map(function (key) {
        return [key, days[key]];
      });
      items.forEach(function (day) {
        if (aprxCountByWeekday[new Date(day[0]).getDay()] < day[1] * 0.6) res.push(new Date(day[0]));
      });
      return res;
    }

    function countInvalidDates(inspections) {
      var result = 0;
      inspections.forEach(function (inspection) {
        var date = new Date(inspection.firstRegistrationDate);
        if (date.getFullYear() < 1917) result++;
      });
      return result;
    }

    function getPopularBrands(inspections) {
      var brands = [];
      inspections.forEach(function (inspection) {
        brands.push(inspection.vehicleBrand);
      });
      var popular = brands.reduce(function (a, c) {
        return a[c] = (a[c] || 0) + 1, a;
      }, Object.create(null));
      var items = Object.keys(popular).map(function (key) {
        return [key, popular[key]];
      });
      items = items.sort(function (first, second) {
        return second[1] - first[1];
      });
      return items.slice(0, items.length > 12 ? 12 : items.length);
    }

    function countOutOfWorkingHours(workingHours, inspections) {
      var result = 0;
      var days = {};

      for (var i = 0; i < workingHours.length; i++) {
        if (i == 6) days[0] = workingHours[i].value;else days[i + 1] = workingHours[i].value;
      }

      inspections.forEach(function (inspection) {
        var date = new Date(inspection.inspectionDate);
        if (days[date.getDay()] == undefined) result++;else {
          var match = days[date.getDay()].match(/(\d):(\d\d)-(\d\d):(\d\d)/);
          var minH = match[1];
          var maxH = match[3];
          var maxM = match[4];
          if (date.getHours() < minH || date.getHours() > maxH) result++;else if (date.getHours() == maxH && date.getMinutes() >= maxM) result++;
        }
      });
      return result;
    }

    var SingleStationComponent = /*#__PURE__*/function () {
      function SingleStationComponent(activatedRoute, router, stationsService, inspectionsService) {
        _classCallCheck(this, SingleStationComponent);

        this.activatedRoute = activatedRoute;
        this.router = router;
        this.stationsService = stationsService;
        this.inspectionsService = inspectionsService;
        this.station = new _types_stationsForm__WEBPACK_IMPORTED_MODULE_7__["StationsForm"]();
        this.inspections = new Array();
        this.workingHours = [];
        this.outOfWorkingHours = 0;
        this.invalidDates = 0;
        this.popularBrands = [];
        this.suspiciousDays = [];
        this.pieOptions = {
          series: [0, 0, 0],
          chart: {
            width: 380,
            type: "pie"
          },
          labels: ["Způsobilé", "Částečně způsobilé", "Nezpůsobilé"],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }]
        };
        this.brandOptions = {
          series: [0, 0, 0],
          chart: {
            width: 500,
            height: 700,
            type: "pie"
          },
          labels: [],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }],
          dataLabels: {
            enabled: false
          }
        };
        this.monthOptions = {
          series: [{
            name: "Kontrol",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            height: 350,
            type: "bar"
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetY: -20,
            style: {
              fontSize: "12px",
              colors: ["#304758"]
            }
          },
          xaxis: {
            categories: ["Led", "Úno", "Bře", "Dub", "Kvě", "Čvn", "Čvc", "Srp", "Zář", "Řij", "Lis", "Pro"],
            position: "bottom",
            labels: {
              offsetY: 0,
              show: true
            },
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            crosshairs: {
              fill: {
                type: "gradient",
                gradient: {
                  colorFrom: "#D8E3F0",
                  colorTo: "#BED1E6",
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5
                }
              }
            },
            tooltip: {
              enabled: true,
              offsetY: -35
            }
          },
          yaxis: {
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            labels: {
              show: false
            }
          }
        };
        this.dayOptions = {
          series: [{
            name: "Kontrol",
            data: [0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            type: "bar",
            height: 350
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              },
              horizontal: true
            }
          },
          dataLabels: {
            enabled: false
          },
          xaxis: {
            categories: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"]
          }
        };
        this.hourOptions = {
          series: [{
            name: "Kontrol",
            data: [0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            type: "bar",
            height: 500
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              },
              horizontal: true
            }
          },
          dataLabels: {
            enabled: false
          },
          xaxis: {
            categories: []
          }
        };
      }

      _createClass(SingleStationComponent, [{
        key: "ngOnDestroy",
        value: function ngOnDestroy() {}
      }, {
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this = this;

          this.stationSubscription = this.activatedRoute.paramMap.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (p) {
            return p.get("stationId");
          }, Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["delay"])(100)), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["flatMap"])(function (stationId) {
            return _this.stationsService.getStationById(Number(stationId));
          })).subscribe(function (station) {
            _this.station = station;
            console.log("Subscribed to: ", station);
            _this.workingHours = parseWorkingHours(_this.station.workingHours);
          });
          this.inspectionSubscription = this.activatedRoute.paramMap.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (p) {
            return p.get("stationId");
          }, Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["delay"])(100)), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["flatMap"])(function (stationId) {
            return _this.inspectionsService.getInspectionsByStationId(Number(stationId));
          })).subscribe(function (inspections) {
            _this.inspections = inspections;
            _this.outOfWorkingHours = countOutOfWorkingHours(_this.workingHours, _this.inspections);
            _this.invalidDates = countInvalidDates(_this.inspections);
            _this.popularBrands = getPopularBrands(_this.inspections);
            _this.suspiciousDays = countSuspiciousDays(_this.inspections); //update dataseries for piechart (inspection result)

            _this.pieOptions.series = [_this.inspections.filter(function (inspection) {
              return inspection.inspectionResult == _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_5__["InspectionResult"].PASSED;
            }).length, _this.inspections.filter(function (inspection) {
              return inspection.inspectionResult == _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_5__["InspectionResult"].PARTLY_PASSED;
            }).length, _this.inspections.filter(function (inspection) {
              return inspection.inspectionResult == _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_5__["InspectionResult"].FAILED;
            }).length]; //update dataseries for columnchart (monthly count)

            var array = [];

            var _loop2 = function _loop2(i) {
              array.push(_this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getMonth() == i;
              }).length);
            };

            for (var i = 0; i < 12; i++) {
              _loop2(i);
            }

            _this.monthOptions.series = [{
              name: "Kontrol",
              data: array
            }]; //update dataseries for barchart (weekday count)

            _this.dayOptions.series = [{
              name: "Kontrol",
              data: [_this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 1;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 2;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 3;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 4;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 5;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 6;
              }).length, _this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getDay() == 0;
              }).length]
            }]; //update dataseries for barchart (hourly count)

            array = [];
            var labels = [];
            var minHour = new Date(_this.inspections.sort(compare)[0].inspectionDate).getHours();
            var maxHour = new Date(_this.inspections.sort(compare)[_this.inspections.length - 1].inspectionDate).getHours();

            var _loop3 = function _loop3(_i) {
              labels.push(_i);
              array.push(_this.inspections.filter(function (inspection) {
                return new Date(inspection.inspectionDate).getHours() == _i;
              }).length);
            };

            for (var _i = minHour; _i <= maxHour; _i++) {
              _loop3(_i);
            }

            _this.hourOptions.xaxis.categories = labels;
            _this.hourOptions.series = [{
              name: "Kontrol",
              data: array
            }]; //update dataseries for piechart (popular brands)

            array = [];
            labels = [];
            var total = 0;

            _this.popularBrands.forEach(function (brand) {
              array.push(brand[1]);
              labels.push(brand[0]);
              total += brand[1];
            });

            if (inspections.length - total > 0) {
              array.push(inspections.length - total);
              labels.push('OTHER');
            }

            _this.brandOptions.series = array;
            _this.brandOptions.labels = labels;
          });
        }
      }]);

      return SingleStationComponent;
    }();

    SingleStationComponent.ctorParameters = function () {
      return [{
        type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["ActivatedRoute"]
      }, {
        type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"]
      }, {
        type: _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_2__["StationsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["StationsAPIService"]
        }]
      }, {
        type: _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_6__["InspectionsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["InspectionsAPIService"]
        }]
      }];
    };

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SingleStationComponent.prototype, "pieChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SingleStationComponent.prototype, "monthChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SingleStationComponent.prototype, "dayChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SingleStationComponent.prototype, "hourChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SingleStationComponent.prototype, "brandChart", void 0);
    SingleStationComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-single-station",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./single-station.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/single-station/single-station.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./single-station.component.scss */
      "./src/app/modules/core/pages/single-station/single-station.component.scss"))["default"]]
    }), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("StationsAPIService")), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("InspectionsAPIService"))], SingleStationComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/stations/stations.component.scss":
  /*!*********************************************************************!*\
    !*** ./src/app/modules/core/pages/stations/stations.component.scss ***!
    \*********************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesStationsStationsComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS9wYWdlcy9zdGF0aW9ucy9zdGF0aW9ucy5jb21wb25lbnQuc2NzcyJ9 */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/stations/stations.component.ts":
  /*!*******************************************************************!*\
    !*** ./src/app/modules/core/pages/stations/stations.component.ts ***!
    \*******************************************************************/

  /*! exports provided: StationsComponent */

  /***/
  function srcAppModulesCorePagesStationsStationsComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "StationsComponent", function () {
      return StationsComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../../services/stationsAPIservice */
    "./src/app/modules/core/services/stationsAPIservice.ts");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/fesm2015/forms.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");

    function search(stations, text, pipe) {
      return stations.filter(function (station) {
        var term = text.toLowerCase();
        var filtered;

        try {
          filtered = station.operator.toLowerCase().includes(term) || station.stationId.toString().includes(term) || station.city.toLowerCase().includes(term) || station.street.toLowerCase().includes(term);
          filtered = filtered.sort(compare);
        } catch (e) {
          console.log("Failed to transform operator for data: " + station);
        }

        return filtered;
      });
    }

    function compare(a, b) {
      var price1 = a.inspectionPrice == 0 ? 9999 : a.inspectionPrice;
      var price2 = b.inspectionPrice == 0 ? 9999 : b.inspectionPrice;
      if (price1 > price2) return 1;
      if (price2 > price1) return -1;
      return 0;
    }

    var StationsComponent = /*#__PURE__*/function () {
      function StationsComponent(stationService) {
        _classCallCheck(this, StationsComponent);

        this.stationService = stationService;
        this.filter = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('');
        this.stations = [];
      }

      _createClass(StationsComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this2 = this;

          this.stationService.getStations().subscribe(function (stations) {
            _this2.stations = stations.sort(compare);
            _this2.stations$ = _this2.filter.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["startWith"])(''), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (text) {
              return search(_this2.stations, text, _this2.pipe);
            }));
            console.log(stations);
          });
        }
      }]);

      return StationsComponent;
    }();

    StationsComponent.ctorParameters = function () {
      return [{
        type: _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_2__["StationsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["StationsAPIService"]
        }]
      }];
    };

    StationsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-stations",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./stations.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/stations/stations.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./stations.component.scss */
      "./src/app/modules/core/pages/stations/stations.component.scss"))["default"]]
    }), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](0, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("StationsAPIService"))], StationsComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/statistics/statistics.component.scss":
  /*!*************************************************************************!*\
    !*** ./src/app/modules/core/pages/statistics/statistics.component.scss ***!
    \*************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesStatisticsStatisticsComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#prices_chart {\n  padding-top: 40px;\n  width: 500px;\n  float: left;\n}\n\n#prices_chart_ev {\n  padding-top: 40px;\n  overflow: hidden;\n  padding-left: 50px;\n}\n\n#pie_chart_res {\n  width: 400px;\n  float: left;\n}\n\n#pie_chart_emission {\n  overflow: hidden;\n  padding-left: 50px;\n}\n\n#header {\n  padding-bottom: 50px;\n}\n\n#column_chart {\n  padding-top: 40px;\n}\n\nbody {\n  width: 1000px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N0YXRpc3RpY3MvQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFxwYWdlc1xcc3RhdGlzdGljc1xcc3RhdGlzdGljcy5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N0YXRpc3RpY3Mvc3RhdGlzdGljcy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLGdCQUFBO0VBQ0Esa0JBQUE7QUNDRjs7QURFQTtFQUNFLG9CQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsYUFBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N0YXRpc3RpY3Mvc3RhdGlzdGljcy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIiNwcmljZXNfY2hhcnQge1xyXG4gIHBhZGRpbmctdG9wOiA0MHB4O1xyXG4gIHdpZHRoOiA1MDBweDtcclxuICBmbG9hdDogbGVmdDtcclxufVxyXG5cclxuI3ByaWNlc19jaGFydF9ldiB7XHJcbiAgcGFkZGluZy10b3A6IDQwcHg7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICBwYWRkaW5nLWxlZnQ6IDUwcHg7XHJcbn1cclxuXHJcbiNwaWVfY2hhcnRfcmVzIHtcclxuICB3aWR0aDogNDAwcHg7XHJcbiAgZmxvYXQ6IGxlZnQ7XHJcbn1cclxuXHJcbiNwaWVfY2hhcnRfZW1pc3Npb24ge1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgcGFkZGluZy1sZWZ0OiA1MHB4O1xyXG59XHJcblxyXG4jaGVhZGVyIHtcclxuICBwYWRkaW5nLWJvdHRvbTogNTBweDtcclxufVxyXG5cclxuI2NvbHVtbl9jaGFydCB7XHJcbiAgcGFkZGluZy10b3A6IDQwcHg7XHJcbn1cclxuXHJcbmJvZHkge1xyXG4gIHdpZHRoOiAxMDAwcHg7XHJcbn1cclxuIiwiI3ByaWNlc19jaGFydCB7XG4gIHBhZGRpbmctdG9wOiA0MHB4O1xuICB3aWR0aDogNTAwcHg7XG4gIGZsb2F0OiBsZWZ0O1xufVxuXG4jcHJpY2VzX2NoYXJ0X2V2IHtcbiAgcGFkZGluZy10b3A6IDQwcHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHBhZGRpbmctbGVmdDogNTBweDtcbn1cblxuI3BpZV9jaGFydF9yZXMge1xuICB3aWR0aDogNDAwcHg7XG4gIGZsb2F0OiBsZWZ0O1xufVxuXG4jcGllX2NoYXJ0X2VtaXNzaW9uIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgcGFkZGluZy1sZWZ0OiA1MHB4O1xufVxuXG4jaGVhZGVyIHtcbiAgcGFkZGluZy1ib3R0b206IDUwcHg7XG59XG5cbiNjb2x1bW5fY2hhcnQge1xuICBwYWRkaW5nLXRvcDogNDBweDtcbn1cblxuYm9keSB7XG4gIHdpZHRoOiAxMDAwcHg7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/statistics/statistics.component.ts":
  /*!***********************************************************************!*\
    !*** ./src/app/modules/core/pages/statistics/statistics.component.ts ***!
    \***********************************************************************/

  /*! exports provided: StatisticsComponent */

  /***/
  function srcAppModulesCorePagesStatisticsStatisticsComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "StatisticsComponent", function () {
      return StatisticsComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../../services/inspectionsAPIservice */
    "./src/app/modules/core/services/inspectionsAPIservice.ts");
    /* harmony import */


    var _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../services/stationsAPIservice */
    "./src/app/modules/core/services/stationsAPIservice.ts");
    /* harmony import */


    var _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../../types/inspectionsInterface */
    "./src/app/modules/core/types/inspectionsInterface.ts");

    function countAvgPriceByRegion(stations, ev) {
      var prices = {};
      var counts = {};
      var avgPrices = {};
      stations.forEach(function (station) {
        var price = ev ? station.evInspectionPrice : station.inspectionPrice;

        if (price != 0) {
          if (prices[station.region] == undefined) {
            prices[station.region] = price;
            counts[station.region] = 1;
          } else {
            prices[station.region] += price;
            counts[station.region] += 1;
          }
        }
      });

      for (var key in prices) {
        avgPrices[key] = Math.floor(prices[key] / counts[key]);
      }

      return avgPrices;
    }

    var StatisticsComponent = /*#__PURE__*/function () {
      function StatisticsComponent(inspectionsService, stationService) {
        _classCallCheck(this, StatisticsComponent);

        this.inspectionsService = inspectionsService;
        this.stationService = stationService;
        this.monthcount = new Map();
        this.months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
        this.stations = [];
        this.avgPriceByRegion = {};
        this.avgPriceByRegionEv = {};
        this.results = [];
        this.resultsEmission = [];
        this.resultTypes = [_types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["InspectionResult"].PASSED, _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["InspectionResult"].PARTLY_PASSED, _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["InspectionResult"].FAILED];
        this.resultTypesEmission = [_types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["EmissionControlResult"].PASSED, _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["EmissionControlResult"].PARTLY_PASSED, _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["EmissionControlResult"].FAILED, _types_inspectionsInterface__WEBPACK_IMPORTED_MODULE_4__["EmissionControlResult"].NOT_MEASURED];
        this.pieOptions = {
          series: [0, 0, 0],
          chart: {
            width: 380,
            type: "pie"
          },
          labels: ["Způsobilé", "Částečně způsobilé", "Nezpůsobilé"],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }]
        };
        this.pieOptionsEmission = {
          series: [0, 0, 0],
          chart: {
            width: 380,
            type: "pie"
          },
          labels: ["Způsobilé", "Nebylo měřeno", "Částečně způsobilé", "Nezpůsobilé"],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }]
        };
        this.columnOptions = {
          series: [{
            name: "Kontrol",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            height: 350,
            type: "bar"
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetY: -20,
            style: {
              fontSize: "12px",
              colors: ["#304758"]
            },
            formatter: function formatter(val, opts) {
              return "".concat(val.toString().slice(0, 3), " ").concat(val.toString().slice(3, 6));
            }
          },
          xaxis: {
            categories: ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Řijen", "Listopad", "Prosinec"],
            position: "bottom",
            labels: {
              offsetY: 0
            },
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            crosshairs: {
              fill: {
                type: "gradient",
                gradient: {
                  colorFrom: "#D8E3F0",
                  colorTo: "#BED1E6",
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5
                }
              }
            },
            tooltip: {
              enabled: true,
              offsetY: -35
            }
          },
          yaxis: {
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            labels: {
              show: false
            }
          }
        };
        this.pricesOptions = {
          series: [{
            name: "Kč",
            data: [0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            type: "bar",
            height: 500
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              },
              horizontal: true
            }
          },
          dataLabels: {
            enabled: false
          },
          xaxis: {
            categories: []
          }
        };
        this.pricesOptionsEv = {
          series: [{
            name: "Kč",
            data: [0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            type: "bar",
            height: 500
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              },
              horizontal: true
            }
          },
          dataLabels: {
            enabled: false
          },
          xaxis: {
            categories: []
          }
        };
        this.resultByRegionOptions = {
          series: [{
            name: 'Způsobilé',
            data: [373001, 370060, 242811, 89903, 202196, 143994, 326461, 192724, 179455, 229275, 513265, 185815, 181414, 239654]
          }, {
            name: 'Částečně způsobilé',
            data: [19443, 18965, 16934, 5628, 17766, 9546, 20018, 12396, 13947, 17169, 30371, 14423, 12551, 16587]
          }, {
            name: 'Nezpůsobilé',
            data: [1310, 1893, 2164, 832, 2308, 1026, 2153, 1716, 2115, 1836, 3055, 1619, 1201, 2455]
          }],
          xaxis: {
            categories: ['Hlavní město Praha', 'Jihomoravský kraj', 'Jihočeský kraj', 'Karlovarský kraj', 'Královéhradecký kraj', 'Liberecký kraj', 'Moravskoslezský kraj', 'Olomoucký kraj', 'Pardubický kraj', 'Plzeňský kraj', 'Středočeský kraj', 'Vysočina', 'Zlínský kraj', 'Ústecký kraj']
          },
          chart: {
            type: "bar",
            height: 500,
            stacked: true
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              },
              horizontal: true
            }
          },
          dataLabels: {
            enabled: false
          }
        };
      }

      _createClass(StatisticsComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this3 = this;

          this.resultTypes.forEach(function (result) {
            _this3.inspectionsService.getInspectionsByResult(result).subscribe(function (count) {
              _this3.results.push(count);

              if (_this3.results.length == 3) {
                _this3.pieOptions.series = _this3.results.sort(function compare(a, b) {
                  return b - a;
                });
              }
            });
          });
          this.resultTypesEmission.forEach(function (result) {
            _this3.inspectionsService.getInspectionsByEmissionResult(result).subscribe(function (count) {
              _this3.resultsEmission.push(count);

              if (_this3.resultsEmission.length == 4) {
                _this3.pieOptionsEmission.series = _this3.resultsEmission.sort(function compare(a, b) {
                  return b - a;
                });
              }
            });
          });
          this.months.forEach(function (month) {
            _this3.inspectionsService.getInspectionsByMonth(month).subscribe(function (count) {
              _this3.monthcount.set(month, count);

              if (_this3.monthcount.size == 12) _this3.columnOptions.series = [{
                name: "Kontrol",
                data: [_this3.monthcount.get("01"), _this3.monthcount.get("02"), _this3.monthcount.get("03"), _this3.monthcount.get("04"), _this3.monthcount.get("05"), _this3.monthcount.get("06"), _this3.monthcount.get("07"), _this3.monthcount.get("08"), _this3.monthcount.get("09"), _this3.monthcount.get("10"), _this3.monthcount.get("11"), _this3.monthcount.get("12")]
              }];
              console.log(month + ": " + count);
            });
          });
          this.stationService.getStations().subscribe(function (stations) {
            _this3.stations = stations;
            console.log(stations);
            _this3.avgPriceByRegion = countAvgPriceByRegion(_this3.stations, false);
            _this3.avgPriceByRegionEv = countAvgPriceByRegion(_this3.stations, true);
            var array = [];
            var labels = [];

            for (var key in _this3.avgPriceByRegion) {
              labels.push(key);
              array.push(_this3.avgPriceByRegion[key]);
            }

            _this3.pricesOptions.series = [{
              name: 'Kč',
              data: array
            }];
            _this3.pricesOptions.xaxis.categories = labels;
            array = [];

            for (var _key in _this3.avgPriceByRegionEv) {
              labels.push(_key);
              array.push(_this3.avgPriceByRegionEv[_key]);
            }

            _this3.pricesOptionsEv.series = [{
              name: 'Kč',
              data: array
            }];
            _this3.pricesOptionsEv.xaxis.categories = labels;
          });
        }
      }]);

      return StatisticsComponent;
    }();

    StatisticsComponent.ctorParameters = function () {
      return [{
        type: _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_2__["InspectionsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["InspectionsAPIService"]
        }]
      }, {
        type: _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_3__["StationsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["StationsAPIService"]
        }]
      }];
    };

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "columnChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "pricesChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "pricesChartEv", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "pieChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "pieChartEmission", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], StatisticsComponent.prototype, "resultByRegionChart", void 0);
    StatisticsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-statistics",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./statistics.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/statistics/statistics.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./statistics.component.scss */
      "./src/app/modules/core/pages/statistics/statistics.component.scss"))["default"]]
    }), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](0, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("InspectionsAPIService")), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("StationsAPIService"))], StatisticsComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.scss":
  /*!*********************************************************************************************!*\
    !*** ./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.scss ***!
    \*********************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCorePagesSuspiciousBehaviourSuspiciousBehaviourComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#working_hours {\n  padding-top: 50px;\n}\n\n#invalid_date {\n  padding-top: 50px;\n}\n\n#capacity {\n  padding-top: 50px;\n}\n\n#conjun {\n  padding-top: 50px;\n}\n\n#table_invalid {\n  padding-top: 30px;\n}\n\n#table_capacity {\n  text-align: center;\n}\n\n#capWarning {\n  color: #ec922e;\n}\n\n#capVerified {\n  color: #20bf20;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N1c3BpY2lvdXMtYmVoYXZpb3VyL0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxccGFnZXNcXHN1c3BpY2lvdXMtYmVoYXZpb3VyXFxzdXNwaWNpb3VzLWJlaGF2aW91ci5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N1c3BpY2lvdXMtYmVoYXZpb3VyL3N1c3BpY2lvdXMtYmVoYXZpb3VyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsaUJBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsaUJBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxrQkFBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3BhZ2VzL3N1c3BpY2lvdXMtYmVoYXZpb3VyL3N1c3BpY2lvdXMtYmVoYXZpb3VyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiI3dvcmtpbmdfaG91cnMge1xyXG4gIHBhZGRpbmctdG9wOiA1MHB4O1xyXG59XHJcblxyXG4jaW52YWxpZF9kYXRlIHtcclxuICBwYWRkaW5nLXRvcDogNTBweDtcclxufVxyXG5cclxuI2NhcGFjaXR5IHtcclxuICBwYWRkaW5nLXRvcDogNTBweDtcclxufVxyXG5cclxuI2Nvbmp1biB7XHJcbiAgcGFkZGluZy10b3A6IDUwcHg7XHJcbn1cclxuXHJcbiN0YWJsZV9pbnZhbGlkIHtcclxuICBwYWRkaW5nLXRvcDogMzBweDtcclxufVxyXG5cclxuI3RhYmxlX2NhcGFjaXR5IHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuXHJcbiNjYXBXYXJuaW5nIHtcclxuICBjb2xvcjogcmdiKDIzNiwgMTQ2LCA0Nik7XHJcbn1cclxuXHJcbiNjYXBWZXJpZmllZCB7XHJcbiAgY29sb3I6IHJnYigzMiwgMTkxLCAzMik7XHJcbn1cclxuIiwiI3dvcmtpbmdfaG91cnMge1xuICBwYWRkaW5nLXRvcDogNTBweDtcbn1cblxuI2ludmFsaWRfZGF0ZSB7XG4gIHBhZGRpbmctdG9wOiA1MHB4O1xufVxuXG4jY2FwYWNpdHkge1xuICBwYWRkaW5nLXRvcDogNTBweDtcbn1cblxuI2Nvbmp1biB7XG4gIHBhZGRpbmctdG9wOiA1MHB4O1xufVxuXG4jdGFibGVfaW52YWxpZCB7XG4gIHBhZGRpbmctdG9wOiAzMHB4O1xufVxuXG4jdGFibGVfY2FwYWNpdHkge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbiNjYXBXYXJuaW5nIHtcbiAgY29sb3I6ICNlYzkyMmU7XG59XG5cbiNjYXBWZXJpZmllZCB7XG4gIGNvbG9yOiAjMjBiZjIwO1xufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.ts":
  /*!*******************************************************************************************!*\
    !*** ./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.ts ***!
    \*******************************************************************************************/

  /*! exports provided: SuspiciousBehaviourComponent */

  /***/
  function srcAppModulesCorePagesSuspiciousBehaviourSuspiciousBehaviourComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "SuspiciousBehaviourComponent", function () {
      return SuspiciousBehaviourComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../../services/inspectionsAPIservice */
    "./src/app/modules/core/services/inspectionsAPIservice.ts");
    /* harmony import */


    var _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../services/stationsAPIservice */
    "./src/app/modules/core/services/stationsAPIservice.ts");

    function getInvalidDatesByStation(inspections) {
      var stations = [];
      inspections.forEach(function (inspection) {
        stations.push(inspection.stationId);
      });
      var frequent = stations.reduce(function (a, c) {
        return a[c] = (a[c] || 0) + 1, a;
      }, Object.create(null));
      var items = Object.keys(frequent).map(function (key) {
        return [key, frequent[key]];
      });
      items = items.sort(function (first, second) {
        return second[1] - first[1];
      });
      return items.slice(0, items.length > 5 ? 5 : items.length);
    }

    function getPopularBrands(inspections) {
      var brands = [];
      inspections.forEach(function (inspection) {
        if (inspection.vehicleBrand != '') brands.push(inspection.vehicleBrand);
      });
      var popular = brands.reduce(function (a, c) {
        return a[c] = (a[c] || 0) + 1, a;
      }, Object.create(null));
      var items = Object.keys(popular).map(function (key) {
        return [key, popular[key]];
      });
      items = items.sort(function (first, second) {
        return second[1] - first[1];
      });
      return items.slice(0, items.length > 12 ? 12 : items.length);
    }

    function findSuspiciousDays(inspections) {
      var aprxCountByWeekday = {};

      var _loop4 = function _loop4(i) {
        aprxCountByWeekday[i] = Math.floor(inspections.filter(function (inspection) {
          return new Date(inspection.inspectionDate).getDay() == i;
        }).length / 52);
      };

      for (var i = 0; i <= 6; i++) {
        _loop4(i);
      }

      return aprxCountByWeekday;
    }

    function countInspectionsByType(inspections) {
      var types = [];
      inspections.forEach(function (inspection) {
        types.push(inspection.inspectionType);
      });
      var popular = types.reduce(function (a, c) {
        return a[c] = (a[c] || 0) + 1, a;
      }, Object.create(null));
      var items = Object.keys(popular).map(function (key) {
        return [key, popular[key]];
      });
      items = items.sort(function (first, second) {
        return second[1] - first[1];
      });
      return items.slice(0, items.length > 5 ? 5 : items.length);
    }

    var SuspiciousBehaviourComponent = /*#__PURE__*/function () {
      function SuspiciousBehaviourComponent(inspectionsService, stationService) {
        _classCallCheck(this, SuspiciousBehaviourComponent);

        this.inspectionsService = inspectionsService;
        this.stationService = stationService;
        this.invalidDates = [];
        this.invalidDatesStations = [];
        this.popularBrands = [];
        this.capacity = [];
        this.inspectionsByStation = {};
        this.typesOfInspection = [];
        this.brandOptions = {
          series: [{
            name: "Kontrol",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
          }],
          chart: {
            height: 350,
            type: "bar"
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetY: -40,
            style: {
              fontSize: "12px",
              colors: ["#304758"]
            }
          },
          xaxis: {
            categories: [],
            position: "bottom",
            labels: {
              offsetY: 0
            },
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            crosshairs: {
              fill: {
                type: "gradient",
                gradient: {
                  colorFrom: "#D8E3F0",
                  colorTo: "#BED1E6",
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5
                }
              }
            },
            tooltip: {
              enabled: true,
              offsetY: -35
            }
          },
          yaxis: {
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            labels: {
              show: false
            }
          },
          title: {
            text: "Nejčastější značky automobilů s chybně zadaným datem registrace",
            margin: 30
          }
        };
        this.hourOptions = {
          series: [{
            name: "Kontrol",
            data: [11, 2, 5, 7, 31, 839, 544, 118]
          }],
          chart: {
            height: 350,
            type: "bar"
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetY: -40,
            style: {
              fontSize: "12px",
              colors: ["#304758"]
            }
          },
          xaxis: {
            categories: ['0:00-1:00', '1:00-2:00', '2:00-3:00', '3:00-4:00', '4:00-5:00', '5:00-6:00', '22:00-23:00', '23:00-24:00'],
            position: "bottom",
            labels: {
              offsetY: 0
            },
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            crosshairs: {
              fill: {
                type: "gradient",
                gradient: {
                  colorFrom: "#D8E3F0",
                  colorTo: "#BED1E6",
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5
                }
              }
            },
            tooltip: {
              enabled: true,
              offsetY: -35
            }
          },
          yaxis: {
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            labels: {
              show: false
            }
          }
        };
        this.capacityOptions = {
          series: [],
          chart: {
            height: 350,
            type: "bar"
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: "top"
              }
            }
          },
          dataLabels: {
            enabled: true,
            offsetY: -40,
            style: {
              fontSize: "12px",
              colors: ["#304758"]
            }
          },
          xaxis: {
            categories: ["Po", "Út", "St", "Čt", "Pá"],
            position: "bottom",
            labels: {
              offsetY: 0
            },
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            crosshairs: {
              fill: {
                type: "gradient",
                gradient: {
                  colorFrom: "#D8E3F0",
                  colorTo: "#BED1E6",
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5
                }
              }
            },
            tooltip: {
              enabled: true,
              offsetY: -35
            }
          },
          yaxis: {
            axisBorder: {
              show: false
            },
            axisTicks: {
              show: false
            },
            labels: {
              show: false
            }
          }
        };
        this.capacityPieOptions = {
          series: [],
          chart: {
            width: 450,
            height: 700,
            type: "pie"
          },
          labels: [],
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }],
          dataLabels: {
            enabled: false
          }
        };
      }

      _createClass(SuspiciousBehaviourComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this4 = this;

          this.inspectionsService.getInspectionsWithDateBefore("1917-12-31").subscribe(function (inspections) {
            _this4.invalidDates = inspections;
            _this4.invalidDatesStations = getInvalidDatesByStation(_this4.invalidDates);
            _this4.popularBrands = getPopularBrands(_this4.invalidDates);
            _this4.capacity = [{
              key: 3851,
              value: 2,
              est: 574443,
              total: 330000
            }, {
              key: 3814,
              value: 3,
              est: 364461,
              total: 612000
            }, {
              key: 3114,
              value: 4,
              est: 426521,
              total: 624000
            }, {
              key: 3234,
              value: 2,
              est: 353377,
              total: 215100
            }]; //update dataseries for columnchart (popular brands)

            var array = [];
            var labels = [];

            _this4.popularBrands.forEach(function (brand) {
              array.push(brand[1]);
              labels.push(brand[0]);
            });

            _this4.brandOptions.series = [{
              name: "Kontrol",
              data: array
            }];
            _this4.brandOptions.xaxis.categories = labels;
          });
          this.inspectionsService.getInspectionsByStationId(3851).subscribe(function (inspections) {
            _this4.inspectionsByStation[3851] = inspections;
            _this4.typesOfInspection = countInspectionsByType(_this4.inspectionsByStation[3851]); //update dataseries for columnchart (suspicious days)

            var array = [];
            var sus = findSuspiciousDays(_this4.inspectionsByStation[3851]);

            for (var i = 1; i < 6; i++) {
              array.push(sus[i]);
            }

            _this4.capacityOptions.series.push({
              name: "Kontrol na stanici 3851",
              data: array
            }); //update dataseries for piechart (suspicious days)


            array = [];
            var labels = [];
            var total = 0;

            _this4.typesOfInspection.forEach(function (type) {
              array.push(type[1]);
              labels.push(type[0]);
              total += type[1];
            });

            if (_this4.inspectionsByStation[3851].length - total > 0) {
              array.push(_this4.inspectionsByStation[3851].length - total);
              labels.push('jiný');
            }

            _this4.capacityPieOptions.series = array;
            _this4.capacityPieOptions.labels = labels;
          });
          this.inspectionsService.getInspectionsByStationId(3234).subscribe(function (inspections) {
            _this4.inspectionsByStation[3234] = inspections; //update dataseries for columnchart (suspicious days)

            var array = [];
            var sus = findSuspiciousDays(_this4.inspectionsByStation[3234]);

            for (var i = 1; i < 6; i++) {
              array.push(sus[i]);
            }

            _this4.capacityOptions.series.push({
              name: "Kontrol na stanici 3234",
              data: array
            });
          });
        }
      }]);

      return SuspiciousBehaviourComponent;
    }();

    SuspiciousBehaviourComponent.ctorParameters = function () {
      return [{
        type: _services_inspectionsAPIservice__WEBPACK_IMPORTED_MODULE_2__["InspectionsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["InspectionsAPIService"]
        }]
      }, {
        type: _services_stationsAPIservice__WEBPACK_IMPORTED_MODULE_3__["StationsAPIService"],
        decorators: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"],
          args: ["StationsAPIService"]
        }]
      }];
    };

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SuspiciousBehaviourComponent.prototype, "brandChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SuspiciousBehaviourComponent.prototype, "capacityChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SuspiciousBehaviourComponent.prototype, "capacityPieChart", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])("chart", {
      "static": false
    })], SuspiciousBehaviourComponent.prototype, "hourChart", void 0);
    SuspiciousBehaviourComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: "app-suspicious",
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./suspicious-behavior.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/pages/suspicious-behaviour/suspicious-behavior.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./suspicious-behaviour.component.scss */
      "./src/app/modules/core/pages/suspicious-behaviour/suspicious-behaviour.component.scss"))["default"]]
    }), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](0, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("InspectionsAPIService")), tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])("StationsAPIService"))], SuspiciousBehaviourComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/services/inspectionsAPIservice.ts":
  /*!****************************************************************!*\
    !*** ./src/app/modules/core/services/inspectionsAPIservice.ts ***!
    \****************************************************************/

  /*! exports provided: InspectionsAPIService */

  /***/
  function srcAppModulesCoreServicesInspectionsAPIserviceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "InspectionsAPIService", function () {
      return InspectionsAPIService;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/common/http */
    "./node_modules/@angular/common/fesm2015/http.js");
    /* harmony import */


    var _shared_globals__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../../_shared/globals */
    "./src/app/_shared/globals.ts");

    var InspectionsAPIService = /*#__PURE__*/function () {
      function InspectionsAPIService(http) {
        _classCallCheck(this, InspectionsAPIService);

        this.http = http;
      }

      _createClass(InspectionsAPIService, [{
        key: "getInspectionsByStationId",
        value: function getInspectionsByStationId(stationId) {
          stationId = stationId.toString().length == 3 ? stationId * 10 : stationId;
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "inspections/station/" + stationId);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "inspections/station/" + stationId);
        }
      }, {
        key: "getInspectionsByMonth",
        value: function getInspectionsByMonth(month) {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "inspections/monthcount/" + month);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "inspections/monthcount/" + month);
        }
      }, {
        key: "getInspectionsByResult",
        value: function getInspectionsByResult(result) {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/count/result/" + result);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/count/result/" + result);
        }
      }, {
        key: "getInspectionsByEmissionResult",
        value: function getInspectionsByEmissionResult(result) {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/count/emission/" + result);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/count/emission/" + result);
        }
      }, {
        key: "getInspectionsWithDateBefore",
        value: function getInspectionsWithDateBefore(date) {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/date/before/" + date);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "/inspections/date/before/" + date);
        }
      }]);

      return InspectionsAPIService;
    }();

    InspectionsAPIService.ctorParameters = function () {
      return [{
        type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]
      }];
    };

    InspectionsAPIService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], InspectionsAPIService);
    /***/
  },

  /***/
  "./src/app/modules/core/services/stationsAPIservice.ts":
  /*!*************************************************************!*\
    !*** ./src/app/modules/core/services/stationsAPIservice.ts ***!
    \*************************************************************/

  /*! exports provided: StationsAPIService */

  /***/
  function srcAppModulesCoreServicesStationsAPIserviceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "StationsAPIService", function () {
      return StationsAPIService;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/common/http */
    "./node_modules/@angular/common/fesm2015/http.js");
    /* harmony import */


    var _shared_globals__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../../_shared/globals */
    "./src/app/_shared/globals.ts");

    var StationsAPIService = /*#__PURE__*/function () {
      function StationsAPIService(http) {
        _classCallCheck(this, StationsAPIService);

        this.http = http;
      }

      _createClass(StationsAPIService, [{
        key: "getStations",
        value: function getStations() {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "stations/");
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "stations/");
        }
      }, {
        key: "getStationById",
        value: function getStationById(stationId) {
          console.log("Sending request to " + _shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "stations/" + stationId);
          return this.http.get(_shared_globals__WEBPACK_IMPORTED_MODULE_3__["BACKEND_URL"] + "stations/" + stationId);
        }
      }]);

      return StationsAPIService;
    }();

    StationsAPIService.ctorParameters = function () {
      return [{
        type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]
      }];
    };

    StationsAPIService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], StationsAPIService);
    /***/
  },

  /***/
  "./src/app/modules/core/types/inspectionsInterface.ts":
  /*!************************************************************!*\
    !*** ./src/app/modules/core/types/inspectionsInterface.ts ***!
    \************************************************************/

  /*! exports provided: InspectionType, InspectionResult, EmissionControlResult */

  /***/
  function srcAppModulesCoreTypesInspectionsInterfaceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "InspectionType", function () {
      return InspectionType;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "InspectionResult", function () {
      return InspectionResult;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "EmissionControlResult", function () {
      return EmissionControlResult;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var InspectionType;

    (function (InspectionType) {
      InspectionType["EVIDENCE"] = "Evidencni kontrola";
      InspectionType["BEFORE_REGISTRATION"] = "Pred registraci";
      InspectionType["BEFORE_REGISTRATION_REPEATED"] = "Pred registraci - opakovana";
      InspectionType["REGULAR"] = "pravidelna";
      InspectionType["ON_REQUEST"] = "Na zadost zakaznika";
      InspectionType["REPEATED"] = "opakovana";
      InspectionType["BEFORE_APPROVAL"] = "Pred schval. tech. zpusob. vozidla";
      InspectionType["BEFORE_APPROVAL_REPEATED"] = "Pred schval. tech. zpusob. vozidla - opakovana";
      InspectionType["ROAD"] = "Technicka silnicni kontrola";
      InspectionType["ROAD_AFTER_ACCIDENT"] = "TSK - Opakovana po DN";
      InspectionType["ROAD_REPEATED"] = "TSK - Opakovana";
      InspectionType["ORDERED"] = "Narizena technicka prohlidka";
      InspectionType["ADR"] = "ADR";
      InspectionType["ADR_REPEATED"] = "ADR - opakovana";
    })(InspectionType || (InspectionType = {}));

    var InspectionResult;

    (function (InspectionResult) {
      InspectionResult["PASSED"] = "zpusobile";
      InspectionResult["FAILED"] = "nezpusobile";
      InspectionResult["PARTLY_PASSED"] = "castecne zpusobile";
    })(InspectionResult || (InspectionResult = {}));

    var EmissionControlResult;

    (function (EmissionControlResult) {
      EmissionControlResult["PASSED"] = "vyhovuje";
      EmissionControlResult["FAILED"] = "nevyhovuje";
      EmissionControlResult["PARTLY_PASSED"] = "castecne vyhovuje";
      EmissionControlResult["NOT_MEASURED"] = "---";
    })(EmissionControlResult || (EmissionControlResult = {}));
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-cell/mat-cell-datasource.ts":
  /*!*****************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-cell/mat-cell-datasource.ts ***!
    \*****************************************************************************/

  /*! exports provided: MatCellDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatCellMatCellDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatCellDataSource", function () {
      return MatCellDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatCell view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatCellDataSource = /*#__PURE__*/function (_angular_cdk_collecti) {
      _inherits(MatCellDataSource, _angular_cdk_collecti);

      var _super = _createSuper(MatCellDataSource);

      function MatCellDataSource() {
        var _this5;

        _classCallCheck(this, MatCellDataSource);

        _this5 = _super.call(this);
        _this5.data = EXAMPLE_DATA;
        return _this5;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatCellDataSource, [{
        key: "connect",
        value: function connect() {
          var _this6 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this6.getPagedData(_this6.getSortedData(_toConsumableArray(_this6.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this7 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this7.sort.direction === 'asc';

            switch (_this7.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatCellDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-cell/mat-cell.component.scss":
  /*!******************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-cell/mat-cell.component.scss ***!
    \******************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatCellMatCellComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1jZWxsL0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxcdHlwZXNcXG1hdGVyaWFsXFxtYXQtY2VsbFxcbWF0LWNlbGwuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtY2VsbC9tYXQtY2VsbC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtY2VsbC9tYXQtY2VsbC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5mdWxsLXdpZHRoLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4iLCIuZnVsbC13aWR0aC10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-cell/mat-cell.component.ts":
  /*!****************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-cell/mat-cell.component.ts ***!
    \****************************************************************************/

  /*! exports provided: MatCellComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatCellMatCellComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatCellComponent", function () {
      return MatCellComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_cell_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-cell-datasource */
    "./src/app/modules/core/types/material/mat-cell/mat-cell-datasource.ts");

    var MatCellComponent = /*#__PURE__*/function () {
      function MatCellComponent() {
        _classCallCheck(this, MatCellComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatCellComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_cell_datasource__WEBPACK_IMPORTED_MODULE_5__["MatCellDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatCellComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatCellComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatCellComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatCellComponent.prototype, "table", void 0);
    MatCellComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-cell',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-cell.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-cell/mat-cell.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-cell.component.scss */
      "./src/app/modules/core/types/material/mat-cell/mat-cell.component.scss"))["default"]]
    })], MatCellComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-column-def/mat-column-def-datasource.ts":
  /*!*****************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-column-def/mat-column-def-datasource.ts ***!
    \*****************************************************************************************/

  /*! exports provided: MatColumnDefDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatColumnDefMatColumnDefDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatColumnDefDataSource", function () {
      return MatColumnDefDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatColumnDef view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatColumnDefDataSource = /*#__PURE__*/function (_angular_cdk_collecti2) {
      _inherits(MatColumnDefDataSource, _angular_cdk_collecti2);

      var _super2 = _createSuper(MatColumnDefDataSource);

      function MatColumnDefDataSource() {
        var _this8;

        _classCallCheck(this, MatColumnDefDataSource);

        _this8 = _super2.call(this);
        _this8.data = EXAMPLE_DATA;
        return _this8;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatColumnDefDataSource, [{
        key: "connect",
        value: function connect() {
          var _this9 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this9.getPagedData(_this9.getSortedData(_toConsumableArray(_this9.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this10 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this10.sort.direction === 'asc';

            switch (_this10.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatColumnDefDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.scss":
  /*!******************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.scss ***!
    \******************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatColumnDefMatColumnDefComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1jb2x1bW4tZGVmL0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxcdHlwZXNcXG1hdGVyaWFsXFxtYXQtY29sdW1uLWRlZlxcbWF0LWNvbHVtbi1kZWYuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtY29sdW1uLWRlZi9tYXQtY29sdW1uLWRlZi5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtY29sdW1uLWRlZi9tYXQtY29sdW1uLWRlZi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5mdWxsLXdpZHRoLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4iLCIuZnVsbC13aWR0aC10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.ts":
  /*!****************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.ts ***!
    \****************************************************************************************/

  /*! exports provided: MatColumnDefComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatColumnDefMatColumnDefComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatColumnDefComponent", function () {
      return MatColumnDefComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_column_def_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-column-def-datasource */
    "./src/app/modules/core/types/material/mat-column-def/mat-column-def-datasource.ts");

    var MatColumnDefComponent = /*#__PURE__*/function () {
      function MatColumnDefComponent() {
        _classCallCheck(this, MatColumnDefComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatColumnDefComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_column_def_datasource__WEBPACK_IMPORTED_MODULE_5__["MatColumnDefDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatColumnDefComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatColumnDefComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatColumnDefComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatColumnDefComponent.prototype, "table", void 0);
    MatColumnDefComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-column-def',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-column-def.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-column-def.component.scss */
      "./src/app/modules/core/types/material/mat-column-def/mat-column-def.component.scss"))["default"]]
    })], MatColumnDefComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell-datasource.ts":
  /*!*******************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-cell/mat-header-cell-datasource.ts ***!
    \*******************************************************************************************/

  /*! exports provided: MatHeaderCellDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderCellMatHeaderCellDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatHeaderCellDataSource", function () {
      return MatHeaderCellDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatHeaderCell view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatHeaderCellDataSource = /*#__PURE__*/function (_angular_cdk_collecti3) {
      _inherits(MatHeaderCellDataSource, _angular_cdk_collecti3);

      var _super3 = _createSuper(MatHeaderCellDataSource);

      function MatHeaderCellDataSource() {
        var _this11;

        _classCallCheck(this, MatHeaderCellDataSource);

        _this11 = _super3.call(this);
        _this11.data = EXAMPLE_DATA;
        return _this11;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatHeaderCellDataSource, [{
        key: "connect",
        value: function connect() {
          var _this12 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this12.getPagedData(_this12.getSortedData(_toConsumableArray(_this12.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this13 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this13.sort.direction === 'asc';

            switch (_this13.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatHeaderCellDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.scss":
  /*!********************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.scss ***!
    \********************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderCellMatHeaderCellComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1oZWFkZXItY2VsbC9DOlxcVXNlcnNcXGFwYXJraG9tZW5rb1xcRG9jdW1lbnRzXFxjbGllbnQvc3JjXFxhcHBcXG1vZHVsZXNcXGNvcmVcXHR5cGVzXFxtYXRlcmlhbFxcbWF0LWhlYWRlci1jZWxsXFxtYXQtaGVhZGVyLWNlbGwuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtaGVhZGVyLWNlbGwvbWF0LWhlYWRlci1jZWxsLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1oZWFkZXItY2VsbC9tYXQtaGVhZGVyLWNlbGwuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZnVsbC13aWR0aC10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xufVxuIiwiLmZ1bGwtd2lkdGgtdGFibGUge1xuICB3aWR0aDogMTAwJTtcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.ts":
  /*!******************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.ts ***!
    \******************************************************************************************/

  /*! exports provided: MatHeaderCellComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderCellMatHeaderCellComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatHeaderCellComponent", function () {
      return MatHeaderCellComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_header_cell_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-header-cell-datasource */
    "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell-datasource.ts");

    var MatHeaderCellComponent = /*#__PURE__*/function () {
      function MatHeaderCellComponent() {
        _classCallCheck(this, MatHeaderCellComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatHeaderCellComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_header_cell_datasource__WEBPACK_IMPORTED_MODULE_5__["MatHeaderCellDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatHeaderCellComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatHeaderCellComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatHeaderCellComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatHeaderCellComponent.prototype, "table", void 0);
    MatHeaderCellComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-header-cell',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-header-cell.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-header-cell.component.scss */
      "./src/app/modules/core/types/material/mat-header-cell/mat-header-cell.component.scss"))["default"]]
    })], MatHeaderCellComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-header-row/mat-header-row-datasource.ts":
  /*!*****************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-row/mat-header-row-datasource.ts ***!
    \*****************************************************************************************/

  /*! exports provided: MatHeaderRowDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderRowMatHeaderRowDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatHeaderRowDataSource", function () {
      return MatHeaderRowDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatHeaderRow view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatHeaderRowDataSource = /*#__PURE__*/function (_angular_cdk_collecti4) {
      _inherits(MatHeaderRowDataSource, _angular_cdk_collecti4);

      var _super4 = _createSuper(MatHeaderRowDataSource);

      function MatHeaderRowDataSource() {
        var _this14;

        _classCallCheck(this, MatHeaderRowDataSource);

        _this14 = _super4.call(this);
        _this14.data = EXAMPLE_DATA;
        return _this14;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatHeaderRowDataSource, [{
        key: "connect",
        value: function connect() {
          var _this15 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this15.getPagedData(_this15.getSortedData(_toConsumableArray(_this15.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this16 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this16.sort.direction === 'asc';

            switch (_this16.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatHeaderRowDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.scss":
  /*!******************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.scss ***!
    \******************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderRowMatHeaderRowComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1oZWFkZXItcm93L0M6XFxVc2Vyc1xcYXBhcmtob21lbmtvXFxEb2N1bWVudHNcXGNsaWVudC9zcmNcXGFwcFxcbW9kdWxlc1xcY29yZVxcdHlwZXNcXG1hdGVyaWFsXFxtYXQtaGVhZGVyLXJvd1xcbWF0LWhlYWRlci1yb3cuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtaGVhZGVyLXJvdy9tYXQtaGVhZGVyLXJvdy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtaGVhZGVyLXJvdy9tYXQtaGVhZGVyLXJvdy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5mdWxsLXdpZHRoLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4iLCIuZnVsbC13aWR0aC10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.ts":
  /*!****************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.ts ***!
    \****************************************************************************************/

  /*! exports provided: MatHeaderRowComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatHeaderRowMatHeaderRowComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatHeaderRowComponent", function () {
      return MatHeaderRowComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_header_row_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-header-row-datasource */
    "./src/app/modules/core/types/material/mat-header-row/mat-header-row-datasource.ts");

    var MatHeaderRowComponent = /*#__PURE__*/function () {
      function MatHeaderRowComponent() {
        _classCallCheck(this, MatHeaderRowComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatHeaderRowComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_header_row_datasource__WEBPACK_IMPORTED_MODULE_5__["MatHeaderRowDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatHeaderRowComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatHeaderRowComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatHeaderRowComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatHeaderRowComponent.prototype, "table", void 0);
    MatHeaderRowComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-header-row',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-header-row.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-header-row.component.scss */
      "./src/app/modules/core/types/material/mat-header-row/mat-header-row.component.scss"))["default"]]
    })], MatHeaderRowComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-paginator/mat-paginator-datasource.ts":
  /*!***************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-paginator/mat-paginator-datasource.ts ***!
    \***************************************************************************************/

  /*! exports provided: MatPaginatorDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatPaginatorMatPaginatorDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatPaginatorDataSource", function () {
      return MatPaginatorDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatPaginator view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatPaginatorDataSource = /*#__PURE__*/function (_angular_cdk_collecti5) {
      _inherits(MatPaginatorDataSource, _angular_cdk_collecti5);

      var _super5 = _createSuper(MatPaginatorDataSource);

      function MatPaginatorDataSource() {
        var _this17;

        _classCallCheck(this, MatPaginatorDataSource);

        _this17 = _super5.call(this);
        _this17.data = EXAMPLE_DATA;
        return _this17;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatPaginatorDataSource, [{
        key: "connect",
        value: function connect() {
          var _this18 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this18.getPagedData(_this18.getSortedData(_toConsumableArray(_this18.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this19 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this19.sort.direction === 'asc';

            switch (_this19.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatPaginatorDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.scss":
  /*!****************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.scss ***!
    \****************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatPaginatorMatPaginatorComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1wYWdpbmF0b3IvQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFx0eXBlc1xcbWF0ZXJpYWxcXG1hdC1wYWdpbmF0b3JcXG1hdC1wYWdpbmF0b3IuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtcGFnaW5hdG9yL21hdC1wYWdpbmF0b3IuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxXQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9tb2R1bGVzL2NvcmUvdHlwZXMvbWF0ZXJpYWwvbWF0LXBhZ2luYXRvci9tYXQtcGFnaW5hdG9yLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmZ1bGwtd2lkdGgtdGFibGUge1xuICB3aWR0aDogMTAwJTtcbn1cbiIsIi5mdWxsLXdpZHRoLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.ts":
  /*!**************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.ts ***!
    \**************************************************************************************/

  /*! exports provided: MatPaginatorComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatPaginatorMatPaginatorComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatPaginatorComponent", function () {
      return MatPaginatorComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_paginator_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-paginator-datasource */
    "./src/app/modules/core/types/material/mat-paginator/mat-paginator-datasource.ts");

    var MatPaginatorComponent = /*#__PURE__*/function () {
      function MatPaginatorComponent() {
        _classCallCheck(this, MatPaginatorComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatPaginatorComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_paginator_datasource__WEBPACK_IMPORTED_MODULE_5__["MatPaginatorDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatPaginatorComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatPaginatorComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatPaginatorComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatPaginatorComponent.prototype, "table", void 0);
    MatPaginatorComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-paginator',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-paginator.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-paginator.component.scss */
      "./src/app/modules/core/types/material/mat-paginator/mat-paginator.component.scss"))["default"]]
    })], MatPaginatorComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-row/mat-row-datasource.ts":
  /*!***************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-row/mat-row-datasource.ts ***!
    \***************************************************************************/

  /*! exports provided: MatRowDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatRowMatRowDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatRowDataSource", function () {
      return MatRowDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatRow view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatRowDataSource = /*#__PURE__*/function (_angular_cdk_collecti6) {
      _inherits(MatRowDataSource, _angular_cdk_collecti6);

      var _super6 = _createSuper(MatRowDataSource);

      function MatRowDataSource() {
        var _this20;

        _classCallCheck(this, MatRowDataSource);

        _this20 = _super6.call(this);
        _this20.data = EXAMPLE_DATA;
        return _this20;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatRowDataSource, [{
        key: "connect",
        value: function connect() {
          var _this21 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this21.getPagedData(_this21.getSortedData(_toConsumableArray(_this21.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this22 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this22.sort.direction === 'asc';

            switch (_this22.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatRowDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-row/mat-row.component.scss":
  /*!****************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-row/mat-row.component.scss ***!
    \****************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatRowMatRowComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC1yb3cvQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFx0eXBlc1xcbWF0ZXJpYWxcXG1hdC1yb3dcXG1hdC1yb3cuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtcm93L21hdC1yb3cuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxXQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9tb2R1bGVzL2NvcmUvdHlwZXMvbWF0ZXJpYWwvbWF0LXJvdy9tYXQtcm93LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmZ1bGwtd2lkdGgtdGFibGUge1xuICB3aWR0aDogMTAwJTtcbn1cbiIsIi5mdWxsLXdpZHRoLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-row/mat-row.component.ts":
  /*!**************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-row/mat-row.component.ts ***!
    \**************************************************************************/

  /*! exports provided: MatRowComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatRowMatRowComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatRowComponent", function () {
      return MatRowComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_row_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-row-datasource */
    "./src/app/modules/core/types/material/mat-row/mat-row-datasource.ts");

    var MatRowComponent = /*#__PURE__*/function () {
      function MatRowComponent() {
        _classCallCheck(this, MatRowComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatRowComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_row_datasource__WEBPACK_IMPORTED_MODULE_5__["MatRowDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatRowComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatRowComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatRowComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatRowComponent.prototype, "table", void 0);
    MatRowComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-row',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-row.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-row/mat-row.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-row.component.scss */
      "./src/app/modules/core/types/material/mat-row/mat-row.component.scss"))["default"]]
    })], MatRowComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-table/mat-table-datasource.ts":
  /*!*******************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-table/mat-table-datasource.ts ***!
    \*******************************************************************************/

  /*! exports provided: MatTableDataSource */

  /***/
  function srcAppModulesCoreTypesMaterialMatTableMatTableDatasourceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatTableDataSource", function () {
      return MatTableDataSource;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/cdk/collections */
    "./node_modules/@angular/cdk/esm2015/collections.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js"); // TODO: replace this with real data from your application


    var EXAMPLE_DATA = [{
      id: 1,
      name: 'Hydrogen'
    }, {
      id: 2,
      name: 'Helium'
    }, {
      id: 3,
      name: 'Lithium'
    }, {
      id: 4,
      name: 'Beryllium'
    }, {
      id: 5,
      name: 'Boron'
    }, {
      id: 6,
      name: 'Carbon'
    }, {
      id: 7,
      name: 'Nitrogen'
    }, {
      id: 8,
      name: 'Oxygen'
    }, {
      id: 9,
      name: 'Fluorine'
    }, {
      id: 10,
      name: 'Neon'
    }, {
      id: 11,
      name: 'Sodium'
    }, {
      id: 12,
      name: 'Magnesium'
    }, {
      id: 13,
      name: 'Aluminum'
    }, {
      id: 14,
      name: 'Silicon'
    }, {
      id: 15,
      name: 'Phosphorus'
    }, {
      id: 16,
      name: 'Sulfur'
    }, {
      id: 17,
      name: 'Chlorine'
    }, {
      id: 18,
      name: 'Argon'
    }, {
      id: 19,
      name: 'Potassium'
    }, {
      id: 20,
      name: 'Calcium'
    }];
    /**
     * Data source for the MatTable view. This class should
     * encapsulate all logic for fetching and manipulating the displayed data
     * (including sorting, pagination, and filtering).
     */

    var MatTableDataSource = /*#__PURE__*/function (_angular_cdk_collecti7) {
      _inherits(MatTableDataSource, _angular_cdk_collecti7);

      var _super7 = _createSuper(MatTableDataSource);

      function MatTableDataSource() {
        var _this23;

        _classCallCheck(this, MatTableDataSource);

        _this23 = _super7.call(this);
        _this23.data = EXAMPLE_DATA;
        return _this23;
      }
      /**
       * Connect this data source to the table. The table will only update when
       * the returned stream emits new items.
       * @returns A stream of the items to be rendered.
       */


      _createClass(MatTableDataSource, [{
        key: "connect",
        value: function connect() {
          var _this24 = this;

          // Combine everything that affects the rendered data into one update
          // stream for the data-table to consume.
          var dataMutations = [Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(this.data), this.paginator.page, this.sort.sortChange];
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["merge"]).apply(void 0, dataMutations).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function () {
            return _this24.getPagedData(_this24.getSortedData(_toConsumableArray(_this24.data)));
          }));
        }
        /**
         *  Called when the table is being destroyed. Use this function, to clean up
         * any open connections or free any held resources that were set up during connect.
         */

      }, {
        key: "disconnect",
        value: function disconnect() {}
        /**
         * Paginate the data (client-side). If you're using server-side pagination,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getPagedData",
        value: function getPagedData(data) {
          var startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          return data.splice(startIndex, this.paginator.pageSize);
        }
        /**
         * Sort the data (client-side). If you're using server-side sorting,
         * this would be replaced by requesting the appropriate data from the server.
         */

      }, {
        key: "getSortedData",
        value: function getSortedData(data) {
          var _this25 = this;

          if (!this.sort.active || this.sort.direction === '') {
            return data;
          }

          return data.sort(function (a, b) {
            var isAsc = _this25.sort.direction === 'asc';

            switch (_this25.sort.active) {
              case 'name':
                return compare(a.name, b.name, isAsc);

              case 'id':
                return compare(+a.id, +b.id, isAsc);

              default:
                return 0;
            }
          });
        }
      }]);

      return MatTableDataSource;
    }(_angular_cdk_collections__WEBPACK_IMPORTED_MODULE_1__["DataSource"]);
    /** Simple sort comparator for example ID/Name columns (for client-side sorting). */


    function compare(a, b, isAsc) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
    /***/

  },

  /***/
  "./src/app/modules/core/types/material/mat-table/mat-table.component.scss":
  /*!********************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-table/mat-table.component.scss ***!
    \********************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMatTableMatTableComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width-table {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC10YWJsZS9DOlxcVXNlcnNcXGFwYXJraG9tZW5rb1xcRG9jdW1lbnRzXFxjbGllbnQvc3JjXFxhcHBcXG1vZHVsZXNcXGNvcmVcXHR5cGVzXFxtYXRlcmlhbFxcbWF0LXRhYmxlXFxtYXQtdGFibGUuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXQtdGFibGUvbWF0LXRhYmxlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdC10YWJsZS9tYXQtdGFibGUuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZnVsbC13aWR0aC10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xufVxuIiwiLmZ1bGwtd2lkdGgtdGFibGUge1xuICB3aWR0aDogMTAwJTtcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mat-table/mat-table.component.ts":
  /*!******************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mat-table/mat-table.component.ts ***!
    \******************************************************************************/

  /*! exports provided: MatTableComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMatTableMatTableComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MatTableComponent", function () {
      return MatTableComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/material/paginator */
    "./node_modules/@angular/material/esm2015/paginator.js");
    /* harmony import */


    var _angular_material_sort__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/sort */
    "./node_modules/@angular/material/esm2015/sort.js");
    /* harmony import */


    var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/table */
    "./node_modules/@angular/material/esm2015/table.js");
    /* harmony import */


    var _mat_table_datasource__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./mat-table-datasource */
    "./src/app/modules/core/types/material/mat-table/mat-table-datasource.ts");

    var MatTableComponent = /*#__PURE__*/function () {
      function MatTableComponent() {
        _classCallCheck(this, MatTableComponent);

        /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
        this.displayedColumns = ['id', 'name'];
      }

      _createClass(MatTableComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.dataSource = new _mat_table_datasource__WEBPACK_IMPORTED_MODULE_5__["MatTableDataSource"]();
        }
      }, {
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
          this.table.dataSource = this.dataSource;
        }
      }]);

      return MatTableComponent;
    }();

    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_2__["MatPaginator"], {
      "static": false
    })], MatTableComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_3__["MatSort"], {
      "static": false
    })], MatTableComponent.prototype, "sort", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_table__WEBPACK_IMPORTED_MODULE_4__["MatTable"], {
      "static": false
    })], MatTableComponent.prototype, "table", void 0);
    MatTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mat-table',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mat-table.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mat-table/mat-table.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mat-table.component.scss */
      "./src/app/modules/core/types/material/mat-table/mat-table.component.scss"))["default"]]
    })], MatTableComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/material-header/material-header.component.scss":
  /*!********************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/material-header/material-header.component.scss ***!
    \********************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMaterialHeaderMaterialHeaderComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".sidenav-container {\n  height: 100%;\n}\n\n.sidenav {\n  width: 200px;\n}\n\n.sidenav .mat-toolbar {\n  background: inherit;\n}\n\n.mat-toolbar.mat-primary {\n  position: -webkit-sticky;\n  position: sticky;\n  top: 0;\n  z-index: 1;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdGVyaWFsLWhlYWRlci9DOlxcVXNlcnNcXGFwYXJraG9tZW5rb1xcRG9jdW1lbnRzXFxjbGllbnQvc3JjXFxhcHBcXG1vZHVsZXNcXGNvcmVcXHR5cGVzXFxtYXRlcmlhbFxcbWF0ZXJpYWwtaGVhZGVyXFxtYXRlcmlhbC1oZWFkZXIuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tYXRlcmlhbC1oZWFkZXIvbWF0ZXJpYWwtaGVhZGVyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsWUFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtBQ0NGOztBREVBO0VBQ0UsbUJBQUE7QUNDRjs7QURFQTtFQUNFLHdCQUFBO0VBQUEsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsVUFBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21hdGVyaWFsLWhlYWRlci9tYXRlcmlhbC1oZWFkZXIuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuc2lkZW5hdi1jb250YWluZXIge1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi5zaWRlbmF2IHtcbiAgd2lkdGg6IDIwMHB4O1xufVxuXG4uc2lkZW5hdiAubWF0LXRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiBpbmhlcml0O1xufVxuXG4ubWF0LXRvb2xiYXIubWF0LXByaW1hcnkge1xuICBwb3NpdGlvbjogc3RpY2t5O1xuICB0b3A6IDA7XG4gIHotaW5kZXg6IDE7XG59XG4iLCIuc2lkZW5hdi1jb250YWluZXIge1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi5zaWRlbmF2IHtcbiAgd2lkdGg6IDIwMHB4O1xufVxuXG4uc2lkZW5hdiAubWF0LXRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiBpbmhlcml0O1xufVxuXG4ubWF0LXRvb2xiYXIubWF0LXByaW1hcnkge1xuICBwb3NpdGlvbjogc3RpY2t5O1xuICB0b3A6IDA7XG4gIHotaW5kZXg6IDE7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/material-header/material-header.component.ts":
  /*!******************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/material-header/material-header.component.ts ***!
    \******************************************************************************************/

  /*! exports provided: MaterialHeaderComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMaterialHeaderMaterialHeaderComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MaterialHeaderComponent", function () {
      return MaterialHeaderComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/cdk/layout */
    "./node_modules/@angular/cdk/esm2015/layout.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");

    var MaterialHeaderComponent = function MaterialHeaderComponent(breakpointObserver) {
      _classCallCheck(this, MaterialHeaderComponent);

      this.breakpointObserver = breakpointObserver;
      this.isHandset$ = this.breakpointObserver.observe(_angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__["Breakpoints"].Handset).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (result) {
        return result.matches;
      }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["shareReplay"])());
    };

    MaterialHeaderComponent.ctorParameters = function () {
      return [{
        type: _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__["BreakpointObserver"]
      }];
    };

    MaterialHeaderComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-material-header',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./material-header.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/material-header/material-header.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./material-header.component.scss */
      "./src/app/modules/core/types/material/material-header/material-header.component.scss"))["default"]]
    })], MaterialHeaderComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.scss":
  /*!****************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.scss ***!
    \****************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMdbBtnMdbBtnComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width {\n  width: 100%;\n}\n\n.shipping-card {\n  min-width: 120px;\n  margin: 20px auto;\n}\n\n.mat-radio-button {\n  display: block;\n  margin: 5px 0;\n}\n\n.row {\n  display: flex;\n  flex-direction: row;\n}\n\n.col {\n  flex: 1;\n  margin-right: 20px;\n}\n\n.col:last-child {\n  margin-right: 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21kYi1idG4vQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFx0eXBlc1xcbWF0ZXJpYWxcXG1kYi1idG5cXG1kYi1idG4uY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tZGItYnRuL21kYi1idG4uY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxXQUFBO0FDQ0Y7O0FERUE7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxjQUFBO0VBQ0EsYUFBQTtBQ0NGOztBREVBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FDQ0Y7O0FERUE7RUFDRSxPQUFBO0VBQ0Esa0JBQUE7QUNDRjs7QURFQTtFQUNFLGVBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tZGItYnRuL21kYi1idG4uY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZnVsbC13aWR0aCB7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4uc2hpcHBpbmctY2FyZCB7XG4gIG1pbi13aWR0aDogMTIwcHg7XG4gIG1hcmdpbjogMjBweCBhdXRvO1xufVxuXG4ubWF0LXJhZGlvLWJ1dHRvbiB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXJnaW46IDVweCAwO1xufVxuXG4ucm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbn1cblxuLmNvbCB7XG4gIGZsZXg6IDE7XG4gIG1hcmdpbi1yaWdodDogMjBweDtcbn1cblxuLmNvbDpsYXN0LWNoaWxkIHtcbiAgbWFyZ2luLXJpZ2h0OiAwO1xufVxuIiwiLmZ1bGwtd2lkdGgge1xuICB3aWR0aDogMTAwJTtcbn1cblxuLnNoaXBwaW5nLWNhcmQge1xuICBtaW4td2lkdGg6IDEyMHB4O1xuICBtYXJnaW46IDIwcHggYXV0bztcbn1cblxuLm1hdC1yYWRpby1idXR0b24ge1xuICBkaXNwbGF5OiBibG9jaztcbiAgbWFyZ2luOiA1cHggMDtcbn1cblxuLnJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG59XG5cbi5jb2wge1xuICBmbGV4OiAxO1xuICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG59XG5cbi5jb2w6bGFzdC1jaGlsZCB7XG4gIG1hcmdpbi1yaWdodDogMDtcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.ts":
  /*!**************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.ts ***!
    \**************************************************************************/

  /*! exports provided: MdbBtnComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMdbBtnMdbBtnComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MdbBtnComponent", function () {
      return MdbBtnComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/fesm2015/forms.js");

    var MdbBtnComponent = /*#__PURE__*/function () {
      function MdbBtnComponent(fb) {
        _classCallCheck(this, MdbBtnComponent);

        this.fb = fb;
        this.addressForm = this.fb.group({
          company: null,
          firstName: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          lastName: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          address: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          address2: null,
          city: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          state: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          postalCode: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].compose([_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(5), _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].maxLength(5)])],
          shipping: ['free', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]
        });
        this.hasUnitNumber = false;
        this.states = [{
          name: 'Alabama',
          abbreviation: 'AL'
        }, {
          name: 'Alaska',
          abbreviation: 'AK'
        }, {
          name: 'American Samoa',
          abbreviation: 'AS'
        }, {
          name: 'Arizona',
          abbreviation: 'AZ'
        }, {
          name: 'Arkansas',
          abbreviation: 'AR'
        }, {
          name: 'California',
          abbreviation: 'CA'
        }, {
          name: 'Colorado',
          abbreviation: 'CO'
        }, {
          name: 'Connecticut',
          abbreviation: 'CT'
        }, {
          name: 'Delaware',
          abbreviation: 'DE'
        }, {
          name: 'District Of Columbia',
          abbreviation: 'DC'
        }, {
          name: 'Federated States Of Micronesia',
          abbreviation: 'FM'
        }, {
          name: 'Florida',
          abbreviation: 'FL'
        }, {
          name: 'Georgia',
          abbreviation: 'GA'
        }, {
          name: 'Guam',
          abbreviation: 'GU'
        }, {
          name: 'Hawaii',
          abbreviation: 'HI'
        }, {
          name: 'Idaho',
          abbreviation: 'ID'
        }, {
          name: 'Illinois',
          abbreviation: 'IL'
        }, {
          name: 'Indiana',
          abbreviation: 'IN'
        }, {
          name: 'Iowa',
          abbreviation: 'IA'
        }, {
          name: 'Kansas',
          abbreviation: 'KS'
        }, {
          name: 'Kentucky',
          abbreviation: 'KY'
        }, {
          name: 'Louisiana',
          abbreviation: 'LA'
        }, {
          name: 'Maine',
          abbreviation: 'ME'
        }, {
          name: 'Marshall Islands',
          abbreviation: 'MH'
        }, {
          name: 'Maryland',
          abbreviation: 'MD'
        }, {
          name: 'Massachusetts',
          abbreviation: 'MA'
        }, {
          name: 'Michigan',
          abbreviation: 'MI'
        }, {
          name: 'Minnesota',
          abbreviation: 'MN'
        }, {
          name: 'Mississippi',
          abbreviation: 'MS'
        }, {
          name: 'Missouri',
          abbreviation: 'MO'
        }, {
          name: 'Montana',
          abbreviation: 'MT'
        }, {
          name: 'Nebraska',
          abbreviation: 'NE'
        }, {
          name: 'Nevada',
          abbreviation: 'NV'
        }, {
          name: 'New Hampshire',
          abbreviation: 'NH'
        }, {
          name: 'New Jersey',
          abbreviation: 'NJ'
        }, {
          name: 'New Mexico',
          abbreviation: 'NM'
        }, {
          name: 'New York',
          abbreviation: 'NY'
        }, {
          name: 'North Carolina',
          abbreviation: 'NC'
        }, {
          name: 'North Dakota',
          abbreviation: 'ND'
        }, {
          name: 'Northern Mariana Islands',
          abbreviation: 'MP'
        }, {
          name: 'Ohio',
          abbreviation: 'OH'
        }, {
          name: 'Oklahoma',
          abbreviation: 'OK'
        }, {
          name: 'Oregon',
          abbreviation: 'OR'
        }, {
          name: 'Palau',
          abbreviation: 'PW'
        }, {
          name: 'Pennsylvania',
          abbreviation: 'PA'
        }, {
          name: 'Puerto Rico',
          abbreviation: 'PR'
        }, {
          name: 'Rhode Island',
          abbreviation: 'RI'
        }, {
          name: 'South Carolina',
          abbreviation: 'SC'
        }, {
          name: 'South Dakota',
          abbreviation: 'SD'
        }, {
          name: 'Tennessee',
          abbreviation: 'TN'
        }, {
          name: 'Texas',
          abbreviation: 'TX'
        }, {
          name: 'Utah',
          abbreviation: 'UT'
        }, {
          name: 'Vermont',
          abbreviation: 'VT'
        }, {
          name: 'Virgin Islands',
          abbreviation: 'VI'
        }, {
          name: 'Virginia',
          abbreviation: 'VA'
        }, {
          name: 'Washington',
          abbreviation: 'WA'
        }, {
          name: 'West Virginia',
          abbreviation: 'WV'
        }, {
          name: 'Wisconsin',
          abbreviation: 'WI'
        }, {
          name: 'Wyoming',
          abbreviation: 'WY'
        }];
      }

      _createClass(MdbBtnComponent, [{
        key: "onSubmit",
        value: function onSubmit() {
          alert('Thanks!');
        }
      }]);

      return MdbBtnComponent;
    }();

    MdbBtnComponent.ctorParameters = function () {
      return [{
        type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]
      }];
    };

    MdbBtnComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mdb-btn',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mdb-btn.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mdb-btn.component.scss */
      "./src/app/modules/core/types/material/mdb-btn/mdb-btn.component.scss"))["default"]]
    })], MdbBtnComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.scss":
  /*!**********************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.scss ***!
    \**********************************************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialMdbWavesEffectMdbWavesEffectComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".full-width {\n  width: 100%;\n}\n\n.shipping-card {\n  min-width: 120px;\n  margin: 20px auto;\n}\n\n.mat-radio-button {\n  display: block;\n  margin: 5px 0;\n}\n\n.row {\n  display: flex;\n  flex-direction: row;\n}\n\n.col {\n  flex: 1;\n  margin-right: 20px;\n}\n\n.col:last-child {\n  margin-right: 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL21kYi13YXZlcy1lZmZlY3QvQzpcXFVzZXJzXFxhcGFya2hvbWVua29cXERvY3VtZW50c1xcY2xpZW50L3NyY1xcYXBwXFxtb2R1bGVzXFxjb3JlXFx0eXBlc1xcbWF0ZXJpYWxcXG1kYi13YXZlcy1lZmZlY3RcXG1kYi13YXZlcy1lZmZlY3QuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tZGItd2F2ZXMtZWZmZWN0L21kYi13YXZlcy1lZmZlY3QuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxXQUFBO0FDQ0Y7O0FERUE7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxjQUFBO0VBQ0EsYUFBQTtBQ0NGOztBREVBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FDQ0Y7O0FERUE7RUFDRSxPQUFBO0VBQ0Esa0JBQUE7QUNDRjs7QURFQTtFQUNFLGVBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9tZGItd2F2ZXMtZWZmZWN0L21kYi13YXZlcy1lZmZlY3QuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZnVsbC13aWR0aCB7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4uc2hpcHBpbmctY2FyZCB7XG4gIG1pbi13aWR0aDogMTIwcHg7XG4gIG1hcmdpbjogMjBweCBhdXRvO1xufVxuXG4ubWF0LXJhZGlvLWJ1dHRvbiB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXJnaW46IDVweCAwO1xufVxuXG4ucm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbn1cblxuLmNvbCB7XG4gIGZsZXg6IDE7XG4gIG1hcmdpbi1yaWdodDogMjBweDtcbn1cblxuLmNvbDpsYXN0LWNoaWxkIHtcbiAgbWFyZ2luLXJpZ2h0OiAwO1xufVxuIiwiLmZ1bGwtd2lkdGgge1xuICB3aWR0aDogMTAwJTtcbn1cblxuLnNoaXBwaW5nLWNhcmQge1xuICBtaW4td2lkdGg6IDEyMHB4O1xuICBtYXJnaW46IDIwcHggYXV0bztcbn1cblxuLm1hdC1yYWRpby1idXR0b24ge1xuICBkaXNwbGF5OiBibG9jaztcbiAgbWFyZ2luOiA1cHggMDtcbn1cblxuLnJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG59XG5cbi5jb2wge1xuICBmbGV4OiAxO1xuICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG59XG5cbi5jb2w6bGFzdC1jaGlsZCB7XG4gIG1hcmdpbi1yaWdodDogMDtcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.ts":
  /*!********************************************************************************************!*\
    !*** ./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.ts ***!
    \********************************************************************************************/

  /*! exports provided: MdbWavesEffectComponent */

  /***/
  function srcAppModulesCoreTypesMaterialMdbWavesEffectMdbWavesEffectComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MdbWavesEffectComponent", function () {
      return MdbWavesEffectComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/fesm2015/forms.js");

    var MdbWavesEffectComponent = /*#__PURE__*/function () {
      function MdbWavesEffectComponent(fb) {
        _classCallCheck(this, MdbWavesEffectComponent);

        this.fb = fb;
        this.addressForm = this.fb.group({
          company: null,
          firstName: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          lastName: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          address: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          address2: null,
          city: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          state: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required],
          postalCode: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].compose([_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(5), _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].maxLength(5)])],
          shipping: ['free', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]
        });
        this.hasUnitNumber = false;
        this.states = [{
          name: 'Alabama',
          abbreviation: 'AL'
        }, {
          name: 'Alaska',
          abbreviation: 'AK'
        }, {
          name: 'American Samoa',
          abbreviation: 'AS'
        }, {
          name: 'Arizona',
          abbreviation: 'AZ'
        }, {
          name: 'Arkansas',
          abbreviation: 'AR'
        }, {
          name: 'California',
          abbreviation: 'CA'
        }, {
          name: 'Colorado',
          abbreviation: 'CO'
        }, {
          name: 'Connecticut',
          abbreviation: 'CT'
        }, {
          name: 'Delaware',
          abbreviation: 'DE'
        }, {
          name: 'District Of Columbia',
          abbreviation: 'DC'
        }, {
          name: 'Federated States Of Micronesia',
          abbreviation: 'FM'
        }, {
          name: 'Florida',
          abbreviation: 'FL'
        }, {
          name: 'Georgia',
          abbreviation: 'GA'
        }, {
          name: 'Guam',
          abbreviation: 'GU'
        }, {
          name: 'Hawaii',
          abbreviation: 'HI'
        }, {
          name: 'Idaho',
          abbreviation: 'ID'
        }, {
          name: 'Illinois',
          abbreviation: 'IL'
        }, {
          name: 'Indiana',
          abbreviation: 'IN'
        }, {
          name: 'Iowa',
          abbreviation: 'IA'
        }, {
          name: 'Kansas',
          abbreviation: 'KS'
        }, {
          name: 'Kentucky',
          abbreviation: 'KY'
        }, {
          name: 'Louisiana',
          abbreviation: 'LA'
        }, {
          name: 'Maine',
          abbreviation: 'ME'
        }, {
          name: 'Marshall Islands',
          abbreviation: 'MH'
        }, {
          name: 'Maryland',
          abbreviation: 'MD'
        }, {
          name: 'Massachusetts',
          abbreviation: 'MA'
        }, {
          name: 'Michigan',
          abbreviation: 'MI'
        }, {
          name: 'Minnesota',
          abbreviation: 'MN'
        }, {
          name: 'Mississippi',
          abbreviation: 'MS'
        }, {
          name: 'Missouri',
          abbreviation: 'MO'
        }, {
          name: 'Montana',
          abbreviation: 'MT'
        }, {
          name: 'Nebraska',
          abbreviation: 'NE'
        }, {
          name: 'Nevada',
          abbreviation: 'NV'
        }, {
          name: 'New Hampshire',
          abbreviation: 'NH'
        }, {
          name: 'New Jersey',
          abbreviation: 'NJ'
        }, {
          name: 'New Mexico',
          abbreviation: 'NM'
        }, {
          name: 'New York',
          abbreviation: 'NY'
        }, {
          name: 'North Carolina',
          abbreviation: 'NC'
        }, {
          name: 'North Dakota',
          abbreviation: 'ND'
        }, {
          name: 'Northern Mariana Islands',
          abbreviation: 'MP'
        }, {
          name: 'Ohio',
          abbreviation: 'OH'
        }, {
          name: 'Oklahoma',
          abbreviation: 'OK'
        }, {
          name: 'Oregon',
          abbreviation: 'OR'
        }, {
          name: 'Palau',
          abbreviation: 'PW'
        }, {
          name: 'Pennsylvania',
          abbreviation: 'PA'
        }, {
          name: 'Puerto Rico',
          abbreviation: 'PR'
        }, {
          name: 'Rhode Island',
          abbreviation: 'RI'
        }, {
          name: 'South Carolina',
          abbreviation: 'SC'
        }, {
          name: 'South Dakota',
          abbreviation: 'SD'
        }, {
          name: 'Tennessee',
          abbreviation: 'TN'
        }, {
          name: 'Texas',
          abbreviation: 'TX'
        }, {
          name: 'Utah',
          abbreviation: 'UT'
        }, {
          name: 'Vermont',
          abbreviation: 'VT'
        }, {
          name: 'Virgin Islands',
          abbreviation: 'VI'
        }, {
          name: 'Virginia',
          abbreviation: 'VA'
        }, {
          name: 'Washington',
          abbreviation: 'WA'
        }, {
          name: 'West Virginia',
          abbreviation: 'WV'
        }, {
          name: 'Wisconsin',
          abbreviation: 'WI'
        }, {
          name: 'Wyoming',
          abbreviation: 'WY'
        }];
      }

      _createClass(MdbWavesEffectComponent, [{
        key: "onSubmit",
        value: function onSubmit() {
          alert('Thanks!');
        }
      }]);

      return MdbWavesEffectComponent;
    }();

    MdbWavesEffectComponent.ctorParameters = function () {
      return [{
        type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]
      }];
    };

    MdbWavesEffectComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mdb-waves-effect',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./mdb-waves-effect.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./mdb-waves-effect.component.scss */
      "./src/app/modules/core/types/material/mdb-waves-effect/mdb-waves-effect.component.scss"))["default"]]
    })], MdbWavesEffectComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/nav/nav.component.scss":
  /*!********************************************************************!*\
    !*** ./src/app/modules/core/types/material/nav/nav.component.scss ***!
    \********************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppModulesCoreTypesMaterialNavNavComponentScss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".sidenav-container {\n  height: 100%;\n}\n\n.sidenav {\n  width: 200px;\n}\n\n.sidenav .mat-toolbar {\n  background: inherit;\n}\n\n.mat-toolbar.mat-primary {\n  position: -webkit-sticky;\n  position: sticky;\n  top: 0;\n  z-index: 1;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL25hdi9DOlxcVXNlcnNcXGFwYXJraG9tZW5rb1xcRG9jdW1lbnRzXFxjbGllbnQvc3JjXFxhcHBcXG1vZHVsZXNcXGNvcmVcXHR5cGVzXFxtYXRlcmlhbFxcbmF2XFxuYXYuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL21vZHVsZXMvY29yZS90eXBlcy9tYXRlcmlhbC9uYXYvbmF2LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsWUFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtBQ0NGOztBREVBO0VBQ0UsbUJBQUE7QUNDRjs7QURFQTtFQUNFLHdCQUFBO0VBQUEsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsVUFBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvbW9kdWxlcy9jb3JlL3R5cGVzL21hdGVyaWFsL25hdi9uYXYuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuc2lkZW5hdi1jb250YWluZXIge1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi5zaWRlbmF2IHtcbiAgd2lkdGg6IDIwMHB4O1xufVxuXG4uc2lkZW5hdiAubWF0LXRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiBpbmhlcml0O1xufVxuXG4ubWF0LXRvb2xiYXIubWF0LXByaW1hcnkge1xuICBwb3NpdGlvbjogc3RpY2t5O1xuICB0b3A6IDA7XG4gIHotaW5kZXg6IDE7XG59XG4iLCIuc2lkZW5hdi1jb250YWluZXIge1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi5zaWRlbmF2IHtcbiAgd2lkdGg6IDIwMHB4O1xufVxuXG4uc2lkZW5hdiAubWF0LXRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiBpbmhlcml0O1xufVxuXG4ubWF0LXRvb2xiYXIubWF0LXByaW1hcnkge1xuICBwb3NpdGlvbjogc3RpY2t5O1xuICB0b3A6IDA7XG4gIHotaW5kZXg6IDE7XG59Il19 */";
    /***/
  },

  /***/
  "./src/app/modules/core/types/material/nav/nav.component.ts":
  /*!******************************************************************!*\
    !*** ./src/app/modules/core/types/material/nav/nav.component.ts ***!
    \******************************************************************/

  /*! exports provided: NavComponent */

  /***/
  function srcAppModulesCoreTypesMaterialNavNavComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NavComponent", function () {
      return NavComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/cdk/layout */
    "./node_modules/@angular/cdk/esm2015/layout.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");

    var NavComponent = function NavComponent(breakpointObserver) {
      _classCallCheck(this, NavComponent);

      this.breakpointObserver = breakpointObserver;
      this.isHandset$ = this.breakpointObserver.observe(_angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__["Breakpoints"].Handset).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (result) {
        return result.matches;
      }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["shareReplay"])());
    };

    NavComponent.ctorParameters = function () {
      return [{
        type: _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__["BreakpointObserver"]
      }];
    };

    NavComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-nav',
      template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! raw-loader!./nav.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/modules/core/types/material/nav/nav.component.html"))["default"],
      styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(
      /*! ./nav.component.scss */
      "./src/app/modules/core/types/material/nav/nav.component.scss"))["default"]]
    })], NavComponent);
    /***/
  },

  /***/
  "./src/app/modules/core/types/pipes/ZeroToDash.pipe.ts":
  /*!*************************************************************!*\
    !*** ./src/app/modules/core/types/pipes/ZeroToDash.pipe.ts ***!
    \*************************************************************/

  /*! exports provided: ZeroToDashPipe */

  /***/
  function srcAppModulesCoreTypesPipesZeroToDashPipeTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ZeroToDashPipe", function () {
      return ZeroToDashPipe;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");

    var ZeroToDashPipe = /*#__PURE__*/function () {
      function ZeroToDashPipe() {
        _classCallCheck(this, ZeroToDashPipe);
      }

      _createClass(ZeroToDashPipe, [{
        key: "transform",
        value: function transform(initial) {
          if (initial == 0) return '-';
          return String(initial) + ' Kč';
        }
      }]);

      return ZeroToDashPipe;
    }();

    ZeroToDashPipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({
      name: 'zeroToDash'
    })], ZeroToDashPipe);
    /***/
  },

  /***/
  "./src/app/modules/core/types/stationsForm.ts":
  /*!****************************************************!*\
    !*** ./src/app/modules/core/types/stationsForm.ts ***!
    \****************************************************/

  /*! exports provided: StationsForm */

  /***/
  function srcAppModulesCoreTypesStationsFormTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "StationsForm", function () {
      return StationsForm;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var StationsForm = function StationsForm() {
      _classCallCheck(this, StationsForm);

      this.stationId = 1111;
      this.scopeOfApproval = "OA, NA, TRA, ZS, ADR";
      this.postalCode = "186 00";
      this.city = "Praha 8";
      this.street = "Türkova 1001";
      this.operator = "DEKRA CZ a.s.";
      this.telephoneNumber = "267 913 838";
      this.email = "stk@dekra.cz";
      this.community = "Praha";
      this.district = "Praha";
      this.region = "Praha";
      this.inspectionPrice = 0;
      this.evInspectionPrice = 0;
      this.emissionPriceB = 0;
      this.emissionPriceN = 0;
      this.workingHours = "";
    };
    /***/

  },

  /***/
  "./src/app/modules/material/angular-material.module.ts":
  /*!*************************************************************!*\
    !*** ./src/app/modules/material/angular-material.module.ts ***!
    \*************************************************************/

  /*! exports provided: AngularMaterialModule */

  /***/
  function srcAppModulesMaterialAngularMaterialModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AngularMaterialModule", function () {
      return AngularMaterialModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/cdk/layout */
    "./node_modules/@angular/cdk/esm2015/layout.js");
    /* harmony import */


    var _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/material/autocomplete */
    "./node_modules/@angular/material/esm2015/autocomplete.js");
    /* harmony import */


    var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/material/checkbox */
    "./node_modules/@angular/material/esm2015/checkbox.js");
    /* harmony import */


    var _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @angular/material/datepicker */
    "./node_modules/@angular/material/esm2015/datepicker.js");
    /* harmony import */


    var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! @angular/material/form-field */
    "./node_modules/@angular/material/esm2015/form-field.js");
    /* harmony import */


    var _angular_material_input__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! @angular/material/input */
    "./node_modules/@angular/material/esm2015/input.js");
    /* harmony import */


    var _angular_material_radio__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @angular/material/radio */
    "./node_modules/@angular/material/esm2015/radio.js");
    /* harmony import */


    var _angular_material_select__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! @angular/material/select */
    "./node_modules/@angular/material/esm2015/select.js");
    /* harmony import */


    var _angular_material_slider__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! @angular/material/slider */
    "./node_modules/@angular/material/esm2015/slider.js");
    /* harmony import */


    var _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! @angular/material/slide-toggle */
    "./node_modules/@angular/material/esm2015/slide-toggle.js");
    /* harmony import */


    var _angular_material__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! @angular/material */
    "./node_modules/@angular/material/esm2015/material.js");

    var modules = [_angular_cdk_layout__WEBPACK_IMPORTED_MODULE_2__["LayoutModule"], _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_3__["MatAutocompleteModule"], _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__["MatCheckboxModule"], _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_5__["MatDatepickerModule"], _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__["MatFormFieldModule"], _angular_material_input__WEBPACK_IMPORTED_MODULE_7__["MatInputModule"], _angular_material_radio__WEBPACK_IMPORTED_MODULE_8__["MatRadioModule"], _angular_material_select__WEBPACK_IMPORTED_MODULE_9__["MatSelectModule"], _angular_material_slider__WEBPACK_IMPORTED_MODULE_10__["MatSliderModule"], _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_11__["MatSlideToggleModule"], _angular_material__WEBPACK_IMPORTED_MODULE_12__["MatNativeDateModule"]];

    var AngularMaterialModule = function AngularMaterialModule() {
      _classCallCheck(this, AngularMaterialModule);
    };

    AngularMaterialModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      imports: [].concat(modules),
      exports: [].concat(modules)
    })], AngularMaterialModule);
    /***/
  },

  /***/
  "./src/environments/environment.ts":
  /*!*****************************************!*\
    !*** ./src/environments/environment.ts ***!
    \*****************************************/

  /*! exports provided: environment */

  /***/
  function srcEnvironmentsEnvironmentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "environment", function () {
      return environment;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var environment = {
      production: false
    };
    /***/
  },

  /***/
  "./src/main.ts":
  /*!*********************!*\
    !*** ./src/main.ts ***!
    \*********************/

  /*! no exports provided */

  /***/
  function srcMainTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var hammerjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! hammerjs */
    "./node_modules/hammerjs/hammer.js");
    /* harmony import */


    var hammerjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(hammerjs__WEBPACK_IMPORTED_MODULE_1__);
    /* harmony import */


    var chart_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! chart.js */
    "./node_modules/chart.js/dist/Chart.js");
    /* harmony import */


    var chart_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(chart_js__WEBPACK_IMPORTED_MODULE_2__);
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/fesm2015/core.js");
    /* harmony import */


    var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/platform-browser-dynamic */
    "./node_modules/@angular/platform-browser-dynamic/fesm2015/platform-browser-dynamic.js");
    /* harmony import */


    var _environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./environments/environment */
    "./src/environments/environment.ts");
    /* harmony import */


    var _app_app_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./app/app.module */
    "./src/app/app.module.ts");

    if (_environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].production) {
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["enableProdMode"])();
    }

    Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_6__["AppModule"])["catch"](function (err) {
      return console.error(err);
    });
    /***/
  },

  /***/
  0:
  /*!***************************!*\
    !*** multi ./src/main.ts ***!
    \***************************/

  /*! no static exports found */

  /***/
  function _(module, exports, __webpack_require__) {
    module.exports = __webpack_require__(
    /*! C:\Users\aparkhomenko\Documents\client\src\main.ts */
    "./src/main.ts");
    /***/
  }
}, [[0, "runtime", "vendor"]]]);
//# sourceMappingURL=main-es5.js.map