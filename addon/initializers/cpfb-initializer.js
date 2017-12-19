import moment from 'moment';

export function initialize(/* application */) {
  if(typeof FastBoot === 'undefined') {
    window['moment-range'].extendMoment(moment);
  } else {
    moment.range = () => {};
  }
}

export default {
  initialize
};
