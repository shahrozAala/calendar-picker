/* eslint-env node */
'use strict';

module.exports = {
  name: 'calendar-picker',

  isDevelopingAddon() {
    return true;
  },

  options: {
    nodeAssets: {
      'moment-range': {
        vendor: {
          include: [
            'dist/moment-range.js',
            'dist/moment-range.js.map'
          ]
        }
      }
    }
  },

  included() {
    this._super.included.apply(this, arguments);
    this.import('vendor/moment-range/dist/moment-range.js');
    this.import('vendor/moment-range/dist/moment-range.js.map');
  }

};
