/* eslint-env node */
'use strict';

const path = require('path');

module.exports = {
  name: 'calendar-picker',

  isDevelopingAddon() {
    return true;
  },

  included() {
    this._super(...arguments);

    let momentRangePath = path.normalize(this.nodeModulesPath + '/moment-range/dist/');
    this.import(path.join(momentRangePath, 'moment-range.js'));
  }
};
