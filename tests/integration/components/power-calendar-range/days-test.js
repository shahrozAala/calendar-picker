import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('power-calendar-range/days', 'Integration | Component | power calendar range/days', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{power-calendar-range/days}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#power-calendar-range/days}}
      template block text
    {{/power-calendar-range/days}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
