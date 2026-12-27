"use strict";

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Component = void 0;
var _base = require("./../base/base.js");
var _util = require("./../util/util.js");
function _get() { if (typeof Reflect !== "undefined" && Reflect.get) { _get = Reflect.get.bind(); } else { _get = function _get(target, property, receiver) { var base = _superPropBase(target, property); if (!base) return; var desc = Object.getOwnPropertyDescriptor(base, property); if (desc.get) { return desc.get.call(arguments.length < 3 ? target : receiver); } return desc.value; }; } return _get.apply(this, arguments); }
function _superPropBase(object, property) { while (!Object.prototype.hasOwnProperty.call(object, property)) { object = _getPrototypeOf(object); if (object === null) break; } return object; }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _isNativeFunction(fn) { return Function.toString.call(fn).indexOf("[native code]") !== -1; }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
// Generated by CoffeeScript 2.7.0
var ExpectedComponentAttributes,
  RenderUndefined,
  boundMethodCheck = function boundMethodCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new Error('Bound instance method accessed before binding');
    }
  };
RenderUndefined = /*#__PURE__*/function (_Error) {
  _inherits(RenderUndefined, _Error);
  var _super = _createSuper(RenderUndefined);
  function RenderUndefined(message, component, scope) {
    var _this;
    _classCallCheck(this, RenderUndefined);
    _this = _super.call(this, "".concat(component, ": ").concat(message));
    _this.name = 'RenderUndefined';
    _this.component = component;
    _this.scope = scope;
    return _this;
  }
  return _createClass(RenderUndefined);
}( /*#__PURE__*/_wrapNativeSuper(Error));
ExpectedComponentAttributes = /*#__PURE__*/function (_Error2) {
  _inherits(ExpectedComponentAttributes, _Error2);
  var _super2 = _createSuper(ExpectedComponentAttributes);
  function ExpectedComponentAttributes(message, attribute, component, scope) {
    var _this2;
    _classCallCheck(this, ExpectedComponentAttributes);
    _this2 = _super2.call(this, "".concat(component, ": ").concat(message, ": ").concat(attribute));
    _this2.name = 'ExpectedComponentAttributes';
    _this2.attribute = attribute;
    _this2.component = component;
    _this2.scope = scope;
    return _this2;
  }
  return _createClass(ExpectedComponentAttributes);
}( /*#__PURE__*/_wrapNativeSuper(Error));
var Component = /*#__PURE__*/function (_Base) {
  _inherits(Component, _Base);
  var _super3 = _createSuper(Component);
  function Component(args) {
    var _this3;
    _classCallCheck(this, Component);
    _this3 = _super3.call(this, args);
    _this3.oninit = _this3.oninit.bind(_assertThisInitialized(_this3));
    _this3["class"] = _this3["class"].bind(_assertThisInitialized(_this3));
    // Internal functions
    // ------------------
    // Theses are are preceeded by an _
    // to indicate they are internal functions
    // and should generally not be called manually

    // automatically map attributes
    // If expects is present only strictly
    // map attributes defined in expects
    // and validate the expects requirements
    _this3._map_attributes = _this3._map_attributes.bind(_assertThisInitialized(_this3));
    // A componenets expects specific attributes
    // in order to work. These are defined as such:

    //```
    //class Materials extends Component
    //  expects:
    //    user: ['id']
    //    material: true
    //    material: 'func'
    //    tasks:
    //      array: true
    //    project:
    //      allow_nil: true
    //    task: Task
    //```

    //If it does not meet expectations throw
    //an error
    _this3._check_expected_attribute = _this3._check_expected_attribute.bind(_assertThisInitialized(_this3));
    _this3.render = _this3.render.bind(_assertThisInitialized(_this3));
    _this3._classes = [];
    return _this3;
  }
  _createClass(Component, [{
    key: "oninit",
    value: function oninit(vnode) {
      var fun;
      boundMethodCheck(this, Component);
      _get(_getPrototypeOf(Component.prototype), "oninit", this).call(this, vnode);
      fun = _util.Util.classes.bind(this);
      this._classes = fun(vnode.attrs["class"]);
      this._map_attributes(vnode.attrs);
      return true;
    }
  }, {
    key: "onbeforeupdate",
    value: function onbeforeupdate(vnode) {
      if (!vnode) {
        return;
      }
      this._classes = _util.Util.classes(vnode.attrs["class"]);
      this._map_attributes(vnode.attrs);
      return true;
    }
  }, {
    key: "class",
    value: function _class(classes) {
      var fun;
      boundMethodCheck(this, Component);
      fun = _util.Util.classes.bind(this);
      return fun(classes).concat(this._classes).join(' ');
    }
  }, {
    key: "_map_attributes",
    value: function _map_attributes(attrs) {
      var k, ref, results, results1, v;
      boundMethodCheck(this, Component);
      if (this.expects) {
        ref = this.expects;
        results = [];
        for (k in ref) {
          v = ref[k];
          results.push(this[k] = this._check_expected_attribute(k, attrs[k]));
        }
        return results;
      } else {
        results1 = [];
        for (k in attrs) {
          v = attrs[k];
          results1.push(this[k] = v);
        }
        return results1;
      }
    }
  }, {
    key: "_check_expected_attribute",
    value: function _check_expected_attribute(attribute, value) {
      var check, component;
      boundMethodCheck(this, Component);
      if (!this.expects) {
        return;
      }
      check = this.expects[attribute];
      if (check.allow_nil) {
        return value;
      }
      component = this.constructor.name;
      if (typeof check === 'boolean' && value == null) {
        throw new ExpectedComponentAttributes('expected attribute to be present', attribute, component, this._scope);
      } else if (check.array && !_util.Util.is_array(value)) {
        throw new ExpectedComponentAttributes('expected attribute to be an array', attribute, component, this._scope);
      }
      return value;
    }
  }, {
    key: "render",
    value: function render(vnode) {
      var component;
      boundMethodCheck(this, Component);
      component = this.constructor.name;
      throw new RenderUndefined('expected render function to be defined', component, this._scope);
    }
  }]);
  return Component;
}(_base.Base);
exports.Component = Component;