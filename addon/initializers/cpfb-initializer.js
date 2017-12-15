import moment from 'moment';

export function initialize(/* application */) {
  if(typeof FastBoot === 'undefined') {
    window['moment-range'].extendMoment(moment);
  }
}

export default {
  initialize
};
