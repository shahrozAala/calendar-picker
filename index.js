/* eslint-env node */
'use strict';

const path = require('path');
const momentRange = 'moment-range.js';

module.exports = {
  name: 'calendar-picker',

  isDevelopingAddon() {
    return true;
  },

  options: {
    nodeAssets: {
      'moment-range': {
        vendor: {
          include: [`dist/${momentRange}`]
        }
      }
    }
  },

  included() {
    this._super.included.apply(this, arguments);
    this.import(`vendor/moment-range/dist/${momentRange}`);
  }

};
