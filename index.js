/* eslint-env node */
'use strict';

const path = require('path');

module.exports = {
  name: 'calendar-picker',

  isDevelopingAddon() {
    return true;
  },

  included(app) {
    this._super(...arguments);

    let momentRangePath = path.normalize(this.nodeModulesPath + '/../vendor/moment-range/dist/');

    this.import({
      development: path.join(momentRangePath, 'moment-range.js'),
      production:  path.join(momentRangePath, 'moment-range.min.js')
    });
  }
};
