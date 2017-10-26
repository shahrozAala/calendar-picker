import moment from 'moment';

export default function(){
  this.transition(
    this.hasClass("od-ddpicker-liquid-content"),
    this.toValue((toValue, fromValue) => {
      return toValue.start.isBefore(fromValue.start);
    }),
    this.use('toRight', { duration: 150 }),
    this.reverse('toLeft', { duration: 150 })
  );
}
