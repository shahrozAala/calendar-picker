import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import moment from 'moment';

module('Integration | Component | power calendar range', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    await render(hbs`
    {{power-calendar-range}}
    `);

    let expected = moment().format('MMMM YYYY');
    assert.equal(this.$('.ember-power-calendar-nav-title').text().trim(), expected);
  });

});
