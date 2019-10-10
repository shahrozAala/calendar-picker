import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';

module('Integration | Component | od-day-button', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    await render(hbs`
      {{od-day-button}}
    `);

    assert.dom(this.element).doesNotContainText();

    await render(hbs`
      {{#od-day-button}}
        template block text
      {{/od-day-button}}
    `);

    assert.dom(this.element).includesText('template block text');
  });

});
