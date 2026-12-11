function serialize(params, prefix) {
  return Object.entries(params)
    .reduce((accumulator, [key, value]) => {
      // remove whitespace from both sides of the key before encoding
      key = encodeURIComponent(key.trim());

      if (params.constructor === Array) key = `${prefix}[]`;
      else if (params.constructor === Object) key = prefix ? `${prefix}[${key}]` : key;

      /**
       *  - undefined and NaN values will be skipped automatically
       *  - value will be empty string for functions and null
       *  - nested arrays will be flattened
       */
      if (value === null || typeof value === 'function') accumulator.push(`${key}=`);
      else if (typeof value === 'object') accumulator = accumulator.concat(serialize(value, key));
      else if (['number', 'boolean', 'string'].includes(typeof value) && value === value)
        // self-check to avoid NaN
        accumulator.push(`${key}=${encodeURIComponent(value)}`);

      return accumulator;
    }, [])
    .join('&');
}

export default serialize;
