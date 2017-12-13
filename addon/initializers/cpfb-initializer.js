import moment from 'moment';

export function initialize(/* application */) {
  if(typeof FastBoot !== 'undefined') {
    moment.range = () => { return; } // noop function
  }
}

export default {
  initialize
};
