import Helper from '@ember/component/helper';
import { service } from '@ember/service';

export default Helper.extend({
  intl: service(),

  compute(params) {
    const [error] = params;

    return typeof error === 'string' ? error : this.intl.t(`${error.resource}.${error.field}.${error.code}`);
  }
});
