import Helper from '@ember/component/helper';

export function percentage(input) {
  return !parseInt(input[1]) ? 0 : Math.round((input[0] / input[1]) * 100);
}

export default Helper.helper(percentage);
