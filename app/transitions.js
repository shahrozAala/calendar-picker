export default function(){
  this.transition(
    this.hasClass("od-calendar-liquid-content"),
    this.toValue((toValue, fromValue) => {
      return toValue.isBefore(fromValue);
    }),
    this.use('toRight', { duration: 150 }),
    this.reverse('toLeft', { duration: 150 })
  );

  this.transition(
    this.hasClass("od-calendar-liquid-content"),
    this.toValue((toValue, fromValue) => {
      return toValue.isBefore(fromValue);
    }),
    this.media('(max-width: 767px) and (orientation: portrait)'),
    this.use('toDown', { duration: 150 }),
    this.reverse('toUp', { duration: 150 })
  );
}
