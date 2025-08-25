import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import moment from 'moment';

module('Integration | Component | power calendar range', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    await render(hbs`
      <PowerCalendarRange />
    `);

    let expected = moment().format('MMMM YYYY');
    assert.dom('.ember-power-calendar-nav-title').hasText(expected);
  });
});
