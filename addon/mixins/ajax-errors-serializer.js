import Mixin from '@ember/object/mixin';
import { isBlank } from '@ember/utils';

export default Mixin.create({
  extractErrors(store, typeClass, payload /*, id */) {
    if (!payload || typeof payload !== 'object' || !payload.errors) return payload;

    const defaultsErrors = this._super(arguments) || {};

    const errors = this.arrayToHash(payload.errors);

    typeClass.eachAttribute((name) => {
      const key = this.keyForAttribute(name, 'deserialize');
      // undersore / camelCase
      const validKey = key !== name ? name : key;

      if (!errors[key]) return;

      const { resource, field, code } = errors[key];

      if (!defaultsErrors[validKey]) defaultsErrors[validKey] = [];

      defaultsErrors[validKey].push(`${resource}.${field}.${code}`);
    });

    return defaultsErrors;
  },

  arrayToHash(errors) {
    if (isBlank(errors)) return {};

    return errors.reduce((accumulator, error) => {
      if (error.detail && error.detail.field) accumulator[error.detail.field] = error.detail;

      return accumulator;
    }, {});
  }
});
