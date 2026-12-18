import { setupTest } from 'ember-qunit';
import { module, test } from 'qunit';

import { objectKeys } from '@upfluence/ember-upf-utils/utils/object-keys';

module('Unit | Utility | object-keys', function (hooks) {
  setupTest(hooks);

  test('returns keys for an object', function (assert) {
    assert.deepEqual(objectKeys({ a: 1, b: 2, c: 3 }), ['a', 'b', 'c']);
  });

  test('returns an empty array for an empty object', function (assert) {
    assert.deepEqual(objectKeys({}), []);
  });

  test('returns keys for an object with nested objects', function (assert) {
    assert.deepEqual(objectKeys({ a: 1, b: { c: 2 } }), ['a', 'b']);
  });

  test('types keys as strings and accepts interface-shaped objects', function (assert) {
    interface User {
      name: string;
    }

    const user: User = { name: 'Ada' };
    const userKeys: 'name'[] = objectKeys(user);

    const symbolKey = Symbol('symbol');
    const object = { label: 'value', 42: true, [symbolKey]: 'ignored' };
    const objectKeysWithNumericKey: ('label' | '42')[] = objectKeys(object);

    assert.deepEqual(userKeys, ['name']);
    assert.deepEqual(objectKeysWithNumericKey, ['42', 'label']);
  });
});
