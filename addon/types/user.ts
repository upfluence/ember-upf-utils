import EmberObject from '@ember/object';

export default EmberObject.extend({
  get fullName(): string {
    const { first_name, last_name } = this as any;
    return first_name || last_name ? `${first_name} ${last_name}` : 'Anonymous User';
  }
});
