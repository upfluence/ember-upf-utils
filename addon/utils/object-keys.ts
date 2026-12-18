type ObjectKey<Object_> = Extract<keyof Object_, string> | `${Extract<keyof Object_, number>}`;

export function objectKeys<Object_ extends object>(object: Object_): ObjectKey<Object_>[] {
  return Object.keys(object) as ObjectKey<Object_>[];
}
