'use strict';
exports.__esModule = true;
var config_json_1 = require('./config.json');
var config = {};
config_json_1['default'].glyphs.forEach(function (item) {
  config[item.css] = item.code;
});
exports['default'] = config;
